// forge/hand/brutal/satellite-dish.mjs — a yellow half-disc dish tipped up to the right on a short ink stand and foot,
// a feed arm to a pink receiver knob, and two bold signal arcs fanning out from the knob; 2.2 ink, hard shadow, all on
// the paper keyline. Replaces the generated drawing, whose dish rim and base vanished on dark and whose arcs crowded
// the dish. Roles: dish c1, knob c2, ink, paper keyline shine. Motion: the spec draws parts.S (the arcs, wm-s) and
// rocks the whole icon about 7.5 21.5.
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
const C1 = 'var(--with-brutal-c1, #FFD23F)', C2 = 'var(--with-brutal-c2, #FF6BA8)'
const DISH = 'M5.4 8.4 A6.5 6.5 0 0 0 14.6 17.6 Z'
const STAND = 'M8 18.5 L8.5 21 M5 21 H12'
const ARM = 'M10 13 L12.25 11'
const KX = 13.25, KY = 10
const arc = r => {
  const p = a => [KX + r * Math.cos(a * Math.PI / 180), KY + r * Math.sin(a * Math.PI / 180)]
  const [x0, y0] = p(-82), [x1, y1] = p(-8)
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`
}
export default function render() {
  return [
    ...layer([{ d: arc(5), w: 1.5, shadow: false, cls: 'wm-s' }, { d: arc(8), w: 1.5, shadow: false, cls: 'wm-s' }]),
    ...layer([{ d: STAND }, { d: ARM }, { d: DISH, fill: C1 }, { d: disc(KX, KY, 1.9), fill: C2, w: 1.5 }]),
  ]
}
