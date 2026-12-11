// forge/hand/brutal/firecracker-string.mjs — a string of three chunky firecrackers hanging from a sagging rope, the outer two
// swung outward, each a pink tube with a yellow paper band, and a yellow spark crackling under the middle one; thick ink
// with the paper keyline so the rope and crackers stay on dark pages (the generated drawing lost all but two rectangles
// on dark and was a mess of thin legs at 24px). Motion: the whole string sways from 12 2 (wm-k), the spark flickers (wm-s).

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
const put = (s, o, a) => s.c ? ['circle', { cx: f(s.c[0] + o), cy: f(s.c[1] + o), r: s.c[2], ...a }] : ['path', { d: mv(s.d, o, o), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe, as the generated brutal icons: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r]} with
// fill, or line (an open ink stroke of that weight); inner shapes (details on a body) get no halo and no shadow,
// flat ones no shadow; echo swaps the ink shadow for a colour echo (thin line work, as on sun)
function build(groups) {
  const out = [], all = groups.flat()
  for (const s of all) if (!s.inner) for (const o of s.flat ? [S] : [S + O, S]) {
    out.push(put(s, o, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + HALO), ...LJ, class: under(s) }))
  }
  for (const g of groups) {
    for (const s of g) if (!s.inner && !s.flat) out.push(put(s, S + O, { fill: s.line ? 'none' : s.echo || INK, stroke: s.echo || INK, 'stroke-width': weight(s), ...LJ, class: under(s) }))
    for (const s of g) {
      const a = { fill: s.line ? 'none' : s.fill }
      if (weight(s) > 0) Object.assign(a, { stroke: s.stroke || INK, 'stroke-width': weight(s), ...LJ })
      a.class = s.cls || 'wm-k'
      out.push(put(s, S, a))
    }
  }
  return out
}
const poly = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z'
const ROPE = 'M2.5 3.5Q12 10 21.5 3.5'
// a cracker hung at (cx, top), leaning by a (radians), w wide and h long; band = middle third in c1
function cracker(cx, top, a, w = 4.2, h = 8.5) {
  const u = [Math.sin(-a), Math.cos(a)], n = [Math.cos(a), Math.sin(a)]
  const P = (t, v) => [cx + u[0] * t + n[0] * v, top + u[1] * t + n[1] * v]
  return [
    { d: poly([P(0, -w / 2), P(0, w / 2), P(h, w / 2), P(h, -w / 2)]), fill: C2 },
    { d: poly([P(h * 0.38, -w / 2), P(h * 0.38, w / 2), P(h * 0.62, w / 2), P(h * 0.62, -w / 2)]), fill: C1, w: 0, inner: true },
  ]
}
const star = (cx, cy, r, k) => {
  const pts = []
  for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * k : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]) }
  return poly(pts)
}
export default function render() {
  const L = cracker(5.75, 5.25, 0.17), M = cracker(12, 6.75, 0), Rr = cracker(18.25, 5.25, -0.17)
  return build([
    [{ d: ROPE, line: W, flat: true }],
    [L[0], M[0], Rr[0]], [L[1], M[1], Rr[1]],
    [{ d: star(12, 19.4, 2.7, 0.6), fill: C1, w: 0.95, flat: true, cls: 'wm-s' }],
  ])
}
