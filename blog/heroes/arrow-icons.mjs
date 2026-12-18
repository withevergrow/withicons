import { at, tile, icon, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork on warm paper: the three arrow families side by side as big tiles (arrow, chevron, triangle) with short
// hand labels, and around them the places arrows live in an interface: a dropdown field with a down chevron, a pagination
// pill, an external-link chip and an undo / redo pair.
const B = C.line, O = C.solid
const field = () => `<div class="ar-field"><b>Choose</b>${icon('chevron-down', 'line', 44, B.text)}</div>`
const pager = () => `<div class="ar-pager">${icon('chevron-left', 'line', 40, INK)}<span>1</span><span class="on">2</span><span>3</span>${icon('chevron-right', 'line', 40, INK)}</div>`
const link = () => `<div class="ar-link"><b>Docs</b>${icon('external-link', 'line', 38, B.text)}</div>`
const undo = () => `<div class="ar-undo">${icon('undo', 'line', 46, INK)}<i></i>${icon('redo', 'line', 46, INK)}</div>`

export default {
  alt: 'Artwork: big tiles of an arrow, a chevron and a triangle with hand-written labels, surrounded by a dropdown field with a down chevron, a pagination bar, an external link chip and undo and redo buttons',
  bg: `radial-gradient(${rgba(INK, 0.08)} 2px, transparent 2.5px) 0 0 / 36px 36px, radial-gradient(100% 80% at 50% 35%, #FFFFFF 0%, #EEF2FF 100%)`,
  art: () => [
    tile('arrow-right', 'solid', { x: 300, y: 170, size: 230, tone: 'color' }),
    tile('chevron-right', 'line', { x: 685, y: 170, size: 230, tone: 'card' }),
    tile('play', 'solid', { x: 1070, y: 170, size: 230, tone: 'soft' }),
    at(`<span class="ar-tag">arrow</span>`, { cx: 415, cy: 455 }),
    at(`<span class="ar-tag">chevron</span>`, { cx: 800, cy: 455 }),
    at(`<span class="ar-tag">caret</span>`, { cx: 1185, cy: 455 }),
    at(field(), { x: 760, y: 560, rot: -2 }),
    at(pager(), { x: 1040, y: 700, rot: 2 }),
    at(link(), { x: 1150, y: 545, rot: 4 }),
    at(undo(), { x: 790, y: 720, rot: -3 }),
  ].join(''),
  css: `
.ar-tag { font: 700 44px/1 var(--font-display); letter-spacing: -.02em; color: ${B.text}; }
.ar-field, .ar-pager, .ar-link, .ar-undo { display: inline-flex; align-items: center; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 34px 70px -30px rgba(17,19,24,.5); border: 1.5px solid rgba(17,19,24,.07); font-family: var(--font-display); color: ${INK}; letter-spacing: -.02em; }
.ar-field { gap: 90px; padding: 24px 28px 24px 34px; border-radius: 22px; font-size: 36px; }
.ar-field b, .ar-link b { font-weight: 700; }
.ar-pager { gap: 18px; padding: 16px 22px; border-radius: 999px; font: 700 32px/1 var(--font-mono); }
.ar-pager span { width: 54px; height: 54px; display: grid; place-items: center; border-radius: 50%; }
.ar-pager span.on { background: ${O.c}; color: #fff; }
.ar-link { gap: 14px; padding: 18px 26px; border-radius: 999px; font-size: 34px; }
.ar-undo { gap: 22px; padding: 18px 26px; border-radius: 22px; }
.ar-undo i { width: 2px; height: 46px; background: rgba(17,19,24,.15); }
`,
}
