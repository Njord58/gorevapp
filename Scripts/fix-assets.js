const fs = require("fs");
const path = require("path");

const dist = "dist";
const eski = path.join(dist, "assets", "node_modules");
const yeni = path.join(dist, "assets", "vendor");

// 1) node_modules klasörünü yeniden adlandır (GitHub'a yüklenmesi için)
if (fs.existsSync(eski)) {
  fs.cpSync(eski, yeni, { recursive: true });
  try {
    fs.rmSync(eski, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  } catch (e) {
    console.log("Eski klasör silinemedi, devam ediliyor:", e.code);
  }
}

// 2) Dosyalardaki yolları da güncelle
const gez = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? gez(path.join(d, e.name)) : [path.join(d, e.name)]
  );
for (const f of gez(dist).filter((f) => /\.(js|html|json|css)$/.test(f))) {
  const s = fs.readFileSync(f, "utf8");
  if (s.includes("assets/node_modules")) {
    fs.writeFileSync(f, s.split("assets/node_modules").join("assets/vendor"));
  }
}

// 3) 404.html kopyası (alt sayfada yenileme için)
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));