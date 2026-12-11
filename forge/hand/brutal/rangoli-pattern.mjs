// forge/hand/brutal/rangoli-pattern.mjs — a round rangoli: a clean blue disc ringed in ink, six large pink almond petals radiating
// from a yellow centre, and six bold ink dots between the petal tips; replaces the generated noisy circle of circles.
// Motion: the whole mandala spins (wm-k), the dots are parts.A (wm-a, twinkle).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), ACC = pal('accent', '#FF8A3D')
// lighter pen + shorter shadow than the house 2.2 / 1.25 so the colour fills are not swallowed by ink
const W = 1.6, S = -0.5, O = 0.95, HALO = 1.4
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
// house recipe (as dhak, circle-dot): a paper keyline under object + shadow (keeps the ink edge on dark pages), then per
// group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight, optionally with a colour core of width cw: the style's fat ink
// tube); inner shapes (details on a body) get no halo and no shadow, flat ones no shadow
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
      if (s.core) out.push(put(s, S, { fill: 'none', stroke: s.core, 'stroke-width': s.cw, ...LJ, class: s.cls || 'wm-k' }))
    }
  }
  return out
}
// an almond petal from r0 to r1 along angle a (degrees), half-width hw, about 12 12
function petal(a, r0, r1, hw) {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), m = (r0 + r1) / 2
  const P = (r, w) => f(12 + r * c - w * s) + ' ' + f(12 + r * s + w * c)
  return `M${P(r0, 0)}Q${P(m, hw * 2)} ${P(r1, 0)}Q${P(m, -hw * 2)} ${P(r0, 0)}Z`
}
const A6 = [0, 1, 2, 3, 4, 5].map(k => k * 60 - 90)
const dot = a => { const t = (a + 30) * Math.PI / 180; return { c: [f(12 + 7.4 * Math.cos(t)), f(12 + 7.4 * Math.sin(t)), 0.85], fill: INK, w: 0, inner: true, cls: 'wm-a' } }
export default function render() {
  return build([[
    { c: [12, 12, 10], fill: C3 },
    ...A6.map(a => ({ d: petal(a, 2.25, 8.75, 1.65), fill: C2, w: 1.4, inner: true })),
    ...A6.map(dot),
    { c: [12, 12, 2.4], fill: C1, w: 1.4, inner: true },
  ]])
}
