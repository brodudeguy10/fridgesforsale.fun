// npm run deploy: build, then copy dist/ over ../club/ (the folder the site serves). media that isn't in public/ stays put.
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
const here = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
for (const d of ['drops', 'house', 'data']) {
  // the big media lives in the served folder; pull it in so the build is whole
  if (!existsSync(`${here}public/${d}`) && existsSync(`${here}../club/${d}`)) { mkdirSync(`${here}public/${d}`, { recursive: true }); cpSync(`${here}../club/${d}`, `${here}public/${d}`, { recursive: true }); }
}
execSync('npx tsc --noEmit && npx vite build', { stdio: 'inherit', cwd: here });
cpSync(`${here}dist`, `${here}../club`, { recursive: true });
console.log('copied dist/ to ../club/');
