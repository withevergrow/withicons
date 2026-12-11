// forge/hand/brutal/bamboo.mjs — one tall upright bamboo cane in three segments with bulging ink nodes and two lens leaves, one
// off each side (drawn over the cane), clear paper all round; 2.2 ink, flat colour, hard shadow, paper keyline.
// Replaces the generated drawing, where canes, leaves and a yellow echo collided into a knot that read as scaffolding.
// Roles: cane c1, leaves c2, ink, paper keyline shine. Motion: the spec sways the whole icon about 12 21.5.
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const W = 1.4, S = -0.45, O = 0.9, HALO = 1.6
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
const CANE = 'var(--with-brutal-c1, #FFD23F)', LEAF = 'var(--with-brutal-c2, #3DDC97)'
const cane = (x0, x1, y0, y1) => `M${x0 + 1} ${y0} H${x1 - 1} A1 1 0 0 1 ${x1} ${y0 + 1} V${y1} H${x0} V${y0 + 1} A1 1 0 0 1 ${x0 + 1} ${y0} Z`
const node = (x0, x1, y) => `M${x0 - 0.5} ${y} H${x1 + 0.5}`
const leaf = (bx, by, tx, ty, b = 1.6) => {
  const mx = (bx + tx) / 2, my = (by + ty) / 2, L = Math.hypot(tx - bx, ty - by)
  const nx = -(ty - by) / L * b * 2, ny = (tx - bx) / L * b * 2
  return `M${bx} ${by} Q${f(mx + nx)} ${f(my + ny)} ${tx} ${ty} Q${f(mx - nx)} ${f(my - ny)} ${bx} ${by} Z`
}
export default function render() {
  return layer([
    { d: cane(9, 14.5, 2.5, 21), fill: CANE },
    { d: node(9, 14.5, 8.5) + node(9, 14.5, 14.75), shadow: false },
    { d: leaf(14.5, 8.5, 21.25, 3.5, 2.7), fill: LEAF },
    { d: leaf(9, 14.75, 2.75, 10.25, 2.7), fill: LEAF },
  ])
}
