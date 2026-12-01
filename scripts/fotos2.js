const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const heicConvert = require("heic-convert");

const downloads = path.join(process.env.USERPROFILE, "Downloads");
const dst = path.join(downloads, "fotos-app2");

// Carpetas que buscamos y el prefijo que les ponemos
const PREFIX = { food: "food-", sport: "sports-", other: "other-", portadas: "", nuevas: "new-" };

// Busca carpetas Food / Sport / Other en Descargas (hasta 2 niveles adentro)
function findFolders(dir, depth = 0) {
  if (depth > 2) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (!e.isDirectory()) return [];
    const full = path.join(dir, e.name);
    const key = e.name.toLowerCase();
    if (key in PREFIX) return [{ full, prefix: PREFIX[key] }];
    if (key === "fotos-app" || key === "fotos-app2" || key === "node_modules") return [];
    return findFolders(full, depth + 1);
  });
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return walk(full);
    return /\.(jpe?g|png|heic)$/i.test(e.name) ? [full] : [];
  });
}

function slug(text) {
  return text
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

(async () => {
  const folders = findFolders(downloads);
  if (folders.length === 0) {
    console.log("No encontré carpetas Food, Sport u Other en Descargas. ¿Ya extrajiste el .zip?");
    return;
  }
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(dst, { recursive: true });

  const used = new Set();
  const list = [];
  for (const { full, prefix } of folders) {
    for (const file of walk(full).sort()) {
      const base = prefix + slug(path.parse(file).name);
      let name = base;
      let i = 2;
      while (used.has(name)) name = `${base}-${i++}`;
      used.add(name);

       // Las fotos HEIC del iPhone se convierten a JPG primero
      const input = /\.heic$/i.test(file)
        ? Buffer.from(await heicConvert({ buffer: fs.readFileSync(file), format: "JPEG", quality: 0.9 }))
        : file;

      await sharp(input)
        .rotate()
        .resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 72 })
        .toFile(path.join(dst, name + ".jpg"));

      list.push(`${name}.jpg  <=  ${path.basename(full)}/${path.basename(file)}`);
    }
  }

  fs.writeFileSync(path.join(dst, "_lista.txt"), list.join("\n"));
  console.log(list.join("\n"));
  console.log(`\nListo: ${list.length} fotos en ${dst}`);
})();