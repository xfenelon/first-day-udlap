const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const downloads = path.join(process.env.USERPROFILE, "Downloads");
const dst = path.join(downloads, "fotos-app");

// Busca todas las carpetas en Descargas que empiecen con "Class"
const sources = fs
  .readdirSync(downloads, { withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name.startsWith("Class"))
  .map((e) => path.join(downloads, e.name));

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return walk(full);
    return /\.jpe?g$/i.test(e.name) ? [full] : [];
  });
}

// Nombre nuevo: walk-fecha, código del salón, o nombre limpio
function newName(base) {
  let m;
  if ((m = base.match(/^(\d{8}_\d{6})/))) return "walk-" + m[1];
  if ((m = base.match(/^([A-Za-z]{1,2})\s*-?\s*(\d{3,4}[A-Za-z]?)/)))
    return (m[1] + m[2]).toLowerCase() + (/_2$/.test(base) ? "-2" : "");
  return base
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

(async () => {
  if (sources.length === 0) {
    console.log("No encontré ninguna carpeta 'Class' en Descargas. ¿Ya extrajiste el .zip?");
    return;
  }
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(dst, { recursive: true });

  const files = sources.flatMap(walk).sort();
  const used = new Set();
  const list = [];

  for (const file of files) {
    const base = newName(path.parse(file).name);
    let name = base;
    let i = 2;
    while (used.has(name)) name = `${base}-${i++}`;
    used.add(name);

    await sharp(file)
      .rotate() // la gira según el celular
      .resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 72 })
      .toFile(path.join(dst, name + ".jpg"));

    list.push(`${name}.jpg  <=  ${path.basename(file)}`);
  }

  fs.writeFileSync(path.join(dst, "_lista.txt"), list.join("\n"));
  console.log(list.join("\n"));
  console.log(`\nListo: ${files.length} fotos en ${dst}`);
})();