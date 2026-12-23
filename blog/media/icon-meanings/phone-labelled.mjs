import { at, icon, rgba, INK } from '../../tools/hero-kit.mjs'

// One made-up photo app screen; every icon on it is joined by a line to a pill with its meaning.
const PX = 530, PW = 540, PY = 64, PH = 790
const L = PX + 70, R = PX + PW - 70   // icon centres, left and right column
const S = 60
const ROWS = [
  [136, ['arrow-left', 'Go back'], ['more-vertical', 'More actions']],
  [250, ['search', 'Search'], ['sliders', 'Adjust the view']],
  [590, ['heart', 'Like'], ['bookmark', 'Save for later']],
  [688, ['lock', 'Private'], ['chevron-down', 'Show more']],
  [796, ['home', 'Start page'], ['user', 'Your account']],
]
const ic = (n, cx, cy) => at(icon(n, 'line', S, INK), { cx, cy, z: 3, style: 'line-height:0;' })
const line = (x, y, w, h) => at('', { x, y, w, h, z: 2, style: `background:${INK};border-radius:4px;` })
const GAP = 38
const PILL_L = 440, PILL_R = 1600 - 440

export default {
  alt: 'A photo app screen on a phone with each icon joined to its meaning: back arrow, go back; three dots, more actions; magnifying glass, search; sliders, adjust the view; heart, like; ribbon, save for later; padlock, private; chevron, show more; house, start page; plus, add; person, your account',
  bg: `radial-gradient(70% 80% at 50% 45%, #FFF6E6 0%, #FBDDB0 100%)`,
  art: () => [
    at('<div class="ph"></div>', { x: PX, y: PY, w: PW, h: PH }),
    at('Photos', { cx: 800, cy: 136, z: 3, cls: 'tt' }),
    at('', { x: PX + 26, y: 206, w: PW - 52, h: 88, z: 1, style: 'border-radius:44px;background:#F1F2F6;' }),
    at(`<div class="pic">${icon('mountain', 'soft3d', 200)}</div>`, { x: PX + 26, y: 316, w: PW - 52, h: 228, z: 1 }),
    at('Family trip', { cx: 800, cy: 688, z: 3, cls: 'al' }),
    at('', { x: PX, y: 742, w: PW, h: 2, z: 1, style: `background:${rgba(INK, 0.12)};` }),
    at(icon('plus', 'line', S, INK), { cx: 800, cy: 796, z: 3, style: 'line-height:0;' }),
    line(797, 836, 6, 46), at('<span class="pl">Add</span>', { cx: 800, cy: 898, z: 4 }),
    ...ROWS.flatMap(([y, [a, ta], [b, tb]]) => [
      ic(a, L, y), ic(b, R, y),
      line(PILL_L - 4, y - 3, L - GAP - PILL_L + 4, 6), line(R + GAP, y - 3, PILL_R - R - GAP + 4, 6),
      at(`<span class="pl">${ta}</span>`, { x: 64, y: y - 36, w: PILL_L - 64, z: 4, style: 'display:flex;justify-content:flex-end;' }),
      at(`<span class="pl">${tb}</span>`, { x: PILL_R, y: y - 36, z: 4 }),
    ]),
  ].join(''),
  css: `
.ph { box-sizing: border-box; height: 100%; border-radius: 64px; background: #fff; border: 12px solid ${INK}; box-shadow: 0 50px 80px -40px rgba(110,60,0,.6); }
.tt { font: 800 46px/1 var(--font-display); letter-spacing: -.03em; } .al { font: 600 36px/1 var(--font-display); }
.pic { height: 100%; border-radius: 28px; background: linear-gradient(180deg, #CFE6FF, #EAF4FF); display: grid; place-items: center; }
.pl { display: inline-block; padding: 16px 30px; border-radius: 999px; background: ${INK}; color: #fff; font: 700 40px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
`,
}
