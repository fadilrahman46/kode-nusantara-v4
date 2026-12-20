const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SRC_HTML = path.join(ROOT, "pwa", "index.html");
const DST_GAME = path.join(ROOT, "game", "kode-nusantara-prototipe.html");
const DST_ANDROID = path.join(ROOT, "android", "www", "index.html");

const sha256 = p => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");

fs.copyFileSync(SRC_HTML, DST_GAME);
fs.copyFileSync(SRC_HTML, DST_ANDROID);

const srcManifest = path.join(ROOT, "pwa", "manifest.webmanifest");
for (const dstDir of [path.join(ROOT, "game"), path.join(ROOT, "android", "www")]) {
  if (fs.existsSync(srcManifest)) fs.copyFileSync(srcManifest, path.join(dstDir, "manifest.webmanifest"));
  for (const [sub, ext] of [["icons", ".png"], ["fonts", ".woff2"]]) {
    const srcSub = path.join(ROOT, "pwa", sub);
    const dstSub = path.join(dstDir, sub);
    if (fs.existsSync(srcSub)) {
      fs.mkdirSync(dstSub, { recursive: true });
      for (const f of fs.readdirSync(srcSub)) {
        if (f.endsWith(ext)) fs.copyFileSync(path.join(srcSub, f), path.join(dstSub, f));
      }
    }
  }
}

const h1 = sha256(SRC_HTML), h2 = sha256(DST_GAME), h3 = sha256(DST_ANDROID);
if (h1 !== h2 || h1 !== h3) {
  console.error("Sinkronisasi gagal: hash berkas HTML tidak cocok.");
  process.exit(1);
}
const ver = (fs.readFileSync(SRC_HTML, "utf8").match(/APP_VERSION="([^"]+)"/) || [])[1] || "?";
console.log(`Sinkron selesai (${ver}) SHA256=${h1.slice(0, 16)}...`);
