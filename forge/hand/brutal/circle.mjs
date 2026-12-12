// forge/hand/brutal/circle.mjs — a plain yellow disc in a 2.2 ink ring with its hard offset shadow, inset to the 24 grid
// keyline (the circle-dot recipe without the dot). Replaces the generated drawing, whose ring hit the canvas edges and
// whose white centre punched a hole on dark pages. Roles: disc c1, ring + shadow ink, paper keyline shine.
// Motion: the spec breathes the whole icon; disc wm-k, shadow wm-shadow.
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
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
export default function render() {
  return layer([{ d: disc(12, 12, 8.75), fill: 'var(--with-brutal-c1, #FFD23F)' }])
}
