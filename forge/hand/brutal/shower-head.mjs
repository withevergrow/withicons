// forge/hand/brutal/shower-head.mjs — a wall pipe bending down into a wide yellow shower dome with a flat face, over
// five round ink drops in two staggered rows; 2.2 ink, hard shadow, all on the paper keyline so the lower head and drops
// stay visible on dark. Replaces the generated drawing, where the pipe merged into the head and the drops vanished on dark.
// Roles: head c1, pipe + drops ink, paper keyline shine. Motion: the spec drops parts.S (the drops, wm-s).
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
// lighter pen + shorter shadow than the house 2.2 / 1.25 so the colour fills are not swallowed by ink
const W = 1.6, S = -0.5, O = 0.95, HALO = 1.4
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
// part: { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k' }
function layer(parts) {
  const halo = [], shad = [], main = []
  for (const { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true } of parts) {
    const base = sh(d, S, S), moved = sh(d, S + off, S + off)
    const back = cls === 'wm-k' ? 'wm-shadow' : cls
    const open = fill === 'none'
    halo.push(['path', { d: base, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
    if (shadow) {
      halo.push(['path', { d: moved, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
      shad.push(['path', { d: moved, fill: open ? 'none' : INK, ...(ink ? line(INK, w) : {}), class: back }])
    }
    main.push(['path', { d: base, fill, ...(ink ? line(INK, w) : {}), class: cls }])
  }
  return [...halo, ...shad, ...main]
}
const C1 = 'var(--with-brutal-c1, #FFD23F)'
const PIPE = 'M3 3.75 H9.75 C11.15 3.75 12 4.6 12 6 V7.5'
const HEAD = 'M4.5 13 C4.5 9.75 7.75 7.75 12 7.75 C16.25 7.75 19.5 9.75 19.5 13 Z'
const DROPS = disc(7.5, 16.75, 1.2) + disc(12, 16.75, 1.2) + disc(16.5, 16.75, 1.2) + disc(9.75, 20.5, 1.2) + disc(14.25, 20.5, 1.2)
export default function render() {
  return [
    ...layer([{ d: PIPE }]),
    ...layer([{ d: HEAD, fill: C1 }]),
    ...layer([{ d: DROPS, fill: INK, ink: false, shadow: false, cls: 'wm-s' }]),
  ]
}
