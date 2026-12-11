// forge/hand/brutal/taco.mjs — a taco tipped to one side: a yellow folded corn shell (half-moon, ink texture dots) with a
// frilly green lettuce ruffle and red-pink tomato chunks peeking out of its open top; replaces the scalloped dome that read
// as a cloche. Motion: shell wm-k, the filling wm-a (the spec wiggles parts.A about 12 9).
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
const R = rot(12, 13.5, -12)
const K = 0.5523 * 9.5
const SHELL = P(tf(['M', [2.5, 11], 'C', [2.5, 11 + K], [12 - K, 20.5], [12, 20.5], 'C', [12 + K, 20.5], [21.5, 11 + K], [21.5, 11], 'Z'], R))
function ruffle() {
  const pts = ['M', [3.25, 12], 'L', [3.25, 10.5]]
  const n = 4, x0 = 3.25, x1 = 20.75, w = (x1 - x0) / n
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w, b = a + w, h = i % 2 ? 5.4 : 5.9
    pts.push('C', [a + w * 0.05, h], [b - w * 0.05, h], [b, 10.5])
  }
  pts.push('L', [20.75, 12], 'Z')
  return P(tf(pts, R))
}
const dot = (x, y, r) => { const [a, b] = R([x, y]); return { c: [f(a), f(b), r] } }
export default function render() {
  return build([
    [
      { d: ruffle(), fill: C4, flat: true, cls: 'wm-a' },
      { ...dot(8.6, 9.2, 1.45), fill: C2, cls: 'wm-a', inner: true },
      { ...dot(15.2, 9.1, 1.45), fill: C2, cls: 'wm-a', inner: true },
      
    ],
    [
      { d: SHELL, fill: C1 },
      { ...dot(7, 14, 0.55), fill: INK, w: 0, inner: true },
      { ...dot(11, 17.5, 0.55), fill: INK, w: 0, inner: true },
      { ...dot(13, 13.75, 0.55), fill: INK, w: 0, inner: true },
      { ...dot(16.75, 16, 0.55), fill: INK, w: 0, inner: true },
    ],
  ])
}
