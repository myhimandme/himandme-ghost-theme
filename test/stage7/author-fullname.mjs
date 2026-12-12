// Release 1.0.2: theme setting doctor_full_name (owner request, 12 Dec 2026). With it filled in, the author box at the
// end of an article by the doctor (staff slug dr) shows the full name, in the name and in the "Semua artikel oleh"
// link; the byline at the top keeps the staff name. Release 1.0.3: the author page (/blog/penulis/dr/) heading and
// crumb use it too. Empty: the staff name everywhere. Restores the setting afterwards.
// LOCAL GHOST ONLY.   GHOST_ADMIN_EMAIL=… GHOST_ADMIN_PASSWORD=… node test/stage7/author-fullname.mjs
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
const FULL = 'Dr Nama Penuh Ujian Tempatan';
await admin('/session/', { method: 'POST', json: { username: process.env.GHOST_ADMIN_EMAIL, password: process.env.GHOST_ADMIN_PASSWORD } });
const cs = (await admin('/custom_theme_settings/')).custom_theme_settings;
const set = (v) => admin('/custom_theme_settings/', { method: 'PUT', json: { custom_theme_settings: cs.map((s) => ({ key: s.key, value: s.key === 'doctor_full_name' ? v : s.value })) } });
const before = cs.find((s) => s.key === 'doctor_full_name');
check('F0', 'The theme registers the setting doctor_full_name', !!before);
const post = (await admin('/posts/?filter=status:published%2Btag:-hash-blok%2Bauthors:dr&include=authors&limit=1')).posts[0];
check('F0b', 'A published article by the doctor (slug dr) exists to test with', !!post);
const staff = post.authors[0].name;
const box = (h) => (h.match(/<div class="hm-art__authorbox">[\s\S]*?<\/div>\s*<\/div>/) || [''])[0];
const head = (h) => (h.match(/<header class="hm-art__head"[\s\S]*?<\/header>/) || h.match(/hm-art__byline[\s\S]{0,600}/) || [''])[0];
try {
  await set(FULL); await new Promise((r) => setTimeout(r, 800));
  let h = await (await fetch(`${BASE}/blog/${post.slug}/`)).text();
  check('F1', 'Author box name shows the full name', box(h).includes(`hm-art__authorbox-name">${FULL}<`), box(h).slice(0, 160));
  check('F2', '"Semua artikel oleh" link shows the full name', box(h).includes(`Semua artikel oleh ${FULL}`));
  check('F3', 'The byline at the top keeps the staff name', h.includes(`<strong>${staff}</strong>`) || head(h).includes(staff), staff);
  let ap = await (await fetch(`${BASE}/blog/penulis/dr/`)).text();
  const ahead = (ap.match(/<header class="hm-archive-head[\s\S]*?<\/header>/) || [''])[0];
  check('F5', 'Author page heading shows the full name (1.0.3)', ahead.includes(`hm-serif">${FULL}</h1>`), ahead.slice(0, 200));
  check('F6', 'Author page crumb shows the full name (1.0.3)', ahead.includes(`aria-current="page">${FULL}<`));
  await set(''); await new Promise((r) => setTimeout(r, 800));
  h = await (await fetch(`${BASE}/blog/${post.slug}/`)).text();
  check('F4', 'Setting empty: the author box shows the staff name', box(h).includes(`hm-art__authorbox-name">${staff}<`) && !box(h).includes(FULL));
  ap = await (await fetch(`${BASE}/blog/penulis/dr/`)).text();
  check('F7', 'Setting empty: the author page heading shows the staff name', ap.includes(`hm-serif">${staff}</h1>`) && !ap.includes(FULL));
} finally {
  await set(before ? before.value : ''); console.log('✓ restored doctor_full_name');
}
console.log(`\n${failed ? `${failed} failed` : 'all passed'}`);
process.exit(failed ? 1 : 0);
