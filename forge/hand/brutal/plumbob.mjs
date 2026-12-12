// forge/hand/brutal/plumbob.mjs — a tall faceted green crystal (a double pyramid, upper half taller) seen slightly turned:
// lit lime facet on the left, mid greens, a deep green facet low right, split by an ink centre ridge and girdle, a paper
// glint on the lit edge and a small sparkle; the house 2.2 ink outline, hard ink shadow and paper keyline.
// Greens are role variables (c2 lime, c1 mid, c3 deep) so palettes recolour it. Motion: whole gem floats (wm-k), sparkle wm-deco.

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
const put = (s, o, a) => s.c ? ['circle', { cx: f(s.c[0] + o), cy: f(s.c[1] + o), r: s.c[2], ...a }]
  : s.e ? ['ellipse', { cx: f(s.e[0] + o), cy: f(s.e[1] + o), rx: s.e[2], ry: s.e[3], ...a }] : ['path', { d: mv(s.d, o, o), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe, as the generated brutal icons: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight, with an optional colour core of width cw); inner shapes
// (details on a body) get no halo and no shadow, flat ones no shadow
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
      if (s.core) out.push(put(s, S, { fill: 'none', stroke: s.core, 'stroke-width': s.cw, ...LJ, class: a.class }))
    }
  }
  return out
}

const G_LIME = pal('c2', '#B6F24A'), G_MID = pal('c1', '#2FB33A'), G_DEEP = pal('c3', '#0B6B1E')
const T = [12, 2.6], B = [12, 21], L = [6.2, 13.4], R = [17.8, 13.4], M = [10.8, 14.6]
const p = (...q) => 'M' + q.map(v => v.join(' ')).join('L') + 'Z'
export default function render() {
  return build([
    [
      { d: p(T, R, B, L), fill: G_MID },
      { d: p(T, M, L), fill: G_LIME, w: 0, inner: true },
      { d: p(T, R, M), fill: G_MID, w: 0, inner: true },
      { d: p(L, M, B), fill: G_MID, w: 0, inner: true },
      { d: p(M, R, B), fill: G_DEEP, w: 0, inner: true },
      { d: 'M8.2 11.2L11 5.6', line: 1, stroke: PAPER, inner: true },
      { d: 'M12 2.6L10.8 14.6L12 21M6.2 13.4L10.8 14.6L17.8 13.4', line: 1.1, inner: true },
      { d: p(T, R, B, L), line: W, inner: true },
    ],
    [{ d: 'M19 3.2L19.55 4.65L21 5.2L19.55 5.75L19 7.2L18.45 5.75L17 5.2L18.45 4.65Z', fill: G_LIME, w: 1, cls: 'wm-deco', flat: true }],
  ])
}
