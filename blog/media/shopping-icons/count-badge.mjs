import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// Count badges done well (top row, ticks) and badly (bottom row, crosses), one rule per column: position, contrast,
// big numbers and zero. The same cart every time; only the badge changes.
const GOOD = '#0B7A5B', BAD = C.solid.text
const CX = 300, W = 280, GAP = 24
const COLS = ['Position', 'Contrast', 'Big count', 'Empty cart']
const cell = (ok, i, badge, note) => at(`<div class="cb ${ok ? 'is-ok' : 'is-no'}"><div class="ct">${icon('shopping-cart', 'line', 150)}${badge}</div><span>${note}</span></div>`, { x: CX + i * (W + GAP), y: ok ? 180 : 554, w: W, h: 350 })
const side = (ok, word) => at(`<div class="sd" style="color:${ok ? GOOD : BAD}">${icon(ok ? 'check-circle' : 'x-circle', 'solid', 92)}<b>${word}</b></div>`, { x: 84, y: ok ? 180 : 554, w: 190, h: 350 })

export default {
  alt: 'Two rows of shopping cart icons with count badges. Do, marked with a tick: a badge on the top-right corner, white on dark red, 99+ for a big count and no badge on an empty cart. Avoid, marked with a cross: a badge covering the cart, pale text on a pale badge, 1284 squeezed into a small dot and a badge that says 0.',
  bg: `linear-gradient(150deg, #FFF8EC 0%, #FFE9D6 100%)`,
  art: () => [
    ...COLS.map((t, i) => at(`<b class="cl">${t}</b>`, { x: CX + i * (W + GAP), y: 100, w: W })),
    side(true, 'Do'), side(false, 'Avoid'),
    cell(true, 0, '<em class="bg">3</em>', 'Top right'),
    cell(true, 1, '<em class="bg">3</em>', 'Stands out'),
    cell(true, 2, '<em class="bg bg--w">99+</em>', 'Capped'),
    cell(true, 3, '', 'No badge'),
    cell(false, 0, '<em class="bg bg--mid">3</em>', 'Hides the cart'),
    cell(false, 1, '<em class="bg bg--pale">3</em>', 'Too pale'),
    cell(false, 2, '<em class="bg bg--tiny">1284</em>', 'Too squeezed'),
    cell(false, 3, '<em class="bg">0</em>', 'Just noise'),
  ].join(''),
  css: `
.cl { display: block; text-align: center; font: 800 42px/1 var(--font-display); letter-spacing: -.025em; color: ${INK}; }
.sd { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
.sd b { font: 800 48px/1 var(--font-display); letter-spacing: -.03em; }
.cb { box-sizing: border-box; height: 100%; padding: 34px 10px 32px; border-radius: 36px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: space-between; box-shadow: 0 30px 60px -36px rgba(120,60,10,.6); }
.cb.is-ok { border: 4px solid ${rgba(GOOD, 0.45)}; } .cb.is-no { border: 4px dashed ${rgba(BAD, 0.5)}; }
.cb > span { font: 700 34px/1 var(--font-display); letter-spacing: -.015em; color: #3D424E; white-space: nowrap; }
.ct { position: relative; width: 150px; height: 150px; margin-top: 34px; line-height: 0; }
.bg { position: absolute; box-sizing: border-box; left: 98px; top: -36px; display: grid; place-items: center; min-width: 84px; height: 84px; border-radius: 42px; background: ${BAD}; box-shadow: 0 0 0 7px #fff; color: #fff; font: 800 50px/1 var(--font-display); letter-spacing: -.02em; }
.bg--w { left: 78px; padding: 0 18px; font-size: 46px; }
.bg--mid { left: 40px; top: 34px; }
.bg--pale { background: #FFEDE6; color: #F7BFAE; }
.bg--tiny { min-width: 0; width: 64px; height: 64px; left: 106px; top: -26px; font-size: 25px; letter-spacing: -.06em; }
`,
}
