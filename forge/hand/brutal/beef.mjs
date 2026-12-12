// forge/hand/brutal/beef.mjs — a T-bone steak: a pink cut of beef inside a cream fat rim, split by a cream T-shaped bone,
// with the house ink outline, hard shadow and paper keyline. Replaces the generated pink swirl, which read as a brain
// or an ear. Motion: whole steak breathes (wm-k).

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
// house recipe, as the generated brutal icons: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]} with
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
const OUT = 'M2.75 12C2.75 7.25 6.75 4.5 11.5 4.75C14.75 4.9 16.5 6.75 18.5 7.5C21 8.5 21.75 11 21.25 13.75C20.5 17.75 16.25 19.75 11.5 19.75C6.25 19.75 2.75 16.5 2.75 12Z'
const MEAT = 'M5.25 12C5.25 9 7.75 7.25 11.5 7.4C14 7.5 15.4 9.25 17.4 9.9C18.9 10.4 19.2 11.9 18.8 13.5C18.2 15.9 15.4 17.25 11.5 17.25C7.75 17.25 5.25 15.1 5.25 12Z'
const BONE = 'M6 10.25C8.75 10.75 12.25 10.6 15.25 9.4M10.4 10.6C10.5 12.9 10.9 15 11.6 16.9'
export default function render() {
  return build([[
    { d: OUT, fill: PAPER },
    { d: MEAT, fill: C2, w: 0.9, inner: true },
    { d: BONE, line: 3.6, inner: true },
    { d: BONE, line: 1, stroke: PAPER, inner: true },
    { d: 'M13.6 13.6C14.75 13.25 16 13.4 17 14M7 13.4C7.75 14.2 8 15 8.25 15.6', line: 0.9, stroke: PAPER, inner: true },
  ]])
}
