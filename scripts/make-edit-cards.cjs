// 트렌드 에디트 소셜 카드 (1080x1350, 인스타그램 세로 = 핀터레스트 허용 비율)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs'), path = require('path');
const [, , editionsJson, publicDir, outDir, only] = process.argv;
const EDITIONS = JSON.parse(fs.readFileSync(editionsJson, 'utf8')).filter(e => !only || only.split(',').includes(e.slug));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (d, lang) => new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));
function html(e, lang) {
  const c = e[lang];
  const img = p => 'data:image/webp;base64,' + fs.readFileSync(path.join(publicDir, p)).toString('base64');
  const kicker = lang === 'ko' ? `주간 트렌드 에디트 · No. ${String(e.no).padStart(2, '0')} · ${fmt(e.date, lang)}` : `The Edit · No. ${String(e.no).padStart(2, '0')} · ${fmt(e.date, lang)}`;
  const url = lang === 'ko' ? 'kstylist.cc/ko/edit' : 'kstylist.cc/edit';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600&family=Playfair+Display:wght@500&family=Noto+Serif+KR:wght@500&family=Noto+Sans+KR:wght@500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;background:#FAFAF8;color:#1A1A1A;font-family:Manrope,'Noto Sans KR',sans-serif;padding:64px 72px;display:flex;flex-direction:column}
.mast{text-align:center;font-family:'Playfair Display',Georgia,serif;letter-spacing:.42em;padding-left:.42em;font-size:26px;color:#8D7442}
.plates{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:40px 0 0;flex:1;min-height:0}
.plates div{background:#ece9e1 center top/cover no-repeat}
.kicker{margin-top:40px;font-size:19px;letter-spacing:${lang === 'ko' ? '.06em' : '.26em'};text-transform:uppercase;color:#8D7442}
h1{font-family:${lang === 'ko' ? "'Noto Serif KR'" : "'Playfair Display'"},Georgia,serif;font-weight:500;font-size:${lang === 'ko' ? 60 : 66}px;line-height:1.15;margin-top:14px;word-break:keep-all}
p{font-size:25px;line-height:1.55;color:#4A4A4A;margin-top:16px;word-break:keep-all;max-width:900px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:30px;padding-top:22px;border-top:1px solid rgba(26,26,26,.12);font-size:20px;color:#5A5852;letter-spacing:.04em}
.sw{display:flex;gap:10px}.sw span{width:30px;height:30px;border:1px solid rgba(26,26,26,.12)}
</style></head><body>
<div class="mast">ATELIER HUE</div>
<div class="plates"><div style="background-image:url(${img(e.images.her)})"></div><div style="background-image:url(${img(e.images.him)})"></div></div>
<div class="kicker">${esc(kicker)}</div>
<h1>${esc(c.title)}</h1>
<p>${esc(c.dek)}</p>
<div class="foot"><span>${url}</span><span class="sw">${e.palette.map(s => `<span style="background:${s.hex}"></span>`).join('')}</span></div>
</body></html>`;
}
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const e of EDITIONS) for (const lang of ['ko', 'en']) {
    await page.setContent(html(e, lang), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => document.body.scrollHeight > 1350);
    const out = path.join(outDir, `${String(e.no).padStart(2, '0')}-${e.slug}-${lang}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
    console.log(path.basename(out), over ? 'OVERFLOW' : 'ok', fs.statSync(out).size);
  }
  await browser.close();
})();
