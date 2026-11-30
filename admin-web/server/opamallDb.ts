import mysql2 from "mysql2/promise";
import crypto from "crypto";
function verifyPbkdf2Password(password, hash) {
  const parts = hash.split(":");
  if (parts.length !== 4) return false;
  const [, iterStr, salt, storedDerived] = parts;
  const iterations = parseInt(iterStr, 10);
  const derived = crypto.pbkdf2Sync(password, salt, iterations, 24, "sha256").toString("base64");
  return derived === storedDerived;
}
function verifyMysqlNativePassword(password, hash) {
  const stage1 = crypto.createHash("sha1").update(password, "utf8").digest();
  const stage2 = crypto.createHash("sha1").update(stage1).digest("hex").toUpperCase();
  return `*${stage2}` === hash.toUpperCase();
}
function verifyGnuboardPassword(password, hash) {
  if (hash.startsWith("sha256:")) return verifyPbkdf2Password(password, hash);
  if (/^\*[0-9A-F]{40}$/i.test(hash)) return verifyMysqlNativePassword(password, hash);
  const md5Hash = crypto.createHash("md5").update(password).digest("hex");
  return md5Hash === hash;
}
async function getOpamallMemberByMbId(mbId) {
  const [rows] = await opamallPool.query("SELECT * FROM g5_member WHERE mb_id = ? AND (mb_leave_date = '' OR mb_leave_date IS NULL) LIMIT 1", [mbId]);
  return rows[0] || null;
}
async function verifyOpamallLogin(mbId, password) {
  const member = await getOpamallMemberByMbId(mbId);
  if (!member) return null;
  if (!verifyGnuboardPassword(password, member.mb_password)) return null;
  return member;
}
function opamallMemberToUser(member) {
  return {
    id: member.mb_no,
    openId: member.mb_id,
    name: member.mb_name || null,
    nameKanji: null,
    nameHiragana: null,
    email: member.mb_email || null,
    phone: member.mb_hp || null,
    address: null,
    loginMethod: "opamall",
    passwordHash: null,
    role: member.mb_level >= 10 ? "admin" : "user",
    points: Number(member.mb_point) || 0,
    createdAt: member.mb_datetime ? new Date(member.mb_datetime) : /* @__PURE__ */new Date(),
    updatedAt: /* @__PURE__ */new Date(),
    lastSignedIn: /* @__PURE__ */new Date()
  };
}
const opamallPool = mysql2.createPool({
  host: process.env.OPAMALL_MYSQL_HOST || "localhost",
  user: process.env.OPAMALL_MYSQL_USER || "my_user",
  password: process.env.OPAMALL_MYSQL_PASSWORD || "",
  database: process.env.OPAMALL_MYSQL_DB || "opamall1020",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: "utf8mb4",
  supportBigNumbers: true,
  bigNumberStrings: true
});
export { getOpamallMemberByMbId, opamallPool, verifyOpamallLogin, opamallMemberToUser };
