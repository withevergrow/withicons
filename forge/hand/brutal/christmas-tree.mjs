// forge/hand/brutal/christmas-tree.mjs — a christmas tree: one stepped green three-tier silhouette under one hard ink shadow,
// an orange trunk, a yellow star on top and three baubles on the green; a lighter ink weight and shorter shadow than the
// generated recipe so the green stays the main read (the generated drawing was a lumpy black blob with pin-prick dots,
// and the first hand pass, three separately shadowed tiers, still read as black bands). Motion: the tree sways (wm-k), the star twinkles
// (parts.A, wm-a about 12 4.6).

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
// one stepped silhouette (three tiers as a single outline) so the tiers cast one shadow, not ink bands across each other
const TREE = poly([[12, 6.25], [16, 10.5], [14.5, 10.5], [18.25, 14.75], [16.5, 14.75], [20.5, 19.25], [3.5, 19.25], [7.5, 14.75], [5.75, 14.75], [9.5, 10.5], [8, 10.5]])
function star(cx, cy, r, k) {
  const pts = []
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * k : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]) }
  return poly(pts)
}
export default function render() {
  return build([
    [{ d: poly([[10.5, 18], [13.5, 18], [13.5, 21.25], [10.5, 21.25]]), fill: ACC }],
    [{ d: TREE, fill: C4 },
      { c: [12.6, 9.9, 1.25], fill: C2, w: 0.8, inner: true }, { c: [9.6, 13.6, 1.4], fill: C1, w: 0.8, inner: true }, { c: [14.6, 16.9, 1.4], fill: C3, w: 0.8, inner: true }],
    [{ d: star(12, 4.9, 2.9, 0.5), fill: C1, w: 1.15, flat: true, cls: 'wm-a' }],
  ])
}
