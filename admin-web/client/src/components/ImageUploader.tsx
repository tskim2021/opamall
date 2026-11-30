// November production behavior recovered into buildable source.
import { X } from "lucide-react";
import { Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import React from "react";
function ImageUploader({
  onImagesSelected: u,
  maxFiles: y = 5,
  maxFileSize: D = 5 * 1024 * 1024
}) {
  const [x, g] = React.useState([]),
    [O, i] = React.useState(!1),
    o = React.useRef(null),
    T = c => c.type.startsWith("image/") ? c.size > D ? (toast.error(`ファイルサイズは${D / 1024 / 1024}MB以下にしてください`), !1) : !0 : (toast.error("画像ファイルのみアップロード可能です"), !1),
    w = React.useCallback(c => {
      const a = Array.from(c).filter(T);
      if (x.length + a.length > y) {
        toast.error(`最大${y}個のファイルをアップロードできます`);
        return;
      }
      const A = a.map(P => ({
        file: P,
        preview: URL.createObjectURL(P)
      }));
      g(P => [...P, ...A]);
    }, [x.length, y]),
    n = c => {
      c.preventDefault(), c.stopPropagation(), i(!0);
    },
    r = c => {
      c.preventDefault(), c.stopPropagation(), i(!1);
    },
    k = c => {
      c.preventDefault(), c.stopPropagation(), i(!1), w(c.dataTransfer.files);
    },
    S = c => {
      c.target.files && w(c.target.files);
    },
    m = c => {
      g(a => {
        const A = a.filter((P, L) => L !== c);
        return URL.revokeObjectURL(a[c].preview), A;
      });
    },
    I = async () => {
      if (x.length === 0) {
        toast.error("アップロードする画像を選択してください");
        return;
      }
      try {
        g(a => a.map(A => ({
          ...A,
          uploading: !0
        })));
        const c = [];
        for (const a of x) {
          const A = new FormData();
          A.append("file", a.file);
          const P = await fetch("/api/upload", {
            method: "POST",
            body: A
          });
          if (!P.ok) throw new Error(`Upload failed: ${P.statusText}`);
          const L = await P.json();
          c.push(L.url);
        }
        u(c), g([]), toast.success("画像をアップロードしました");
      } catch (c) {
        console.error("Upload error:", c), toast.error("画像のアップロードに失敗しました"), g(a => a.map(A => ({
          ...A,
          uploading: !1
        })));
      }
    };
  return <div className={"space-y-4"} children={[<div onDragOver={n} onDragLeave={r} onDrop={k} className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${O ? "border-primary bg-primary/5" : "border-gray-300 bg-gray-50 hover:border-primary/50"}`} children={[<input ref={o} type={"file"} multiple={!0} accept={"image/*"} onChange={S} className={"hidden"} />, <div className={"flex flex-col items-center gap-3"} children={[<Upload className={"w-8 h-8 text-muted-foreground"} />, <div children={[<p className={"font-medium text-sm"} children={"ここにドラッグ＆ドロップするか、クリックして選択"} />, <p className={"text-xs text-muted-foreground mt-1"} children={["PNG, JPG, GIF (最大", D / 1024 / 1024, "MB)"]} />]} />, <Button type={"button"} variant={"outline"} size={"sm"} onClick={() => o.current?.click()} children={"ファイルを選択"} />]} />]} />, x.length > 0 && <div className={"space-y-2"} children={[<p className={"text-sm font-medium"} children={["選択済み画像 (", x.length, "/", y, ")"]} />, <div className={"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"} children={x.map((c, a) => <div className={"relative group"} children={[<div className={"aspect-square rounded-lg overflow-hidden bg-gray-100"} children={[<img src={c.preview} alt={`Preview ${a + 1}`} className={"w-full h-full object-cover"} />, c.uploading && <div className={"absolute inset-0 bg-black/50 flex items-center justify-center"} children={<div className={"animate-spin"} children={<Image className={"w-5 h-5 text-white"} />} />} />]} />, <button type={"button"} onClick={() => m(a)} disabled={c.uploading} className={"absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"} children={<X className={"w-4 h-4"} />} />]} key={a} />)} />]} />, x.length > 0 && <Button type={"button"} onClick={I} disabled={x.some(c => c.uploading)} className={"w-full"} children={x.some(c => c.uploading) ? "アップロード中..." : `${x.length}個の画像をアップロード`} />]} />;
}
export default ImageUploader;
