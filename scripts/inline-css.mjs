// 构建后处理：把首屏 CSS 内联进 index.html，减少一次阻塞渲染的请求（国内弱网下可省 0.3~0.8s）
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlPath = path.join(dist, 'index.html');
let html = await readFile(htmlPath, 'utf8');

const linkRe = /<link[^>]+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g;
const files = await readdir(path.join(dist, 'assets'));
let inlined = 0;

for (const match of [...html.matchAll(linkRe)]) {
  const [tag, href] = match;
  const name = href.split('/').pop();
  if (!files.includes(name)) continue;
  const css = await readFile(path.join(dist, 'assets', name), 'utf8');
  html = html.replace(tag, `<style>${css}</style>`);
  inlined += 1;
}

await writeFile(htmlPath, html);
console.log(`[inline-css] 已内联 ${inlined} 个样式文件，index.html ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
