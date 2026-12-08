import { copyFile, mkdir } from 'node:fs/promises';

const dest = 'site/assets/fonts';
await mkdir(dest, { recursive: true });

const inter = 'node_modules/@fontsource-variable/inter/files';
await copyFile(`${inter}/inter-latin-wght-normal.woff2`, `${dest}/inter-variable.woff2`);

// Fraunces: sostituto open del serif "Editorial New" indicato da DESIGN.md (stile Oura).
// File "opsz": assi peso + dimensione ottica, cosi' i titoli grandi restano sottili e contrastati.
const fraunces = 'node_modules/@fontsource-variable/fraunces/files';
await copyFile(`${fraunces}/fraunces-latin-opsz-normal.woff2`, `${dest}/fraunces-variable.woff2`);
await copyFile(`${fraunces}/fraunces-latin-opsz-italic.woff2`, `${dest}/fraunces-variable-italic.woff2`);

console.log('font copiati in', dest);
