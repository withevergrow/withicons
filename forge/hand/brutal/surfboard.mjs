// forge/hand/brutal/surfboard.mjs — a surfboard on the diagonal, nose up-right: a pointed yellow board with an ink centre
// stringer, a pink and a blue stripe across the nose half and a small ink fin at the squared tail; replaces the leaf.
// Motion: board wm-k, stripes wm-a (the spec pulses parts.A).
const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = 1.4, S = -0.45, O = 0.9, HALO = 1.4
const f = n => +(+n).toFixed(2)
// move an absolute M L C Q A H V Z path by (dx, dy)
function mv(d, dx, dy) {
  let out = ''
  for (const [, c, a] of d.matchAll(/([MLCQAHVZ])([^MLCQAHVZ]*)/g)) {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
    out += c + n.map((v, i) => {
      if (c === 'H') return f(v + dx)
      if (c === 'V') return f(v + dy)
      if (c === 'A') { const j = i % 7; return j === 5 ? f(v + dx) : j === 6 ? f(v + dy) : v }
      return f(v + (i % 2 ? dy : dx))
    }).join(' ')
  }
  return out
}
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const put = (s, o, a) => s.c ? ['circle', { cx: f(s.c[0] + o), cy: f(s.c[1] + o), r: s.c[2], ...a }]
  : s.e ? ['ellipse', { cx: f(s.e[0] + o), cy: f(s.e[1] + o), rx: s.e[2], ry: s.e[3], ...a }] : ['path', { d: mv(s.d, o, o), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe, as the other brutal overrides: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight); inner shapes (details on a body) get no halo and no shadow,
// flat ones no shadow; stroke overrides the ink ring colour
function build(groups) {
  const out = [], all = groups.flat()
  for (const s of all) if (!s.inner) for (const o of s.flat ? [S] : [S + O, S]) {
    out.push(put(s, o, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + HALO), ...LJ, class: under(s) }))
  }
  for (const g of groups) {
    for (const s of g) if (!s.inner && !s.flat) out.push(put(s, S + O, { fill: s.line ? 'none' : INK, stroke: INK, 'stroke-width': weight(s), ...LJ, class: under(s) }))
    for (const s of g) {
      const a = { fill: s.line ? 'none' : s.fill }
      if (weight(s) > 0) Object.assign(a, { stroke: s.stroke || INK, 'stroke-width': weight(s), ...LJ })
      a.class = s.cls || 'wm-k'
      out.push(put(s, S, a))
    }
  }
  return out
}
// rotate points about (cx, cy) by deg, as an absolute path of M/L/C commands; pts: [cmd, x, y, ...]
const P = (pts) => pts.map(p => typeof p === 'string' ? p : f(p[0]) + ' ' + f(p[1])).join(' ').replace(/ ?([MLCZ]) ?/g, '$1')
const rot = (cx, cy, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c] }
const tf = (pts, fn) => pts.map(p => typeof p === 'string' ? p : fn(p))
const R2 = Math.SQRT1_2
const at = (u, v) => [12 + (u + v) * R2, 12 + (v - u) * R2]
const q = (u, v) => { const [x, y] = at(u, v); return f(x) + ' ' + f(y) }
const SIDE = [[[11.5, 0], [9, 2.75], [4, 4], [-0.5, 4]], [[-0.5, 4], [-5, 4], [-9, 3.4], [-10.25, 1.75]]]
const BOARD = (() => {
  const [a, b] = SIDE, m = s => s.map(([u, v]) => [u, -v])
  const c = (s) => `C${q(...s[1])} ${q(...s[2])} ${q(...s[3])}`
  const back = s => [s[3], s[2], s[1], s[0]]
  return `M${q(...a[0])}${c(a)}${c(b)}C${q(-10.85, 0.9)} ${q(-10.85, -0.9)} ${q(-10.25, -1.75)}${c(back(m(b)))}${c(back(m(a)))}Z`
})()
function half(u) {
  const s = SIDE[0], B = (t, i) => (1 - t) ** 3 * s[0][i] + 3 * (1 - t) ** 2 * t * s[1][i] + 3 * (1 - t) * t * t * s[2][i] + t ** 3 * s[3][i]
  let lo = 0, hi = 1
  for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (B(m, 0) > u) lo = m; else hi = m }
  return B(lo, 1)
}
const stripe = (u0, u1) => `M${q(u0, half(u0))}L${q(u1, half(u1))}L${q(u1, -half(u1))}L${q(u0, -half(u0))}Z`
const FIN = `M${q(-9.5, 2.5)}L${q(-6, 3.5)}L${q(-9.75, 6)}Z`
export default function render() {
  return build([
    [{ d: FIN, fill: INK }],
    [
      { d: BOARD, fill: C1 },
      { d: `M${q(-9.25, 0)}L${q(10, 0)}`, line: 1.1, inner: true },
      { d: stripe(-0.75, 1.75), fill: C2, w: 0.8, cls: 'wm-a', inner: true },
      { d: stripe(3.25, 5.5), fill: C3, w: 0.8, cls: 'wm-a', inner: true },
    ],
  ])
}
