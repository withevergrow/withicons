// forge/hand/brutal/snail.mjs — a brutal snail crawling right: a long low blue foot that rises into a clear head with
// two thin separate eye-stalks ending in ink dots, under a big yellow shell with a bold ink spiral.
// Replaces the generated drawing, whose wedge body and clumped stalks read as a boot.
// House recipe: one ink weight, flat fills, hard ink shadow down-right, paper keyline for dark pages.
// Roles: shell c1, body c3, ink. Motion: stalks are parts.A (wm-a, wiggle), the rest wm-k, shadow wm-shadow.
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const C1 = 'var(--with-brutal-c1, #FFD23F)', C2 = 'var(--with-brutal-c2, #FF6BA8)'
const C3 = 'var(--with-brutal-c3, #4D7CFE)', C4 = 'var(--with-brutal-c4, #3DDC97)'
const W = 2.2, S = -0.6, O = 1.25, HALO = 1.6
const f = n => +n.toFixed(2)
const AR = { M: 2, L: 2, C: 6, Q: 4, H: 1, V: 1, A: 7, Z: 0 }
// move an absolute path by dx dy
function sh(d, dx, dy) {
  let out = ''
  for (const [, cmd, args] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number), k = AR[cmd]
    out += cmd
    for (let i = 0; i < n.length; i++) {
      const j = k ? i % k : 0
      let v = n[i]
      if (cmd === 'H') v += dx
      else if (cmd === 'V') v += dy
      else if (cmd === 'A') { if (j === 5) v += dx; else if (j === 6) v += dy }
      else v += j % 2 ? dy : dx
      out += (i ? ' ' : '') + f(v)
    }
  }
  return out
}
const disc = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx - r)} ${f(cy)}Z`
const line = (c, w) => ({ stroke: c, 'stroke-width': f(w), 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })
// one layer of parts: paper keyline (reads on dark) -> hard ink shadow -> colour + ink outline
// part: { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true, halo = true }
function layer(parts) {
  const halo = [], shad = [], main = []
  for (const { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true, keyline = true } of parts) {
    const base = sh(d, S, S), moved = sh(d, S + off, S + off)
    const back = cls === 'wm-k' ? 'wm-shadow' : cls
    const open = fill === 'none'
    if (keyline) halo.push(['path', { d: base, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
    if (shadow) {
      halo.push(['path', { d: moved, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
      shad.push(['path', { d: moved, fill: open ? 'none' : INK, ...(ink ? line(INK, w) : {}), class: back }])
    }
    main.push(['path', { d: base, fill, ...(ink ? line(INK, w) : {}), class: cls }])
  }
  return [...halo, ...shad, ...main]
}
const A = 1.6, OA = 1
const FOOT = 'M2.25 19.75 C2.25 18.25 3.25 17.25 5 17.25 H15 V13.5 C15 11.5 16.25 10.25 18 10.25 C19.75 10.25 21 11.5 21 13.5 V17.25 C21 18.75 20 19.75 18.5 19.75 Z'
const SHELL = disc(9, 11.25, 6.25)
// an Archimedean spiral from the shell centre outwards, baked to a polyline
function spiral() {
  const pts = []
  for (let i = 0; i <= 36; i++) {
    const t = i / 36 * Math.PI * 3.1, r = 0.35 + t * 0.4
    pts.push([9 + r * Math.cos(t + 1.6), 11.25 + r * Math.sin(t + 1.6)])
  }
  return 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')
}
const STALKS = 'M16.75 11 L15.5 6.25 M19.25 11 L20.5 6.25'
export default function render() {
  return [
    ...layer([
      { d: FOOT, fill: C3, w: A, off: OA },
      { d: STALKS, w: 1.3, shadow: false, cls: 'wm-a' },
      { d: SHELL, fill: C1, w: A, off: OA },
      { d: spiral(), w: 1.4, shadow: false, keyline: false },
    ]),
    ['circle', { cx: f(15.5 + S), cy: f(6.25 + S), r: 1.2, fill: INK, class: 'wm-a' }],
    ['circle', { cx: f(20.5 + S), cy: f(6.25 + S), r: 1.2, fill: INK, class: 'wm-a' }],
    ['circle', { cx: f(19.25 + S), cy: f(14 + S), r: 0.8, fill: INK, class: 'wm-k' }],
  ]
}
