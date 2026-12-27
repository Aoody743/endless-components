// Builds index.html from sample/page.html by placing scripts marked data-inline inside the page,
// so the sample also works when it is opened as a file. Edit sample/page.html, not index.html.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
export const build = () => readFileSync(join(root, 'sample/page.html'), 'utf8')
  .replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Built from sample/page.html by `npm run sample`. Do not edit. -->')
  .replace(/<script data-inline src="([^"]+)"><\/script>/g, (_, src) => `<script>\n${readFileSync(join(root, src), 'utf8')}</script>`);
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(join(root, 'index.html'), build());
