import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// A menu button twice, at 4x: left, a "Menu" button (24 px icon, a word, 48 px tall); right, a bare 16 px icon
// with no word and no area around it. The dashed frame is what reacts to a tap; the soft circle is a 44 px fingertip.
const S = 4, OK = '#17733F', NO = '#B3261E', V = C.duo.text
const W = 716, Y = 90, H = 820, XA = 64, XB = 1600 - 64 - W
const mark = (ok, t) => `<div class="mk" style="color:${ok ? OK : NO}"><span style="background:${ok ? OK : NO}">${icon(ok ? 'check' : 'close', 'line', 56, '#fff')}</span><b>${t}</b></div>`
const rule = (h, t, c) => `<div class="rl" style="height:${h}px;color:${c}"><i></i><b>${t}</b></div>`
const tip = `<div class="tip"></div>`
const note = (n, t, c) => `<div class="nt"><span style="color:${c}">${icon(n, 'line', 56)}</span><b>${t}</b></div>`

export default {
  alt: 'Two versions of a menu button. With a tick: a button with the hamburger icon and the word Menu, 48 pixels tall, so a tap anywhere on it works. With a cross: a bare 16 pixel hamburger icon with no word, much smaller than the fingertip on top of it, so a tap beside it does nothing.',
  bg: 'linear-gradient(160deg, #F7F5FF 0%, #ECE8FF 100%)',
  art: () => [
    at(`<div class="cd"></div>`, { x: XA, y: Y, w: W, h: H }),
    at(`<div class="cd"></div>`, { x: XB, y: Y, w: W, h: H }),
    at(mark(true, 'Icon, word, room'), { x: XA + 48, y: Y + 46 }),
    at(mark(false, 'Tiny bare icon'), { x: XB + 48, y: Y + 46 }),
    // left: 48 px button
    at(`<div class="btn">${icon('menu', 'line', 24 * S, V)}<b>Menu</b></div>`, { x: XA + 48, y: 300, w: 420, h: 48 * S }),
    at(tip, { cx: XA + 48 + 46 + 48, cy: 396, w: 44 * S, h: 44 * S }),
    at(rule(48 * S, '48 px', OK), { x: XA + 492, y: 300 }),
    // right: 16 px icon
    at(tip, { cx: XB + 48 + 96, cy: 396, w: 44 * S, h: 44 * S }),
    at(`<div class="bare">${icon('menu', 'line', 16 * S, INK)}</div>`, { cx: XB + 48 + 96, cy: 396, w: 16 * S, h: 16 * S }),
    at(rule(16 * S, '16 px', NO), { x: XB + 260, y: 396 - 32 }),
    at(note('mouse-pointer-click', 'A tap anywhere on it works', OK) + note('type', 'The word is its name', OK), { x: XA + 48, y: 580, w: W - 96 }),
    at(note('mouse-pointer-click', 'A tap beside it does nothing', NO) + note('type', 'No name until you add one', NO), { x: XB + 48, y: 580, w: W - 96 }),
  ].join(''),
  css: `
.cd { height: 100%; border-radius: 40px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px ${rgba('#3C288C', 0.55)}; }
.mk { display: flex; align-items: center; gap: 24px; }
.mk span { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; }
.mk b { font: 800 52px/1 var(--font-display); letter-spacing: -.03em; white-space: nowrap; }
.btn { box-sizing: border-box; height: 100%; display: flex; align-items: center; gap: 48px; padding-left: 46px; border-radius: 40px; background: ${C.duo.soft}; outline: 5px dashed ${V}; outline-offset: -2px; }
.btn b { font: 800 72px/1 var(--font-display); letter-spacing: -.035em; color: ${INK}; }
.bare { height: 100%; outline: 5px dashed ${NO}; outline-offset: 5px; border-radius: 6px; display: grid; place-items: center; }
.tip { height: 100%; box-sizing: border-box; border-radius: 50%; background: rgba(240,150,110,.32); border: 4px solid rgba(190,90,50,.55); }
.rl { display: flex; align-items: center; gap: 20px; }
.rl i { box-sizing: border-box; height: 100%; width: 24px; border: 5px solid currentColor; border-left: 0; }
.rl b { font: 800 46px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.nt { display: flex; align-items: center; gap: 28px; padding: 38px 0; border-top: 2px solid ${rgba(INK, 0.1)}; }
.nt > span { flex: none; display: grid; }
.nt b { font: 700 39px/1.2 var(--font-display); color: ${INK}; letter-spacing: -.02em; white-space: nowrap; }
`,
}
