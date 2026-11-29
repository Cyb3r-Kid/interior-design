import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
for(const file of await readdir('public/images')){if(!file.endsWith('.jpg'))continue;for(const width of [480,800,1200,1920])await sharp(`public/images/${file}`).resize({width,withoutEnlargement:true}).webp({quality:80}).toFile(`public/images/${file.replace('.jpg','')}-${width}.webp`)}
console.log('Responsive WebP image variants generated.');
