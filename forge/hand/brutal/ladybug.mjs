// forge/hand/brutal/ladybug.mjs — a ladybug from above: a pink dome body split into two wings by an ink seam, two solid
// ink spots per wing, a black head cap with paper eyes and two short antennae, stubby ink legs; the house ink outline,
// hard shadow and paper keyline. Replaces the generated dark spotted ball. Motion: whole bug wiggles (wm-k).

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

const LEGS = 'M5.6 11.2L3.4 10.2M5 14.6H2.9M5.6 18L3.6 19.2M18.4 11.2L20.6 10.2M19 14.6H21.1M18.4 18L20.4 19.2'
export default function render() {
  return build([
    [{ d: LEGS, line: 2 }, { d: 'M10.6 5L9.2 2.8M13.4 5L14.8 2.8', line: 1.6 }],
    [{ c: [12, 7.3, 3.1], fill: INK }, { c: [10.8, 6.4, 0.6], fill: PAPER, w: 0, inner: true }, { c: [13.2, 6.4, 0.6], fill: PAPER, w: 0, inner: true }],
    [
      { d: 'M12 8.2C16.3 8.2 19 11 19 14.6C19 18.4 16 21 12 21C8 21 5 18.4 5 14.6C5 11 7.7 8.2 12 8.2Z', fill: C2 },
      { d: 'M12 8.6V20.6', line: 1.6, inner: true },
      { c: [9, 12.2, 1.25], fill: INK, w: 0, inner: true },
      { c: [8.7, 17, 1.25], fill: INK, w: 0, inner: true },
      { c: [15, 12.2, 1.25], fill: INK, w: 0, inner: true },
      { c: [15.3, 17, 1.25], fill: INK, w: 0, inner: true },
    ],
  ])
}
