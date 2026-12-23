import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// One booking screen drawn twice. Left (tick): each arrow says what its control does. Right (cross): same screen, four
// wrong arrows, and the label beside each says what people read instead.
const OK = '#17733F', NO = '#B3261E', B = C.line.text
const W = 470, Y = 200, H = 736, XA = 312, XB = 1600 - 312 - W
const ROWS = [ // centre y inside the card, right icon, its meaning, wrong icon, what it says instead
  [76, 'arrow-left', 'Back', 'undo', 'Undo'],
  [300, 'chevron-right', 'Next', 'chevrons-right', 'Skip to end'],
  [522, 'chevron-down', 'Opens a list', 'arrow-right', 'Go there'],
  [654, 'external-link', 'Leaves site', 'arrow-down', 'Scrolls'],
]
const screen = (k, col) => {
  const ic = (i, s = 60) => `<span class="hl" style="--h:${col}">${icon(ROWS[i][k], 'line', s, col)}</span>`
  return `<div class="ph">
    <div class="bar">${ic(0)}<b>Room 12</b></div>
    <div class="pic">${icon('bed-double', 'duo', 150, B)}<span class="nx">${ic(1)}</span></div>
    <div class="sel"><b>2 guests</b>${ic(2)}</div>
    <div class="lnk"><b>Hotel website</b>${ic(3)}</div>
  </div>`
}
const mark = (ok, t) => `<div class="mk" style="color:${ok ? OK : NO}"><span style="background:${ok ? OK : NO}">${icon(ok ? 'check' : 'close', 'line', 50, '#fff')}</span><b>${t}</b></div>`

export default {
  alt: 'The same hotel booking screen drawn twice. With a tick: a left arrow for back, a right chevron for the next photo, a down chevron on the guests dropdown and an arrow leaving a box on the hotel website link. With a cross: an undo arrow, a double chevron, a right arrow and a down arrow in the same places, labelled Undo, Skip to end, Go there and Scrolls.',
  bg: 'linear-gradient(160deg, #F6F8FF 0%, #E3E9FF 100%)',
  art: () => [
    at(mark(true, 'Fits the job'), { x: XA, y: 82 }),
    at(mark(false, 'Wrong job'), { x: XB, y: 82 }),
    at(screen(1, OK), { x: XA, y: Y, w: W, h: H }),
    at(screen(3, NO), { x: XB, y: Y, w: W, h: H }),
    ...ROWS.map(([y, , t]) => at(`<div class="nt l" style="color:${OK}"><b>${t}</b><i></i></div>`, { x: 64, y: Y + y - 30, w: XA - 64 - 6, h: 60 })),
    ...ROWS.map(([y, , , , t]) => at(`<div class="nt" style="color:${NO}"><i></i><b>${t}</b></div>`, { x: XB + W + 6, y: Y + y - 30, w: XA - 64 - 6, h: 60 })),
  ].join(''),
  css: `
.mk { display: flex; align-items: center; gap: 22px; }
.mk span { width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; }
.mk b { font: 800 50px/1 var(--font-display); letter-spacing: -.03em; white-space: nowrap; }
.ph { position: relative; box-sizing: border-box; height: 100%; border-radius: 44px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px ${rgba('#1B2F8C', 0.55)}; }
.ph b { font: 700 40px/1 var(--font-display); letter-spacing: -.025em; color: ${INK}; }
.hl { width: 88px; height: 88px; border-radius: 24px; display: grid; place-items: center; background: color-mix(in srgb, var(--h) 13%, #fff); }
.bar { position: absolute; left: 24px; right: 24px; top: 32px; display: flex; align-items: center; gap: 24px; }
.pic { position: absolute; left: 24px; right: 24px; top: 150px; height: 300px; border-radius: 28px; background: ${C.line.soft}; display: grid; place-items: center; }
.nx { position: absolute; right: 18px; top: 106px; }
.sel { position: absolute; left: 24px; right: 24px; top: 474px; height: 96px; box-sizing: border-box; padding: 0 4px 0 26px; border: 3px solid #B9C0D4; border-radius: 26px; display: flex; align-items: center; justify-content: space-between; }
.sel .hl { height: 78px; width: 78px; border-radius: 20px; }
.lnk { position: absolute; left: 24px; right: 24px; top: 610px; height: 88px; padding-left: 26px; padding-right: 6px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; }
.lnk b { color: ${B}; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 8px; }
.nt { height: 60px; display: flex; align-items: center; gap: 14px; }
.nt b { font: 700 34px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.nt i { flex: 1; min-width: 20px; height: 4px; border-radius: 2px; background: currentColor; opacity: .55; }
`,
}
