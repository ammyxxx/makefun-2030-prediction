const fs = require('fs');
const path = require('path');
const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), "By 2030, my fridge will judge my diet, lock itself after 9 p.m., and report my midnight snacks to my doctor." + '\n', 'utf8');
