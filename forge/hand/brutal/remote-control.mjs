// forge/hand/brutal/remote-control.mjs — an upright yellow TV remote (2.2 ink, round corners, hard shadow) with one big
// pink button and two ink keys, sending two bold signal arcs from its top. Replaces the generated drawing, whose tiny
// buttons crowded the body and whose arcs and top edge vanished on dark. Every piece sits on the paper keyline.
// Roles: body c1, button c2, ink, paper keyline shine.
// Motion: the spec pulses parts.A about 12 13.5 (the big button, wm-a) and draws parts.S (the arcs, wm-s).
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
const BODY = 'M10 10.5 H14 A2.5 2.5 0 0 1 16.5 13 V18.75 A2.5 2.5 0 0 1 14 21.25 H10 A2.5 2.5 0 0 1 7.5 18.75 V13 A2.5 2.5 0 0 1 10 10.5 Z'
const arc = (r, a0 = -125, a1 = -55) => {
  const p = a => [12 + r * Math.cos(a * Math.PI / 180), 10.5 + r * Math.sin(a * Math.PI / 180)]
  const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`
}
export default function render() {
  return [
    ...layer([{ d: arc(4.5), w: 1.5, shadow: false, cls: 'wm-s' }, { d: arc(7.75), w: 1.5, shadow: false, cls: 'wm-s' }]),
    ...layer([{ d: BODY, fill: C1 }]),
    ...layer([{ d: disc(12, 14.25, 1.7), fill: C2, w: 1.5, shadow: false, cls: 'wm-a' }]).filter(n => n[1].stroke !== PAPER),
    ['path', { d: sh(disc(10.25, 18.25, 0.9) + disc(13.75, 18.25, 0.9), S, S), fill: INK, class: 'wm-k' }],
  ]
}
