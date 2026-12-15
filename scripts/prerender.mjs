import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const htmlPath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

const template = await fs.readFile(htmlPath, 'utf-8');
const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();

const rootPattern = /<div\s+id=["']root["']\s*><\/div>/i;
if (!rootPattern.test(template)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const output = template.replace(rootPattern, `<div id="root">${appHtml}</div>`);
await fs.writeFile(htmlPath, output, 'utf-8');
await fs.rm(ssrDir, { recursive: true, force: true });

console.log('Pre-rendered dist/index.html');