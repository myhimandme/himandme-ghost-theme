// Release 1.0.2 regression test: every menu link points to its own address (found on production, 12 Dec 2026:
// `{{url absolute="true"}}` inside `{{#foreach @site.navigation}}` rendered the homepage for every item).
// Checks the header, the phone menu, both footers and the blog topic bar, with addresses stored as short paths
// and as full addresses, and the topic bar's one-row fit at common screen widths. Restores the menus afterwards.
// LOCAL GHOST ONLY.   GHOST_ADMIN_EMAIL=… GHOST_ADMIN_PASSWORD=… node test/stage7/menu-links.mjs
import { createRequire } from 'node:module';

const BASE = (process.env.GHOST_URL || 'http://localhost:2368').replace(/\/$/, '');
if (!['localhost', '127.0.0.1'].includes(new URL(BASE).hostname)) { console.error('Local Ghost only.'); process.exit(2); }
let cookie = '';
async function admin(path, { method = 'GET', json } = {}) {
  const r = await fetch(`${BASE}/ghost/api/admin${path}`, { method, headers: { Origin: BASE, 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: json ? JSON.stringify(json) : undefined });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const t = await r.text(); if (!r.ok) throw new Error(`${method} ${path} -> ${r.status} ${t.slice(0, 200)}`);
  try { return t ? JSON.parse(t) : {}; } catch { return {}; }
}
let failed = 0; const check = (id, name, ok, detail) => { if (!ok) failed++; console.log(`${ok ? '✓' : '✗'} ${id} ${name}${detail ? ` — ${detail}` : ''}`); };
const PRIMARY = [['Utama', '/'], ['Disfungsi Ereksi', '/disfungsi-ereksi/'], ['Blog', '/blog/']];
const TOPICS = ['disfungsi-ereksi', 'hormon-testosteron', 'kesihatan-pelvis', 'seks-hubungan', 'gaya-hidup', 'kesihatan-mental', 'panduan'];
const SECONDARY = TOPICS.map((s) => [s, `/blog/topik/${s}/`]);
const hrefs = (html, re) => [...((html.match(re) || [''])[0]).matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(BASE, '').replace(/^https:\/\/himandme\.my/, ''));
const setMenus = (prefix) => admin('/settings/', { method: 'PUT', json: { settings: [
  { key: 'navigation', value: JSON.stringify(PRIMARY.map(([label, url]) => ({ label, url: prefix + url }))) },
  { key: 'secondary_navigation', value: JSON.stringify(SECONDARY.map(([label, url]) => ({ label, url: prefix + url }))) }] } });

await admin('/session/', { method: 'POST', json: { username: process.env.GHOST_ADMIN_EMAIL, password: process.env.GHOST_ADMIN_PASSWORD } });
const before = (await admin('/settings/')).settings.filter((s) => ['navigation', 'secondary_navigation'].includes(s.key)).map(({ key, value }) => ({ key, value }));
const want = PRIMARY.map(([, u]) => u); const wantTopics = SECONDARY.map(([, u]) => u);
try {
  for (const [name, prefix] of [['short paths', ''], ['full addresses (site domain)', BASE], ['full addresses (production domain)', 'https://himandme.my']]) {
    await setMenus(prefix); await new Promise((r) => setTimeout(r, 800));
    const home = await (await fetch(`${BASE}/`)).text();
    const blog = await (await fetch(`${BASE}/blog/`)).text();
    check('M1', `Header menu links point to their pages (${name})`, JSON.stringify(hrefs(home, /<nav class="hm-nav"[\s\S]*?<\/nav>/)) === JSON.stringify(want), hrefs(home, /<nav class="hm-nav"[\s\S]*?<\/nav>/).join(' '));
    const menu = hrefs(home, /<nav class="hm-menu__nav"[\s\S]*?<\/nav>/);
    check('M2', `Phone menu links point to their pages (${name})`, JSON.stringify(menu) === JSON.stringify(want), menu.join(' '));
    const foot = hrefs(home, /<footer[\s\S]*?<\/footer>/);
    check('M3', `Footer menu links point to their pages (${name})`, want.every((u) => foot.filter((h) => h === u).length >= 1), foot.join(' '));
    const cats = hrefs(blog, /<nav[^>]*class="hm-cats"[\s\S]*?<\/nav>/);
    check('M4', `Blog topic bar links point to their topics (${name})`, JSON.stringify(cats.slice(1)) === JSON.stringify(wantTopics) && cats[0] === '/blog/', cats.join(' '));
    const mcats = hrefs(blog, /<nav class="hm-menu__cats"[\s\S]*?<\/nav>/);
    check('M2b', `Phone menu topic links point to their topics (${name})`, JSON.stringify(mcats.slice(1)) === JSON.stringify(wantTopics), mcats.join(' '));
    const bfoot = hrefs(blog, /<footer[\s\S]*?<\/footer>/);
    check('M5', `Blog footer menu links point to their pages (${name})`, want.every((u) => bfoot.includes(u)), bfoot.join(' '));
  }
  const { chromium } = createRequire(import.meta.url)('playwright');
  const br = await chromium.launch(); const over = [];
  for (const w of [768, 1024, 1180, 1280, 1366, 1440, 1920]) {
    const p = await br.newPage({ viewport: { width: w, height: 600 } }); await p.goto(`${BASE}/blog/`, { waitUntil: 'domcontentloaded' });
    const r = await p.evaluate(() => { const c = document.querySelector('.hm-cats'); return { sw: c.scrollWidth, cw: c.clientWidth }; });
    if (r.sw > r.cw) over.push(`${w}px needs ${r.sw}/${r.cw}`); await p.close();
  }
  await br.close();
  check('M6', 'Blog topic bar fits in one row from 1024px to 1920px (and at 768px)', over.length === 0, over.join(', ') || '7 widths');
} finally {
  await admin('/settings/', { method: 'PUT', json: { settings: before } });
  console.log('✓ restored the previous menus');
}
console.log(`\n${failed ? `${failed} failed` : 'all passed'}`);
process.exit(failed ? 1 : 0);
