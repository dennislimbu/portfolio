// Generates the pixel-art sprite sheets in public/sprites/*.svg
//
//   npm run sprites
//
// Each sheet is N frames laid out left-to-right, every frame W×H pixels.
// The site animates them with CSS steps(), so no JavaScript runs per frame.
// Want hand-drawn art instead? Export a horizontal sprite sheet from
// Aseprite / Piskel with the same frame size and drop it in public/sprites.

import { mkdirSync, writeFileSync } from 'node:fs';

const W = 48;
const H = 32;
const GROUND = 26;

// ── Palette ────────────────────────────────────────────────────────────
const C: Record<string, string> = {
  K: '#1c1a24', // hair / outline
  S: '#f2b880', // skin
  s: '#d08a58', // skin shade
  E: '#1c1a24', // eyes
  N: '#2c3a5e', // jumper
  n: '#1f2a46', // jumper shade
  P: '#4a4a5c', // trousers
  B: '#2a2222', // shoes
  W: '#ffffff',
  w: '#d8eef8',
  sky1: '#8fd0f4',
  sky2: '#b8e4fa',
  night1: '#0b1030',
  night2: '#17204a',
  grass: '#5cb43c',
  grass2: '#48a030',
  grassD: '#2f7a1e',
  dirt: '#a8743c',
  water: '#3a8ad0',
  waterL: '#8cc8f0',
  wood: '#8a5a30',
  woodD: '#5e3a1c',
  metal: '#9a9aa8',
  metalD: '#5a5a68',
  screen: '#7cf07c',
  mug: '#e85040',
  fire1: '#f8d040',
  fire2: '#f88820',
  fire3: '#e03818',
  log: '#6a4020',
  tent: '#e07038',
  tentD: '#a84a20',
  bag: '#3a78c8',
  bagD: '#2a5a98',
  pan: '#34343e',
  egg: '#fff8e8',
  yolk: '#f8c020',
  plate: '#303038',
  red: '#e83838',
  mallow: '#fff4e0',
  moon: '#f8e8a8',
  green: '#3c8c3c',
};

// ── Tiny canvas ────────────────────────────────────────────────────────
class Canvas {
  px: (string | null)[][];
  constructor(
    public w = W,
    public h = H,
  ) {
    this.px = Array.from({ length: h }, () => Array<string | null>(w).fill(null));
  }
  dot(x: number, y: number, c: string | null | undefined) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h && c) this.px[y][x] = C[c] || c;
  }
  get(x: number, y: number): string | null {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.px[y][x] : null;
  }
  rect(x: number, y: number, w: number, h: number, c: string) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.dot(x + i, y + j, c);
  }
  // Draw a grid of characters; '.' = transparent.
  grid(x: number, y: number, rows: string[], flip = false) {
    rows.forEach((row, j) =>
      [...row].forEach((ch, i) => {
        if (ch !== '.') this.dot(flip ? x + row.length - 1 - i : x + i, y + j, ch);
      }),
    );
  }
}

// ── Dennis ─────────────────────────────────────────────────────────────
const HEAD: Record<string, string[]> = {
  normal: ['..K.K.K.', '.KKKKKKK', 'KKKKKKKK', 'KKKSSKSK', 'KSSESSE.', '.SSSSSS.', '..SSsS..', '...SS...'],
  blink: ['..K.K.K.', '.KKKKKKK', 'KKKKKKKK', 'KKKSSKSK', 'KSSsSSs.', '.SSSSSS.', '..SSsS..', '...SS...'],
  happy: ['..K.K.K.', '.KKKKKKK', 'KKKKKKKK', 'KKKSSKSK', 'KSSESSE.', '.SSSSSS.', '..SKKS..', '...SS...'],
  sip: ['..K.K.K.', '.KKKKKKK', 'KKKKKKKK', 'KKKSSKSK', 'KSSsSSs.', '.SSSSSS.', '..SSSS..', '...SS...'],
};

const BODY: Record<string, string[]> = {
  stand: ['.NNNNNN.', 'NNNNNNNN', 'NnNNNNnN', 'SnNNNNnS', '.PPPPPP.', '.PP..PP.', '.PP..PP.', '.BB..BBB'],
  runA: ['.NNNNNN..', 'NNNNNNNNS', 'SNNNNNNN.', '.NNNNNN..', '.PPPPPP..', 'PPP...PP.', 'BP.....PB', 'B........'],
  runB: ['.NNNNNN.', '.NNNNNNN', '.NNNNNNS', '.NNNNNN.', '.PPPPPP.', '..PPPP..', '..PP.PP.', '..BB.BBB'],
  // sitting on the ground, legs forward, arms reaching forward
  sitReach: ['.NNNNNN...', 'NNNNNNNN..', 'NNNNNNNNNS', 'NnNNNNnN..', '.PPPPPPPPB', '.PPPPPPPPB'],
  sitReach2: ['.NNNNNN...', 'NNNNNNNN..', 'NNNNNNNNS.', 'NnNNNNnN..', '.PPPPPPPPB', '.PPPPPPPPB'],
  sitHold: ['.NNNNNN...', 'NNNNNNNNS.', 'NNNNNNNn..', 'NnNNNNnN..', '.PPPPPPPPB', '.PPPPPPPPB'],
  sitSip: ['.NNNNNNS..', 'NNNNNNNn..', 'NNNNNNNN..', 'NnNNNNnN..', '.PPPPPPPPB', '.PPPPPPPPB'],
  // weights: arms drawn separately
  lift: ['.NNNNNN.', '.NNNNNN.', '.NnNNnN.', '.NNNNNN.', '.PPPPPP.', 'PP....PP', 'PP....PP', 'BB....BB'],
  cookA: ['.NNNNNN..', 'NNNNNNNNS', 'NnNNNNNN.', 'SnNNNNnN.', '.PPPPPP..', '.PP..PP..', '.PP..PP..', '.BB..BBB.'],
  cookB: ['.NNNNNN.S', 'NNNNNNNN.', 'NnNNNNNN.', 'SnNNNNnN.', '.PPPPPP..', '.PP..PP..', '.PP..PP..', '.BB..BBB.'],
};

// x,y = top-left of the 8×16 character box. Sitting bodies are 6 rows tall.
function dennis(c: Canvas, x: number, y: number, head = 'normal', body = 'stand') {
  c.grid(x, y, HEAD[head]);
  c.grid(x, y + 8, BODY[body]);
}

// ── Scenery helpers ────────────────────────────────────────────────────
function daySky(c: Canvas) {
  c.rect(0, 0, W, 10, 'sky1');
  c.rect(0, 10, W, GROUND - 10, 'sky2');
}
function nightSky(c: Canvas, f = 0) {
  c.rect(0, 0, W, 12, 'night1');
  c.rect(0, 12, W, GROUND - 12, 'night2');
  const stars = [[3, 3], [11, 7], [19, 2], [27, 9], [33, 4], [44, 8], [7, 14], [39, 15], [23, 16]];
  stars.forEach(([x, y], i) => c.dot(x, y, (i + f) % 3 === 0 ? 'night2' : 'W'));
  c.rect(39, 2, 3, 1, 'moon');
  c.rect(38, 3, 5, 3, 'moon');
  c.rect(39, 6, 3, 1, 'moon');
  c.dot(39, 4, '#e0cc80');
}
function cloud(c: Canvas, x: number, y: number) {
  c.rect(x + 2, y, 4, 1, 'W');
  c.rect(x + 1, y + 1, 7, 1, 'W');
  c.rect(x, y + 2, 10, 1, 'W');
  c.rect(x, y + 3, 10, 1, 'w');
}
function grass(c: Canvas, night = false, offset = 0) {
  const g1 = night ? '#24563a' : 'grass';
  const g2 = night ? '#1d4830' : 'grass2';
  const gd = night ? '#133222' : 'grassD';
  c.rect(0, GROUND, W, H - GROUND, g1);
  for (let x = 0; x < W; x++) {
    if ((x + offset) % 8 < 4) c.rect(x, GROUND + 2, 1, H - GROUND - 2, g2);
    if ((x + offset) % 6 === 0) c.dot(x, GROUND - 1, gd);
  }
  c.rect(0, H - 1, W, 1, gd);
}
function fire(c: Canvas, x: number, y: number, f: number) {
  // logs
  c.rect(x - 1, y + 4, 9, 2, 'log');
  c.dot(x - 1, y + 5, 'woodD');
  c.dot(x + 7, y + 4, 'woodD');
  const flames = [
    ['...1...', '..121..', '.12321.', '1233321', '.12321.'],
    ['..1....', '..12...', '.1231..', '.12321.', '1233321'],
    ['....1..', '...21..', '..1321.', '.12331.', '1233321'],
  ][f % 3];
  flames.forEach((row, j) =>
    [...row].forEach((ch, i) => ch !== '.' && c.dot(x + i, y - 1 + j, { 1: 'fire3', 2: 'fire2', 3: 'fire1' }[ch])),
  );
}
function steam(c: Canvas, x: number, y: number, f: number) {
  const pts = [
    [[0, 0], [1, -1], [0, -2]],
    [[1, 0], [0, -1], [1, -2]],
    [[0, -1], [1, -2], [0, -3]],
  ][f % 3];
  pts.forEach(([dx, dy]) => c.dot(x + dx, y + dy, 'W'));
}

// ── Scenes ─────────────────────────────────────────────────────────────
const scenes: Record<string, Canvas[]> = {
  coding: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    daySky(c);
    cloud(c, 4, 3);
    cloud(c, 34, 6);
    grass(c);
    // desk
    c.rect(24, 18, 20, 2, 'wood');
    c.rect(24, 20, 20, 1, 'woodD');
    c.rect(26, 21, 2, 5, 'woodD');
    c.rect(40, 21, 2, 5, 'woodD');
    // chair
    c.rect(12, 20, 9, 2, 'woodD');
    c.rect(12, 14, 2, 6, 'woodD');
    c.rect(13, 22, 1, 4, 'woodD');
    c.rect(19, 22, 1, 4, 'woodD');
    // laptop (screen faces Dennis)
    c.rect(30, 11, 1, 7, 'metalD');
    c.rect(31, 11, 6, 7, 'metal');
    c.rect(32, 12, 4, 5, f % 2 ? 'screen' : '#5ad05a');
    c.rect(26, 17, 11, 1, 'metal');
    // code lines on the back of the lid glow
    c.dot(33, 13 + (f % 3), 'K');
    c.dot(34, 15 - (f % 2), 'K');
    dennis(c, 15, 6, f === 3 ? 'blink' : 'normal', f % 2 ? 'sitReach2' : 'sitReach');
    // mug of coffee on desk
    c.rect(40, 15, 3, 3, 'mug');
    c.dot(43, 16, 'mug');
    steam(c, 41, 13, f);
    return c;
  }),

  coffee: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    daySky(c);
    cloud(c, 26, 4);
    grass(c);
    // bench
    c.rect(8, 20, 22, 2, 'wood');
    c.rect(10, 22, 2, 4, 'woodD');
    c.rect(26, 22, 2, 4, 'woodD');
    // tree
    c.rect(38, 10, 3, 16, 'woodD');
    c.rect(33, 3, 13, 8, 'green');
    c.rect(35, 1, 9, 2, 'green');
    c.rect(34, 10, 11, 2, 'grassD');
    const sipping = f === 2;
    dennis(c, 12, 6, sipping ? 'sip' : f === 3 ? 'happy' : 'normal', sipping ? 'sitSip' : 'sitHold');
    // mug
    if (sipping) {
      c.rect(19, 11, 3, 3, 'mug');
    } else {
      c.rect(21, 15, 3, 3, 'mug');
      c.dot(24, 16, 'mug');
      steam(c, 22, 13, f);
    }
    return c;
  }),

  running: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    daySky(c);
    cloud(c, (30 - f * 3 + W) % W, 4);
    cloud(c, (8 - f * 3 + W) % W, 8);
    grass(c, false, f * 3);
    // distant hills
    for (let x = 0; x < W; x++) {
      const h = 3 + Math.round(2 * Math.sin((x + f * 2) / 5));
      c.rect(x, GROUND - h, 1, h, '#7cc860');
    }
    const bob = f % 2 ? 0 : -1;
    dennis(c, 19, 10 + bob, 'normal', f % 2 ? 'runB' : 'runA');
    // dust puffs
    if (f % 2 === 0) {
      c.dot(16, GROUND - 1, 'w');
      c.dot(14, GROUND - 2, 'w');
    }
    return c;
  }),

  weights: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    // gym wall
    c.rect(0, 0, W, GROUND, '#d8c8a8');
    for (let y = 4; y < GROUND; y += 5) c.rect(0, y, W, 1, '#c4b290');
    c.rect(0, GROUND, W, H - GROUND, '#8a6a48');
    for (let x = 0; x < W; x += 6) c.rect(x, GROUND, 1, H - GROUND, '#7a5a3a');
    // rack of dumbbells
    c.rect(36, 18, 10, 1, 'metalD');
    c.rect(37, 19, 1, 7, 'metalD');
    c.rect(44, 19, 1, 7, 'metalD');
    [37, 40, 43].forEach((x) => c.rect(x, 16, 2, 2, 'plate'));
    const up = f === 1 || f === 2;
    const x = 18;
    const y = 10;
    dennis(c, x, y, up ? 'happy' : 'normal', 'lift');
    // arms + barbell
    const barY = up ? y - 3 : y + 7;
    if (up) {
      c.rect(x, y - 2, 1, 10, 'N');
      c.rect(x + 7, y - 2, 1, 10, 'N');
      c.dot(x, y - 2, 'S');
      c.dot(x + 7, y - 2, 'S');
    } else {
      c.rect(x - 1, y + 8, 1, 2, 'N');
      c.rect(x + 8, y + 8, 1, 2, 'N');
      c.dot(x - 1, y + 7, 'S');
      c.dot(x + 8, y + 7, 'S');
    }
    c.rect(x - 6, barY, 20, 1, 'metal');
    c.rect(x - 6, barY - 2, 2, 5, 'plate');
    c.rect(x + 12, barY - 2, 2, 5, 'plate');
    c.rect(x - 4, barY - 1, 1, 3, 'plate');
    c.rect(x + 11, barY - 1, 1, 3, 'plate');
    // sweat drop
    if (f === 2) c.dot(x + 8, y + 3, 'waterL');
    return c;
  }),

  fishing: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    daySky(c);
    cloud(c, 30, 3);
    // lake
    c.rect(0, 18, W, H - 18, 'water');
    for (let i = 0; i < 6; i++) c.rect((i * 9 + f * 2) % W, 21 + (i % 3) * 3, 3, 1, 'waterL');
    // far shore
    c.rect(0, 16, W, 2, 'grass2');
    // dock
    c.rect(0, 20, 20, 2, 'wood');
    c.rect(0, 22, 20, 1, 'woodD');
    c.rect(4, 23, 2, 9, 'woodD');
    c.rect(15, 23, 2, 9, 'woodD');
    dennis(c, 6, 6, f === 3 ? 'blink' : 'normal', 'sitHold');
    // rod
    const tipY = f === 2 ? 4 : 3;
    for (let i = 0; i < 12; i++) c.dot(15 + i, 15 - Math.round(i * ((15 - tipY) / 12)), 'wood');
    // line + bobber
    const bobY = 19 + (f % 2);
    for (let y = tipY + 1; y < bobY; y++) c.dot(27, y, '#e8e8e8');
    c.dot(27, bobY, 'red');
    c.dot(27, bobY + 1, 'W');
    if (f === 2) {
      c.dot(25, 20, 'waterL');
      c.dot(29, 20, 'waterL');
    }
    return c;
  }),

  cooking: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    daySky(c);
    cloud(c, 4, 4);
    grass(c);
    // camp stove
    c.rect(26, 21, 12, 5, 'metalD');
    c.rect(27, 22, 10, 3, 'metal');
    fire(c, 29, 18, f);
    const flip = f === 1 || f === 2;
    dennis(c, 14, 10, f === 2 ? 'happy' : 'normal', flip ? 'cookB' : 'cookA');
    // pan + handle held by Dennis
    const panY = flip ? 17 : 18;
    c.rect(23, panY - 1, 4, 1, 'pan');
    c.rect(27, panY, 9, 1, 'pan');
    c.rect(28, panY + 1, 7, 1, 'pan');
    // egg / pancake mid-air
    const eggY = [panY - 1, panY - 5, panY - 7, panY - 1][f];
    c.rect(30, eggY, 3, 1, 'egg');
    c.dot(31, eggY, 'yolk');
    if (f === 0) steam(c, 31, panY - 3, f);
    return c;
  }),

  campfire: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    nightSky(c, f);
    // tree silhouettes
    [[2, 8], [42, 6]].forEach(([x, h]) => {
      c.rect(x, GROUND - h - 8, 5, 8, '#0e2a1e');
      c.rect(x + 2, GROUND - h, 1, h, '#0e2a1e');
    });
    grass(c, true);
    // log seat
    c.rect(8, 22, 12, 3, 'log');
    c.dot(8, 23, 'woodD');
    dennis(c, 10, 8, f === 3 ? 'happy' : 'normal', 'sitReach');
    // glow on the ground
    c.rect(24, GROUND, 14, 1, '#4a5a2a');
    fire(c, 28, 19, f);
    // marshmallow stick
    for (let i = 0; i < 8; i++) c.dot(19 + i, 18 - Math.floor(i / 3), 'wood');
    c.rect(27, 14, 2, 2, f === 3 ? '#e8b060' : 'mallow');
    // sparks
    c.dot(30 + (f % 2), 14 - f, 'fire1');
    return c;
  }),

  sleeping: [0, 1, 2, 3].map((f) => {
    const c = new Canvas();
    nightSky(c, f);
    grass(c, true);
    // tent
    const tx = 12;
    for (let j = 0; j < 14; j++) {
      c.rect(tx + 12 - j, 12 + j, j * 2 + 1, 1, 'tent');
      c.dot(tx + 12 - j, 12 + j, 'tentD');
      c.dot(tx + 12 + j, 12 + j, 'tentD');
    }
    // open door
    for (let j = 4; j < 14; j++) c.rect(tx + 12 - Math.floor(j / 2), 12 + j, Math.floor(j / 2) * 2 + 1, 1, '#2a1a10');
    // sleeping bag sticking out
    c.rect(tx + 8, 23, 18, 3, 'bag');
    c.rect(tx + 8, 25, 18, 1, 'bagD');
    // head on pillow (rotated)
    c.rect(tx + 24, 22, 5, 4, 'W');
    c.grid(tx + 22, 20, ['..KKKK', '.KKKKK', 'KSSSKK', 'SSsSKK', '.SSSK.']);
    // Zzz
    const z = [
      [tx + 27, 18],
      [tx + 30, 12],
      [tx + 33, 6],
    ];
    z.forEach(([x, y], i) => {
      if (i <= f % 4 && f !== 3) c.grid(x, y - (f % 2), ['ZZZ', '..Z', '.Z.', 'ZZZ'].map((r) => r.replace(/Z/g, 'W')));
    });
    // lantern
    c.rect(8, 22, 2, 3, 'fire1');
    c.rect(8, 21, 2, 1, 'metalD');
    return c;
  }),
};

// ── SVG output: one <path> per colour, horizontal runs merged ─────────
function toSvg(frames: Canvas[]): string {
  const { w, h } = frames[0];
  const byColor: Record<string, string[]> = {};
  frames.forEach((c, fi) => {
    for (let y = 0; y < h; y++) {
      let x = 0;
      while (x < w) {
        const col = c.px[y][x];
        if (!col) {
          x++;
          continue;
        }
        let run = 1;
        while (x + run < w && c.px[y][x + run] === col) run++;
        (byColor[col] ||= []).push(`M${fi * w + x} ${y}h${run}v1h-${run}z`);
        x += run;
      }
    }
  });
  const paths = Object.entries(byColor)
    .map(([col, d]) => `<path fill="${col}" d="${d.join('')}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w * frames.length} ${h}" width="${w * frames.length}" height="${h}" shape-rendering="crispEdges">${paths}</svg>`;
}

function write(dir: string, name: string, frames: Canvas[]) {
  mkdirSync(`public/${dir}`, { recursive: true });
  const svg = toSvg(frames);
  writeFileSync(`public/${dir}/${name}.svg`, svg);
  console.log(`${dir}/${name}.svg  ${frames.length} frame(s)  ${(svg.length / 1024).toFixed(1)} KB`);
}

for (const [name, frames] of Object.entries(scenes)) write('sprites', name, frames);

// ═════════════════════════════════════════════════════════════════════
//  OVERWORLD: top-down tiles + walking sprite (day & night palettes)
// ═════════════════════════════════════════════════════════════════════

interface WorldPalette {
  grass: string;
  dotLight: string;
  dotDark: string;
  sand: string;
  sandDot: string;
  leafDark: string;
  leaf: string;
  leafLight: string;
  leafHi: string;
  trunk: string;
  shadow: string;
  outline: string;
}

const DAY: WorldPalette = {
  grass: '#74cca4',
  dotLight: '#a4e6c6',
  dotDark: '#5cb48e',
  sand: '#bfe8d2',
  sandDot: '#d8f4e4',
  leafDark: '#2c7a48',
  leaf: '#4ea860',
  leafLight: '#78c870',
  leafHi: '#a8e088',
  trunk: '#7a5232',
  shadow: '#4f9c7c',
  outline: '#1f4a34',
};

const NIGHT: WorldPalette = {
  grass: '#2c5c62',
  dotLight: '#3e7678',
  dotDark: '#224a52',
  sand: '#3e6e74',
  sandDot: '#4c8084',
  leafDark: '#123a30',
  leaf: '#1f5442',
  leafLight: '#2f6c50',
  leafHi: '#438660',
  trunk: '#3e2a20',
  shadow: '#1e464e',
  outline: '#0a1e1c',
};

// Cheap deterministic hash so tiles look random but rebuild identically.
const rnd = (x: number, y: number, seed = 1) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

function grassTile(p: WorldPalette, size = 16): Canvas {
  const c = new Canvas(size, size);
  c.rect(0, 0, size, size, p.grass);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const r = rnd(x, y);
      if (r < 0.07) c.dot(x, y, p.dotLight);
      else if (r > 0.95) c.dot(x, y, p.dotDark);
    }
  return c;
}

function sandTile(p: WorldPalette): Canvas {
  const c = new Canvas(16, 16);
  c.rect(0, 0, 16, 16, p.sand);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (rnd(x, y, 3) < 0.08) c.dot(x, y, p.sandDot);
  return c;
}

function tallGrassTile(p: WorldPalette): Canvas {
  const c = grassTile(p);
  // two staggered leafy tufts per tile
  const tuft = [
    '.X....X.',
    'XLX..XLX',
    'XHLXXLHX',
    'XLLHLLLX',
    'DLLLLHLD',
    'XDLLLLDX',
    '.XDDDDX.',
    '..XXXX..',
  ];
  const draw = (ox: number, oy: number) =>
    tuft.forEach((row, j) =>
      [...row].forEach((ch, i) => {
        const col = { X: p.outline, L: p.leafLight, H: p.leafHi, D: p.leaf }[ch];
        if (col) c.dot((ox + i) % 16, (oy + j) % 16, col);
      }),
    );
  draw(0, 0);
  draw(8, 0);
  draw(4, 8);
  draw(12, 8);
  return c;
}

function treeTile(p: WorldPalette): Canvas {
  const S = 32;
  const c = grassTile(p, S);
  const cx = 15.5;
  const cy = 13;
  // shadow on the grass
  for (let y = 22; y < 31; y++)
    for (let x = 4; x < 28; x++) if (((x - cx) / 12) ** 2 + ((y - 26.5) / 4) ** 2 < 1) c.dot(x, y, p.shadow);
  // trunk
  c.rect(13, 22, 6, 6, p.trunk);
  c.rect(13, 27, 6, 1, p.outline);
  c.rect(12, 22, 1, 6, p.outline);
  c.rect(19, 22, 1, 6, p.outline);
  // scalloped canopy
  const inside = (x: number, y: number) => {
    const a = Math.atan2(y - cy, x - cx);
    const r = 1 + 0.07 * Math.sin(a * 9);
    return ((x - cx) / 14) ** 2 + ((y - cy) / 12.5) ** 2 < r * r;
  };
  for (let y = 0; y < 27; y++)
    for (let x = 0; x < S; x++) {
      if (!inside(x, y)) continue;
      const shade = (x - cx) * 0.35 + (y - cy) * 0.8; // light from top-left
      const r = rnd(x, y, 7);
      let col = p.leaf;
      if (shade > 6 + r * 3) col = p.leafDark;
      else if (shade < -5 + r * 3) col = p.leafLight;
      // leaf clusters: little highlight arcs
      if ((x * 3 + y * 5) % 11 === 0 && shade < 4) col = p.leafHi;
      if ((x * 7 + y * 3) % 13 === 0 && shade > -2) col = p.leafDark;
      c.dot(x, y, col);
    }
  // outline the canopy
  for (let y = 0; y < 27; y++)
    for (let x = 0; x < S; x++)
      if (!inside(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inside(x + dx, y + dy)) && y < 23)
        c.dot(x, y, p.outline);
  return c;
}

// Adds a 1px dark outline around every opaque pixel (GBA sprite look).
function outline(src: Canvas, col: string): Canvas {
  const c = new Canvas(src.w, src.h);
  c.px = src.px.map((r) => r.slice());
  for (let y = 0; y < src.h; y++)
    for (let x = 0; x < src.w; x++)
      if (!src.get(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => src.get(x + dx, y + dy)))
        c.dot(x, y, col);
  return c;
}

// Top-down Dennis walking right (flip with CSS for left). 16×20 frames.
const WALK_HEAD = [
  '....K.KK.K......',
  '...KKKKKKKK.....',
  '..KKKKKKKKKK....',
  '..KKKKKKKKSK....',
  '..KKKKKKSSES....',
  '..KKKKSSSSSS....',
  '...KKSSSSSs.....',
  '....SSSSSS......',
];
const WALK_BODY: string[][] = [
  // contact
  ['....NNNNN.......', '...NNNNNNN......', '...NNNNNSN......', '...nNNNNSS......', '....PPPPP.......', '...PP...PP......', '..BB.....BB.....', '................'],
  // passing
  ['....NNNNN.......', '...NNNNNNN......', '...NNSNNNN......', '...nSSNNnN......', '....PPPPP.......', '.....PPP........', '.....BBB........', '................'],
  // contact (other leg)
  ['....NNNNN.......', '...NNNNNNN......', '...NNNNSNN......', '...nNNNSSN......', '....PPPPP.......', '...PP...PP......', '...BB....BB.....', '................'],
  // passing
  ['....NNNNN.......', '...NNNNNNN......', '...NNNNNNS......', '...nNNNNnSS.....', '....PPPPP.......', '.....PPP........', '....BBB.........', '................'],
];

function walker(): Canvas[] {
  return WALK_BODY.map((body, f) => {
    const c = new Canvas(16, 20);
    const bob = f % 2 === 1 ? -1 : 0;
    c.grid(0, 2 + bob, WALK_HEAD);
    c.grid(0, 10 + bob, body);
    return outline(c, '#181820');
  });
}

for (const [suffix, p] of [['day', DAY], ['night', NIGHT]] as const) {
  write('tiles', `grass-${suffix}`, [grassTile(p)]);
  write('tiles', `sand-${suffix}`, [sandTile(p)]);
  write('tiles', `tallgrass-${suffix}`, [tallGrassTile(p)]);
  write('tiles', `tree-${suffix}`, [treeTile(p)]);
}
write('sprites', 'walk', walker());
