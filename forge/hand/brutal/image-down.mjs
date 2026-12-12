// forge/hand/brutal/image-down.mjs — the brutal picture (yellow sky, pink hill, ink sun, 2.2 ink frame, hard shadow) with a
// green c4 badge disc stuck on the lower right holding a bold ink down arrow, cleared from the frame by a paper moat
// and carrying its own small shadow. Replaces the generated drawing, whose bare ink arrow merged with the frame and
// vanished on dark pages. Roles: sky c1, hill c2, badge c4, ink, paper keyline shine.
// Motion: the spec drops (parts.S); badge + arrow are wm-s, picture wm-k, shadows wm-shadow.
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
const FRAME = 'M2.25 6 A2.25 2.25 0 0 1 4.5 3.75 H16.5 A2.25 2.25 0 0 1 18.75 6 V14.5 A2.25 2.25 0 0 1 16.5 16.75 H4.5 A2.25 2.25 0 0 1 2.25 14.5 Z'
const HILL = 'M2.25 15.5 L7.25 10.5 C7.75 10 8.5 10 9 10.5 L15.25 16.75 H4.5 Z'
const BX = 17.75, BY = 17, BR = 4.75
const ARROW = 'M17.75 14 V19.5 M15.5 17.5 L17.75 19.75 L20 17.5'
export default function render() {
  return [
    ...layer([{ d: FRAME, fill: C1 }, { d: HILL, fill: C2, w: 1.8, shadow: false, keyline: false }, { d: FRAME, shadow: false, keyline: false }]),
    ['circle', { cx: f(13.25 + S), cy: f(8 + S), r: 1.75, fill: INK, class: 'wm-k' }],
    ...layer([{ d: disc(BX, BY, BR), fill: C4, w: 1.8, off: 0.95, cls: 'wm-s' }]),
    ...layer([{ d: ARROW, w: 1.9, shadow: false, keyline: false, cls: 'wm-s' }]),
  ]
}
