// forge/hand/brutal/hospital-bed.mjs — a brutal hospital bed side-on: a blue headboard and frame, a short footboard, a
// yellow mattress with a cream pillow, two round blue wheels, and a pink c2 badge disc above holding a bold ink plus.
// Replaces the generated drawing, a set of thin ink bars with a bare plus that vanished on dark pages.
// House recipe: one ink weight, flat fills, hard ink shadow down-right, paper keyline for dark pages.
// Roles: headboard + wheels c3, mattress c1, pillow shine, badge c2, ink. Motion: the spec pulses parts.S; badge + plus are wm-s.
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
const A = 1.6
// headboard + base frame in one blue L, a short footboard, the yellow mattress between them
const FRAME = 'M2.25 5.25 A1.25 1.25 0 0 1 3.5 4 H4.5 A1.25 1.25 0 0 1 5.75 5.25 V14.5 H21.5 V16.25 A1 1 0 0 1 20.5 17.25 H2.25 Z'
const FOOT = 'M18.75 10.75 A1 1 0 0 1 19.75 9.75 H20.5 A1 1 0 0 1 21.5 10.75 V14.5 H18.75 Z'
const MATTRESS = 'M5.75 10.75 H18.75 V14.5 H5.75 Z'
const PILLOW = 'M6.75 11.5 V10 A1.25 1.25 0 0 1 8 8.75 H10.5 A1.25 1.25 0 0 1 11.75 10 V11.5 Z'
const BX = 15.25, BY = 4.75, BR = 3.6
export default function render() {
  return [
    ...layer([
      { d: disc(5, 19.75, 1.75), fill: C3, w: A }, { d: disc(18.75, 19.75, 1.75), fill: C3, w: A },
      { d: MATTRESS, fill: C1, w: A }, { d: FOOT, fill: C3, w: A }, { d: FRAME, fill: C3, w: A },
      { d: PILLOW, fill: PAPER, w: 1.4, shadow: false, keyline: false },
    ]),
    ...layer([{ d: disc(BX, BY, BR), fill: C2, w: 1.7, off: 0.95, cls: 'wm-s' }]),
    ...layer([{ d: `M${BX} ${BY - 1.5}V${BY + 1.5}M${BX - 1.5} ${BY}H${BX + 1.5}`, w: 1.6, shadow: false, keyline: false, cls: 'wm-s' }]),
  ]
}
