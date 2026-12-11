// forge/hand/brutal/hockey.mjs — an ice-hockey stick and puck: a thick yellow shaft with ink tape bands running down to a
// wide, angled blade that kicks out to the left, and a solid ink puck with a blue top sliding beside it; replaces the thin
// pen-like stroke. Motion: stick wm-k (the spec rocks it about 16 2.5), puck wm-a (nudged away).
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
const SHAFT = 'M15.25 1.75L18 3L10.75 18.25L7.75 17.25Z'
const BLADE = 'M10.75 18.25L10 20.25C9.75 20.75 9.25 21 8.75 21L3.75 21C2.75 21 2.25 20.25 2.5 19.25L2.75 18.5C3 17.75 3.5 17.5 4.25 17.5L7.75 17.25Z'
const PUCK = 'M14.5 17.25C14.5 16.25 16.25 15.5 18.25 15.5C20.25 15.5 22 16.25 22 17.25L22 19C22 20 20.25 20.75 18.25 20.75C16.25 20.75 14.5 20 14.5 19Z'
export default function render() {
  return build([
    [
      { d: PUCK, fill: INK, cls: 'wm-a' },
      { e: [18.25, 17.25, 2.6, 0.85], fill: C3, w: 0, cls: 'wm-a', inner: true },
    ],
    [
      { d: SHAFT, fill: C1 },
      { d: BLADE, fill: C1 },
      { d: 'M14.75 5.25L17.25 6.5M14 6.75L16.5 8', line: 1.2, inner: true },
      { d: 'M4.75 17.6L5.75 20.9M6.75 17.4L7.5 20.9', line: 1.2, inner: true },
    ],
  ])
}
