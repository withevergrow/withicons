// forge/hand/brutal/bike.mjs — a bicycle: two yellow wheels with ink hubs, a clear ink diamond frame with a pink front triangle,
// handlebar and saddle; everything in the 2.2 ink with the paper keyline so the frame stays on dark pages (the generated
// drawing hard-coded dark ink with no keyline, so only the rims survived on dark). Motion: whole bike floats (wm-k).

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
const R = [6, 16.5], B = [11.5, 16.5], T = [9.75, 10.25], H = [16.25, 10.25], F = [18, 16.5]
const p = q => f(q[0]) + ' ' + f(q[1])
export default function render() {
  return build([[
    { c: [6, 16.5, 4], fill: C1 },
    { c: [18, 16.5, 4], fill: C1 },
    { d: poly([T, H, B]), fill: C2 },
    { d: 'M' + p(B) + 'L' + p(R) + 'L' + p(T) + 'M' + p(H) + 'L' + p(F) + 'M' + p(H) + 'L15.5 7.25L18.5 7.25M' + p(T) + 'L9.25 8.25M7.75 8.25L11 8.25', line: W },
    { c: [6, 16.5, 1.1], fill: INK, w: 0, inner: true },
    { c: [18, 16.5, 1.1], fill: INK, w: 0, inner: true },
  ]])
}
