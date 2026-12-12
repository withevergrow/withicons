// forge/hand/brutal/octopus.mjs — an octopus: a round pink head with two ink eyes and a paper glint, four thick smooth
// tentacles (ink tubes with a pink core) that curl outward with rounded tips; the house ink outline, hard shadow and paper
// keyline. Replaces the generated spiky ink hooks. Motion: tentacles parts.A (wm-a, wiggle about 12 14), head wm-k.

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

const ARMS = [
  'M8 12.6C6.4 15.4 3 15 3.2 17.8C3.4 19.4 5.2 19.8 6 18.6',
  'M10.6 13.4C10.2 16.4 8.4 18 8.4 19.8',
  'M13.4 13.4C13.8 16.4 15.6 18 15.6 19.8',
  'M16 12.6C17.6 15.4 21 15 20.8 17.8C20.6 19.4 18.8 19.8 18 18.6',
]
export default function render() {
  return build([
    ARMS.map(d => ({ d, line: 4.2, core: C2, cw: 1.9, cls: 'wm-a' })),
    [
      { d: 'M12 2.8C16 2.8 18.6 5.6 18.6 9.2C18.6 12.2 16.4 14.4 12 14.4C7.6 14.4 5.4 12.2 5.4 9.2C5.4 5.6 8 2.8 12 2.8Z', fill: C2 },
      { e: [9.8, 9.8, 1, 1.25], fill: INK, w: 0, inner: true },
      { e: [14.2, 9.8, 1, 1.25], fill: INK, w: 0, inner: true },
      { d: 'M8.4 5.8C9 5 9.8 4.6 10.6 4.4', line: 1, stroke: PAPER, inner: true },
    ],
  ])
}
