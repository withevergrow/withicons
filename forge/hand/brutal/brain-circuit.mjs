// forge/hand/brutal/brain-circuit.mjs — the left half of a pink brain (three lobes, two ink folds) with its flat midline
// on the right, from which three clean circuit traces run out, two of them bending, each ending in a yellow node;
// 2.2 ink, hard shadow, paper keyline, over 2u between traces. Replaces the generated drawing, where brain and traces
// fused into a black lump with stray dots. Roles: brain c1, nodes c2, ink, paper keyline shine.
// Motion: the spec fills parts.A (the traces and nodes, wm-a) and pulses the whole icon.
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
const BRAIN = 'var(--with-brutal-c1, #FF6BA8)', NODE = 'var(--with-brutal-c2, #FFD23F)'
const HALF = 'M12 4 C10.75 2.75 7.75 2.75 6.75 4.75 C4.5 4.75 3.25 6.75 3.75 8.75 C2.25 10 2.25 13 3.75 14.25 ' +
  'C3.25 16.5 4.75 18.75 7 18.75 C8 20.5 10.75 20.75 12 19.25 Z'
const FOLDS = 'M7 8.25 C8.75 8.25 9.75 9.25 9.75 11 M6.5 14.75 C8.25 14.75 9.25 13.75 9.25 12.5'
const TRACES = 'M12 7.25 H15 L17.25 5 M12 11.75 H18 M12 16.25 H15 L17.25 18.5'
export default function render() {
  return [
    ...layer([{ d: TRACES, w: 2, cls: 'wm-a' }]),
    ...layer([{ d: HALF, fill: BRAIN }]),
    ['path', { d: sh(FOLDS, S, S), fill: 'none', ...line(INK, 1.6), class: 'wm-k' }],
    ...layer([{ d: disc(18.5, 4, 1.75), fill: NODE, w: 1.6, cls: 'wm-a' }, { d: disc(19.75, 11.75, 1.75), fill: NODE, w: 1.6, cls: 'wm-a' }, { d: disc(18.5, 19.5, 1.75), fill: NODE, w: 1.6, cls: 'wm-a' }]),
  ]
}
