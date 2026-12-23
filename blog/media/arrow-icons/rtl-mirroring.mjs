import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// One chat screen in a left-to-right and a right-to-left layout. The whole layout swaps sides; back, the row chevron,
// reply and send also flip, while play, the clock and download keep their shape. The middle column says which is which.
const B = C.line.text, N = '#4A4F5C'
const W = 580, X = 64, Y = 176, H = 760, ROW = H / 5
const flip = (n, r) => `<span class="ic f"${r ? ' style="scale:-1 1"' : ''}>${icon(n, 'line', 66, B)}</span>`
const stay = n => `<span class="ic">${icon(n, 'line', 66, N)}</span>`
const bars = (...w) => `<span class="bs">${w.map(v => `<i style="width:${v}%"></i>`).join('')}</span>`
const screen = r => `<div class="ph" dir="${r ? 'rtl' : 'ltr'}">
  <div class="rw">${flip('arrow-left', r)}${bars(58)}</div>
  <div class="rw"><span class="av">${icon('user', 'line', 60, INK)}</span>${bars(80, 50)}${flip('chevron-right', r)}</div>
  <div class="rw">${flip('reply', r)}${bars(90)}${flip('send-horizontal', r)}</div>
  <div class="rw">${stay('play')}${bars(90)}${stay('clock')}</div>
  <div class="rw">${bars(74, 46)}${stay('download')}</div>
</div>`
const ROWS = [['Back', 1], ['Open row', 1], ['Reply, send', 1], ['Play, clock', 0], ['Download', 0]]

export default {
  alt: 'The same chat screen in a left-to-right and a right-to-left layout. The back arrow, the row chevron, reply and send are mirrored in the right-to-left version, marked Flips. Play, the clock and download move to the other side but keep their shape, marked Stays.',
  bg: 'linear-gradient(160deg, #F6F8FF 0%, #E3E9FF 100%)',
  art: () => [
    at(`<div class="tt">Left to right</div>`, { x: X, y: 84, w: W }),
    at(`<div class="tt">Right to left</div>`, { x: 1600 - X - W, y: 84, w: W }),
    at(screen(false), { x: X, y: Y, w: W, h: H }),
    at(screen(true), { x: 1600 - X - W, y: Y, w: W, h: H }),
    ...ROWS.map(([t, f], i) => at(`<div class="md ${f ? 'f' : ''}"><span>${icon(f ? 'flip-horizontal' : 'lock', 'line', 40)}<b>${f ? 'Flips' : 'Stays'}</b></span><em>${t}</em></div>`, { x: X + W, y: Y + i * ROW, w: 1600 - 2 * (X + W), h: ROW })),
  ].join(''),
  css: `
.tt { text-align: center; font: 800 52px/1 var(--font-display); letter-spacing: -.03em; color: ${INK}; }
.ph { height: 100%; border-radius: 44px; background: #fff; overflow: hidden; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px ${rgba('#1B2F8C', 0.55)}; }
.rw { box-sizing: border-box; height: ${ROW}px; padding: 0 28px; display: flex; align-items: center; gap: 28px; border-bottom: 2px solid ${rgba(INK, 0.08)}; }
.rw:last-child { border: 0; }
.ic { flex: none; width: 104px; height: 104px; border-radius: 28px; display: grid; place-items: center; background: #EFF0F3; }
.ic.f { background: ${C.line.soft}; }
.av { flex: none; width: 96px; height: 96px; border-radius: 50%; background: #EFF0F3; display: grid; place-items: center; }
.bs { flex: 1; display: flex; flex-direction: column; gap: 20px; }
.bs i { height: 22px; border-radius: 11px; background: #DCDFE8; }
.md { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: ${N}; }
.md > span { display: inline-flex; align-items: center; gap: 12px; padding: 12px 24px 12px 18px; border-radius: 999px; background: #fff; border: 3px solid currentColor; }
.md.f > span { background: ${B}; border-color: ${B}; color: #fff; }
.md b { font: 800 38px/1 var(--font-display); letter-spacing: -.02em; }
.md em { font: 600 32px/1 var(--font-display); font-style: normal; color: ${INK}; letter-spacing: -.01em; }
`,
}
