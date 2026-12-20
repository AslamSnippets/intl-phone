// Rebuild flags.svg: one row, each flag 20x15 (4:3), views keep their ids.
// Run from the repo root: node .flags-build/rebuild.js
const fs = require('fs');

const file = 'flags.svg';
let d = fs.readFileSync(file, 'utf8');

if (d.includes('width="4960" height="15"')) {
  console.log('already 20px row, nothing to do');
  process.exit(0);
}

const views = [...d.matchAll(/<view id="([a-z]{2})" viewBox="0 (\d+) 640 480"\/>/g)];
const blocks = [...d.matchAll(/<svg x="0" y="(\d+)" width="640" height="480" viewBox="0 0 640 480">/g)];

if (views.length !== 248 || blocks.length !== 248) {
  throw new Error('unexpected counts: views ' + views.length + ', blocks ' + blocks.length);
}
if (views.map((v) => v[2]).join() !== blocks.map((b) => b[1]).join()) {
  throw new Error('view and flag order differ');
}

const index = new Map(views.map((v, i) => [v[2], i]));
const width = views.length * 20;

d = d.replace(/<view id="([a-z]{2})" viewBox="0 (\d+) 640 480"\/>/g, (m, iso, y) =>
  `<view id="${iso}" viewBox="${index.get(y) * 20} 0 20 15"/>`
);
d = d.replace(/<svg x="0" y="(\d+)" width="640" height="480" viewBox="0 0 640 480">/g, (m, y) =>
  `<svg x="${index.get(y) * 20}" y="0" width="20" height="15" viewBox="0 0 640 480">`
);
d = d.replace(
  'width="640" height="119040" viewBox="0 0 640 119040"',
  `width="${width}" height="15" viewBox="0 0 ${width} 15"`
);

fs.writeFileSync(file, d);
console.log('wrote ' + file + ': ' + d.length + ' bytes, ' + width + 'x15');
