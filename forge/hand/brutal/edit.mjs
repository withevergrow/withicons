// forge/hand/brutal/edit.mjs — a pink note pad with a yellow pencil laid across its top-right corner, tip resting inside the pad,
// blue eraser outside; the pencil casts its hard shadow on the pad, and both sit on the paper keyline so the outlines
// survive on dark pages (the previous drawing had no keyline and a cramped pencil). Motion: the pencil is parts.A
// (wm-a, sways about its tip at 9 15), the pad wm-k.

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = 2.2, S = -0.6, O = 1.25, HALO = 1.4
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
const TIP = [9.5, 14.5], U = [Math.SQRT1_2, -Math.SQRT1_2], N = [Math.SQRT1_2, Math.SQRT1_2], HW = 2.1
const P = (t, v) => [TIP[0] + U[0] * t + N[0] * v, TIP[1] + U[1] * t + N[1] * v]
const q = p => f(p[0]) + ' ' + f(p[1])
const BODY = poly([P(0, 0), P(3.2, HW), P(10, HW), P(10, -HW), P(3.2, -HW)])
const CAP = 'M' + q(P(10, HW)) + 'L' + q(P(11.6, HW)) + 'A' + HW + ' ' + HW + ' 0 0 0 ' + q(P(11.6, -HW)) + 'L' + q(P(10, -HW)) + 'Z'
const PAD = 'M5.5 5.5H13.5A2.5 2.5 0 0 1 16 8V17A2.5 2.5 0 0 1 13.5 19.5H5.5A2.5 2.5 0 0 1 3 17V8A2.5 2.5 0 0 1 5.5 5.5Z'
export default function render() {
  return build([
    [{ d: PAD, fill: C2 }],
    [{ d: BODY, fill: C1, cls: 'wm-a' }, { d: CAP, fill: C3, cls: 'wm-a' }],
  ])
}
