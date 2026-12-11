// forge/hand/brutal/alpana.mjs — a kolam / alpana: one pink four-lobed flower around a yellow centre, with four ink dots between them,
// one clean symmetric flower so it reads as rangoli at 16px (the generated drawing was a tangled swirl whose ink vanished
// on dark). House recipe with the paper keyline. Motion: whole spins (wm-k), the dots twinkle (parts.A, wm-a).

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
// the flower as one silhouette: four round lobes (radius LR, LD out on the axes) joined by soft valleys on the diagonals
const LR = 3.5, LD = 5.5, VR = 4.6, SPAN = 118 * Math.PI / 180
function flower() {
  const q = p => f(p[0]) + ' ' + f(p[1]), at = (c, r, a) => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]
  let d = ''
  for (let k = 0; k < 4; k++) {
    const th = -Math.PI / 2 + k * Math.PI / 2, C = at([12, 12], LD, th)
    const e1 = at(C, LR, th - SPAN), e2 = at(C, LR, th + SPAN), v = at([12, 12], VR, th + Math.PI / 4)
    const n1 = at(C, LR, th + Math.PI / 2 + SPAN)
    d += (k ? 'L' : 'M') + q(e1) + 'A' + LR + ' ' + LR + ' 0 1 1 ' + q(e2) + 'Q' + q(v) + ' '
    const C2 = at([12, 12], LD, th + Math.PI / 2)
    d += q(at(C2, LR, th + Math.PI / 2 - SPAN))
  }
  return d + 'Z'
}
const R = 8.75 / Math.SQRT2
export default function render() {
  return build([
    [{ d: flower(), fill: C2 }, { c: [12, 12, 2.3], fill: C1, w: 0.95, inner: true }],
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ c: [12 + a * R, 12 + b * R], fill: INK, w: 0, flat: true, cls: 'wm-a' })).map(s => ({ ...s, c: [...s.c, 1.25] })),
  ])
}
