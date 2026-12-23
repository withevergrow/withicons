import { at, tile, icon, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork: an open kraft-paper box (the "pack") on a soft blue backdrop, with real with icons tiles in several
// styles popping out of it, and two file tags hanging off its side: an SVG tag and a PNG tag. A small MIT badge sits
// on the front of the box. Everything stays right of the reserved bottom-left corner.
const K = C.line
const BX = 760, BY = 520, BW = 520, BH = 300

export default {
  alt: 'Artwork of an open cardboard box with with icons tiles in several styles popping out of it, an SVG tag and a PNG tag hanging from its side and an MIT badge on the front',
  bg: `radial-gradient(${rgba(INK, 0.08)} 2px, transparent 2.5px) 0 0 / 36px 36px, radial-gradient(70% 70% at 64% 40%, #FFFFFF 0%, #EAF0FF 55%, #DCE5FF 100%)`,
  art: () => [
    // tiles bursting out of the box (behind the front panel)
    tile('home', 'line', { x: 790, y: 300, size: 140, tone: 'card', rot: -12, z: 1 }),
    tile('heart', 'kawaii', { x: 930, y: 190, size: 150, tone: 'card', rot: 6, z: 1 }),
    tile('star', 'gloss', { x: 1090, y: 270, size: 140, tone: 'card', rot: 12, z: 1 }),
    tile('settings', 'duo', { x: 960, y: 370, size: 120, tone: 'soft', rot: -4, z: 1 }),
    tile('camera', 'sticker', { x: 1150, y: 120, size: 110, tone: 'card', rot: -8, z: 1 }),
    tile('bell', 'solid', { x: 820, y: 150, size: 100, tone: 'soft', rot: 10, z: 1 }),
    // loose tiles drifting in from the left, so the box has company
    tile('folder-archive', 'gloss', { x: 300, y: 230, size: 150, tone: 'card', rot: -6 }),
    tile('download', 'duo', { x: 500, y: 380, size: 120, tone: 'soft', rot: 8 }),
    tile('file-image', 'soft3d', { x: 250, y: 430, size: 104, tone: 'card', rot: 5 }),
    // the box: back flap, body, front flaps
    at(`<div class="pk-back"></div>`, { x: BX, y: BY - 40, w: BW, h: 60, z: 0 }),
    at(`<div class="pk-body"><span class="pk-badge">${icon('badge-check', 'solid', 40, '#fff')}MIT</span></div>`, { x: BX, y: BY, w: BW, h: BH, z: 2 }),
    at(`<div class="pk-flap pk-flap--l"></div>`, { x: BX - 110, y: BY - 6, w: 130, h: 70, z: 3 }),
    at(`<div class="pk-flap pk-flap--r"></div>`, { x: BX + BW - 20, y: BY - 6, w: 170, h: 110, z: 3 }),
    // file tags on strings
    at(`<div class="pk-tag">${icon('file-code', 'line', 48, K.text)}<b>SVG</b></div>`, { x: 1240, y: 590, rot: 8, z: 4 }),
    at(`<div class="pk-tag pk-tag--png">${icon('file-image', 'line', 48, C.solid.text)}<b>PNG</b></div>`, { x: 1230, y: 730, rot: -5, z: 4 }),
  ].join(''),
  css: `
.pk-back { width: 100%; height: 100%; background: #B98A56; border-radius: 8px 8px 0 0; }
.pk-body { position: relative; width: 100%; height: 100%; border-radius: 6px 6px 18px 18px; background: linear-gradient(180deg, #D9A86C 0%, #C99556 100%);
  box-shadow: inset 0 10px 0 rgba(0,0,0,.08), 0 40px 60px -30px rgba(40,50,90,.55); }
.pk-body::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 90px; margin-left: -45px; background: rgba(255,255,255,.28); }
.pk-badge { position: absolute; left: 50%; top: 120px; translate: -50% 0; display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px; background: ${INK}; color: #fff; font: 800 40px/1 var(--font-display); letter-spacing: -.02em; }
.pk-flap { width: 100%; height: 100%; background: linear-gradient(180deg, #E4B67C 0%, #D3A064 100%); box-shadow: 0 10px 20px -12px rgba(40,50,90,.5); }
.pk-flap--l { transform-origin: 100% 0; rotate: -24deg; border-radius: 10px 4px 4px 10px; }
.pk-flap--r { transform-origin: 0 0; rotate: 24deg; border-radius: 4px 10px 10px 4px; }
.pk-tag { display: inline-flex; align-items: center; gap: 12px; padding: 16px 26px 16px 20px; border-radius: 18px; background: #fff; box-shadow: 0 18px 30px -16px rgba(40,50,90,.55), inset 0 0 0 3px ${K.soft}; }
.pk-tag b { font: 800 44px/1 var(--font-display); color: ${INK}; letter-spacing: -.02em; }
.pk-tag--png { box-shadow: 0 18px 30px -16px rgba(40,50,90,.55), inset 0 0 0 3px ${C.solid.soft}; }
`,
}
