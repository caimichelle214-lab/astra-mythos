import { copyFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve(process.cwd(), 'dist');
const index = resolve(dist, 'index.html');
const fallback = resolve(dist, '404.html');

try {
  await access(index);
} catch {
  throw new Error('dist/index.html was not found. Run the Vite build first.');
}

await copyFile(index, fallback);
console.log('Created dist/404.html for GitHub Pages direct-route fallback.');
