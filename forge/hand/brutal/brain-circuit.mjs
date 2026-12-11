// forge/hand/brutal/brain-circuit.mjs — a whole pink brain (the brutal brain silhouette: lobed outline, centre parting,
// two folds on the left hemisphere) whose right hemisphere is wired as a circuit: three clean ink traces run out from
// the parting, each ending in a yellow node, with 2u of pink between them. 2.2 ink rim, hard shadow, paper keyline.
// Replaces the generated drawing, where a half brain and its traces fused into a black lump with stray dots.
// Roles: brain c1, nodes c2, ink, paper keyline shine.
// Motion: the spec pulses the whole icon and fills parts.A (the traces and nodes, wm-a).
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
const BRAIN = 'var(--with-brutal-c1, #FF6BA8)', NODE = 'var(--with-brutal-c2, #FFD23F)'
const OUT = 'M12 4.25 C10.75 3 8 3 7.25 5 C4.75 5 3.25 7 3.75 9.25 C2.5 10.5 2.5 13.75 3.75 15 ' +
  'C3.5 17.5 5.25 19.5 7.5 19.25 C8.5 20.75 11 21 12 19.5 C13 21 15.5 20.75 16.5 19.25 ' +
  'C18.75 19.5 20.5 17.5 20.25 15 C21.5 13.75 21.5 10.5 20.25 9.25 C20.75 7 19.25 5 16.75 5 C16 3 13.25 3 12 4.25 Z'
const MID = 'M12 4.75 V19'
const FOLDS = 'M5.5 9.75 C7.25 9.75 8.75 10.75 8.75 12.5 M5.75 15.75 C7.25 15.75 8.5 15.25 9 14'
const TRACES = 'M12 8.25 H14.75 M12 12 H15.75 M12 15.75 H14.75'
const NODES = [[16.5, 8.25], [17.5, 12], [16.5, 15.75]]
export default function render() {
  return [
    ...layer([{ d: OUT, fill: BRAIN }]),
    ['path', { d: sh(MID, S, S), fill: 'none', ...line(INK, 2), class: 'wm-k' }],
    ['path', { d: sh(FOLDS, S, S), fill: 'none', ...line(INK, 1.6), class: 'wm-k' }],
    ['path', { d: sh(TRACES, S, S), fill: 'none', ...line(INK, 1.6), class: 'wm-a' }],
    ['path', { d: sh(NODES.map(([x, y]) => disc(x, y, 1.35)).join(''), S, S), fill: NODE, ...line(INK, 1.3), class: 'wm-a' }],
  ]
}
