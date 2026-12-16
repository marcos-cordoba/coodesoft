// Convierte las imágenes de public/images a WebP y las reduce a un tamaño razonable.
// Uso:  node scripts/optimize-images.mjs
// Los originales (.jpg / .png) no se tocan: se crea un .webp al lado de cada uno.
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/images');

const JOBS = [
  // Banners, fondos y fotos de ciudades (ocupan todo el ancho como mucho)
  { dir: '', resize: { width: 1600, withoutEnlargement: true }, quality: 72 },
  // Fotos del equipo: se muestran a ~250 px, así que 480 px alcanza para pantallas retina
  { dir: 'team', resize: { width: 480, height: 480, fit: 'cover', position: 'top' }, quality: 78 },
  // Fotos de las tarjetas de servicios: se muestran a ~330 px de ancho
  { dir: 'services', resize: { width: 800, withoutEnlargement: true }, quality: 75 },
  // Logos de clientes y tecnologías: se muestran a 56 px de alto
  { dir: 'clients', resize: { height: 120, withoutEnlargement: true }, quality: 85 },
  { dir: 'technologies', resize: { height: 120, withoutEnlargement: true }, quality: 85 },
];

const SOURCE = /\.(jpe?g|png)$/i;
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

for (const { dir, resize, quality } of JOBS) {
  const folder = path.join(ROOT, dir);

  let names;
  try {
    names = await readdir(folder);
  } catch {
    console.warn(`(se omite: no existe ${folder})`);
    continue;
  }

  for (const name of names.filter((file) => SOURCE.test(file))) {
    const input = path.join(folder, name);
    const output = path.join(folder, name.replace(SOURCE, '.webp'));

    await sharp(input).rotate().resize(resize).webp({ quality }).toFile(output);

    const [before, after] = await Promise.all([stat(input), stat(output)]);
    console.log(`${path.join(dir, name)}: ${kb(before.size)} -> ${kb(after.size)}`);
  }
}