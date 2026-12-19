// Build flags.svg: one SVG file with all flags in the country list.
// Flags come from flag-icons (MIT), https://github.com/lipis/flag-icons
// Run from the repository root: node flags-build/make-flags.js
const fs = require('fs');

const H = 480;
const W = 640;

const src = fs.readFileSync('intl-phone.js', 'utf8');
const raw = src.match(/var RAW = "([\s\S]*?)";/)[1];
const isos = raw.split('|').map(row => row.split('\\t')[0]);

async function main() {
const res = await fetch('https://api.github.com/repos/lipis/flag-icons/contents/flags/4x3');
if (!res.ok) throw new Error('flag-icons list failed: ' + res.status);
const dir = await res.json();
const names = new Set(dir.map(f => f.name));

function round(f) {
  return String(Math.round(f * 100) / 100);
}

const flags = [];
for (const iso of isos) {
  const name = iso.toLowerCase() + '.svg';
  if (!names.has(name)) throw new Error('flag-icons has no ' + name);
  const url = 'https://raw.githubusercontent.com/lipis/flag-icons/main/flags/4x3/' + name;
  const r = await fetch(url);
  if (!r.ok) throw new Error(name + ': ' + r.status);
  let s = await r.text();
  s = s
    .replace(/<\?xml[^>]*\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');
  // Keep 2 decimals, which is plenty for a 640x480 canvas.
  s = s.replace(/(\d+\.\d{3,})/g, m => round(parseFloat(m)));
  s = s.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
  if (/^<svg/.test(s)) throw new Error(iso + ': nested root svg');
  flags.push({ iso, inner: s });
}

let views = '';
let body = '';
flags.forEach((f, i) => {
  views += '<view id="' + f.iso.toLowerCase() + '" viewBox="0 ' + i * H + ' ' + W + ' ' + H + '"/>';
  body += '<svg x="0" y="' + i * H + '" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' + f.inner + '</svg>';
});

const out = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + W +
  '" height="' + flags.length * H + '" viewBox="0 0 ' + W + ' ' + flags.length * H + '">' +
  '<title>IntlPhone country flags</title>' + views + body + '</svg>';

fs.writeFileSync('flags.svg', out);
console.log('flags:', flags.length, 'bytes:', Buffer.byteLength(out));
}

main().catch(e => { console.error(e); process.exit(1); });
