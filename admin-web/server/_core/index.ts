import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import multer from "multer";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { registerStripeWebhook } from "../stripeWebhook";
import { registerCookiePayWebhook } from "../cookiePayWebhook";
import { handleImageUpload } from "./uploadHandler";
import { getAllProducts, getAllCategories, getSiteSetting } from "../db";
import { getCachedSitemapXml, getSitemapLastGeneratedAt, startSitemapScheduler } from "../sitemapScheduler";
import { startShipmentStatusSync } from "./shipmentStatusSync";
import { startWishlistSaleAlerts } from "./wishlistSaleAlert";
import { startShipmentTrackingScheduler } from './shipmentTrackingScheduler';
import { startCheckoutSessionCleanup } from './checkoutSessionCleanup';
import { startReviewReminderScheduler } from '../reviewReminderScheduler';
import { startBankTransferAutoCancelScheduler } from '../bankTransferAutoCancel';
import { startPointExpiryScheduler } from './pointExpiryScheduler';
import { startNotificationScheduler } from './notificationScheduler';
import { startCartAbandonmentScheduler } from './cartAbandonmentScheduler';
import { initSentry, Sentry } from "./sentry";
import { registerScheduledRoutes } from "../scheduledRoutes";
import { registerStorageProxy } from "./storageProxy";
import { registerGmailOAuthRoutes } from "../gmailOAuthRoutes";

// Initialize Sentry
initSentry();
function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, process.env.BIND_HOST || "0.0.0.0", () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}
async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}
async function startServer() {
  const app = express();
  const server = createServer(app);
  registerStripeWebhook(app);
  registerCookiePayWebhook(app);
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    if (host.startsWith("www.")) {
      const nonWwwHost = host.slice(4);
      return res.redirect(301, `https://${nonWwwHost}${req.originalUrl}`);
    }
    next();
  });
  app.use(express.json({
    limit: "50mb"
  }));
  app.use(express.urlencoded({
    limit: "50mb",
    extended: true
  }));
  registerStorageProxy(app);
  registerOAuthRoutes(app);
  registerGmailOAuthRoutes(app);
  registerScheduledRoutes(app);
  const upload = multer({
    storage: multer.memoryStorage()
  });
  app.post("/api/upload", upload.single("file"), handleImageUpload);
  const _imgCache = /* @__PURE__ */new Map();
  const IMG_CACHE_TTL = 24 * 60 * 60 * 1e3;
  const IMG_CACHE_MAX = 500;
  app.get("/api/image-proxy", async (req, res) => {
    const url = req.query.url;
    const w = parseInt(req.query.w) || 0;
    const q = Math.min(Math.max(parseInt(req.query.q) || 80, 10), 100);
    const fmt = req.query.fmt || "webp";
    if (!url || !url.startsWith("https://")) {
      return res.status(400).send("Invalid URL");
    }
    const cacheKey = `${url}|w=${w}|q=${q}|fmt=${fmt}`;
    const cached = _imgCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < IMG_CACHE_TTL) {
      res.set("Content-Type", cached.ct);
      res.set("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400");
      res.set("X-Cache", "HIT");
      return res.send(cached.buf);
    }
    try {
      const response = await fetch(url, {
        headers: {
          "Referer": new URL(url).origin + "/",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        },
        signal: AbortSignal.timeout(8e3)
      });
      if (!response.ok) {
        return res.status(response.status).send("Image fetch failed");
      }
      const srcBuffer = Buffer.from(await response.arrayBuffer());
      const srcContentType = response.headers.get("content-type") || "image/jpeg";
      const isSkip = srcContentType.includes("svg") || srcContentType.includes("gif");
      let outBuffer;
      let outContentType;
      if (!isSkip && fmt !== "original") {
        try {
          const sharp2 = (await import("sharp")).default;
          let pipeline = sharp2(srcBuffer);
          if (w > 0) {
            pipeline = pipeline.resize(w, null, {
              withoutEnlargement: true,
              fit: "inside"
            });
          }
          if (fmt === "webp") {
            pipeline = pipeline.webp({
              quality: q
            });
            outContentType = "image/webp";
          } else {
            pipeline = pipeline.jpeg({
              quality: q,
              progressive: true
            });
            outContentType = "image/jpeg";
          }
          outBuffer = await pipeline.toBuffer();
        } catch {
          outBuffer = srcBuffer;
          outContentType = srcContentType;
        }
      } else {
        outBuffer = srcBuffer;
        outContentType = srcContentType;
      }
      if (_imgCache.size >= IMG_CACHE_MAX) {
        const firstKey = _imgCache.keys().next().value;
        if (firstKey) _imgCache.delete(firstKey);
      }
      _imgCache.set(cacheKey, {
        buf: outBuffer,
        ct: outContentType,
        ts: Date.now()
      });
      res.set("Content-Type", outContentType);
      res.set("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400");
      res.set("Access-Control-Allow-Origin", "*");
      res.set("X-Cache", "MISS");
      return res.send(outBuffer);
    } catch (e) {
      return res.status(500).send("Proxy error");
    }
  });
  app.get("/sitemap.xml", async (_req, res) => {
    try {
      const xml = await getCachedSitemapXml();
      const lastGen = getSitemapLastGeneratedAt();
      res.set("Content-Type", "application/xml; charset=utf-8");
      res.set("Cache-Control", "public, max-age=1800");
      if (lastGen) {
        res.set("X-Sitemap-Generated", lastGen.toISOString());
      }
      return res.send(xml);
    } catch (e) {
      console.error("[Sitemap] Error serving sitemap:", e);
      return res.status(500).send("Error generating sitemap");
    }
  });
  app.get("/robots.txt", async (_req, res) => {
    try {
      const customRobots = await getSiteSetting("ROBOTS_TXT_CONTENT");
      const defaultContent = `User-agent: *
Allow: /

# \uAD00\uB9AC\uC790/\uC778\uC99D/\uC8FC\uBB38 \uC601\uC5ED - \uD06C\uB864\uB9C1 \uCC28\uB2E8
Disallow: /admin/
Disallow: /api/
Disallow: /mypage/
Disallow: /checkout/
Disallow: /cart
Disallow: /login
Disallow: /register
Disallow: /forgot-password
Disallow: /reset-password

# \uC911\uBCF5 \uCF58\uD150\uCE20 \uBC29\uC9C0 (\uC815\uB82C \uD30C\uB77C\uBBF8\uD130\uB9CC \uCC28\uB2E8, \uD398\uC774\uC9C0\uB124\uC774\uC158\uC740 \uD5C8\uC6A9)
Disallow: /*?*sort=

# \uD06C\uB864\uB9C1 \uD5C8\uC6A9 \uC601\uC5ED \uBA85\uC2DC
Allow: /product/
Allow: /category/
Allow: /products
Allow: /ranking
Allow: /sale
Allow: /new
Allow: /bbs/

Sitemap: https://cocokusuri.com/sitemap.xml
Sitemap: https://www.cocokusuri.com/sitemap.xml`;
      let content = customRobots?.value || defaultContent;
      const sitemapLine = "Sitemap: https://cocokusuri.com/sitemap.xml";
      if (!content.includes(sitemapLine)) {
        content = content.trimEnd() + "\n\n" + sitemapLine + "\nSitemap: https://www.cocokusuri.com/sitemap.xml";
      }
      res.set("Content-Type", "text/plain; charset=utf-8");
      res.set("Cache-Control", "public, max-age=3600");
      return res.send(content);
    } catch (e) {
      console.error("[Robots] Error serving robots.txt:", e);
      return res.status(500).send("Error generating robots.txt");
    }
  });
  app.get("/api/notifications/stream", async (req, res) => {
    try {
      const {
        sdk: sdk2
      } = await import("./sdk");
      const {
        COOKIE_NAME: COOKIE_NAME2
      } = await import("../../shared/const");
      const cookieHeader = req.headers.cookie || "";
      const cookieMap = {};
      cookieHeader.split(";").forEach(c => {
        const [k, ...v] = c.trim().split("=");
        if (k) cookieMap[k.trim()] = v.join("=");
      });
      const sessionCookie = cookieMap[COOKIE_NAME2];
      const session = await sdk2.verifySession(sessionCookie);
      if (!session?.openId) {
        return res.status(401).json({
          error: "Unauthorized"
        });
      }
      const {
        getUserByOpenId: getUserByOpenId2
      } = await import("../db");
      const user = await getUserByOpenId2(session.openId);
      if (!user) {
        return res.status(401).json({
          error: "Unauthorized"
        });
      }
      const userId = user.id;
      res.set({
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
        "X-Accel-Buffering": "no"
      });
      res.flushHeaders();
      res.write(`data: ${JSON.stringify({
        type: "connected",
        timestamp: Date.now()
      })}

`);
      const {
        addSSEClient: addSSEClient2,
        removeSSEClient: removeSSEClient2
      } = await import("./sseManager");
      addSSEClient2(userId, res);
      const heartbeat = setInterval(() => {
        try {
          res.write(": heartbeat\n\n");
        } catch {
          clearInterval(heartbeat);
        }
      }, 3e4);
      req.on("close", () => {
        clearInterval(heartbeat);
        removeSSEClient2(userId, res);
      });
    } catch (err) {
      console.error("[SSE] Stream error:", err);
      return res.status(500).json({
        error: "Internal server error"
      });
    }
  });
  app.use("/api/trpc", createExpressMiddleware({
    router: appRouter,
    createContext
  }));
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, process.env.BIND_HOST || "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}/`);
    if (process.env.DISABLE_ALL_SCHEDULERS !== "true") startShipmentTrackingScheduler();
    if (process.env.ENABLE_SCHEDULERS === "true" && process.env.DISABLE_ALL_SCHEDULERS !== "true") {
      import("../cache").then(({
        warmupCache: warmupCache2
      }) => warmupCache2()).catch(() => {});
      startWishlistSaleAlerts();
      startCheckoutSessionCleanup();
      startReviewReminderScheduler();
      startBankTransferAutoCancelScheduler();
      startPointExpiryScheduler();
      startNotificationScheduler();
      startCartAbandonmentScheduler();
      startSitemapScheduler();
    } else {
      console.log("[opamall] Optional schedulers disabled; daily delivery tracking remains enabled");
    }
  });
}
startServer().catch(error => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
