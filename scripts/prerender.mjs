import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');

async function prerender() {
  const template = await fs.readFile(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  if (!appHtml || !appHtml.includes('<main')) {
    throw new Error('SSR prerender produced empty or invalid <main> HTML output.');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);
  await fs.writeFile(templatePath, finalHtml, 'utf-8');

  // Remove temporary server build directory before publishing dist/
  await fs.rm(path.join(distDir, 'server'), { recursive: true, force: true });
  console.log('Prerendered full semantic HTML into dist/index.html successfully.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
