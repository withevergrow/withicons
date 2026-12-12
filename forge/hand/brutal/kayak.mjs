// forge/hand/brutal/kayak.mjs — a kayak in side view: a long orange hull pointed at both ends with an ink cockpit rim on
// the deck, and a double-bladed paddle crossing it diagonally with filled blue blades; replaces the pill-and-feather
// drawing. Motion: hull wm-k, paddle wm-a (the spec rocks parts.A).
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
const HULL = 'M1.5 13C6 11.75 18 11.75 22.5 13C20 16.25 16 17.25 12 17.25C8 17.25 4 16.25 1.5 13Z'
const A = [5.25, 19.75], B = [18.75, 4]
const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = -uy, ny = ux
const pt = (c, u, v) => f(c[0] + ux * u + nx * v) + ' ' + f(c[1] + uy * u + ny * v)
function blade(c, dir) {
  const u = t => t * dir
  return `M${pt(c, u(-4), 0)}C${pt(c, u(-2.5), 1.6)} ${pt(c, u(-0.5), 2.1)} ${pt(c, u(1), 1.9)}C${pt(c, u(2.6), 1.6)} ${pt(c, u(2.6), -1.6)} ${pt(c, u(1), -1.9)}C${pt(c, u(-0.5), -2.1)} ${pt(c, u(-2.5), -1.6)} ${pt(c, u(-4), 0)}Z`
}
const SHAFT = `M${pt(A, 2, 0)}L${pt(B, -2, 0)}`
export default function render() {
  return build([
    [
      { d: HULL, fill: ACC },
      { d: 'M3.5 13.25C9 12.5 15 12.5 20.5 13.25', line: 1.1, inner: true },
      { e: [12, 12.25, 3, 0.9], fill: INK, w: 0.9 },
    ],
    [
      { d: SHAFT, line: 1.6, cls: 'wm-a' },
      { d: blade(A, -1), fill: C3, cls: 'wm-a' },
      { d: blade(B, 1), fill: C3, cls: 'wm-a' },
    ],
  ])
}
