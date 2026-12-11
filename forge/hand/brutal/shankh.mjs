// forge/hand/brutal/shankh.mjs — a conch (shankh) lying on its side: a yellow shell tapering to a pointed tip on the left, a round
// whorl end on the right with a bold ink spiral, and a pink open mouth along its belly; replaces the generated dark swirl
// blob. Motion: shell wm-k (rock about 12 12), spiral is parts.A (wm-a, breathe).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), ACC = pal('accent', '#FF8A3D')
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
export default function render() {
  return build([[
    { d: 'M2.5 13.5C5.5 10.5 9.5 5.25 15 5A6.5 6.5 0 0 1 15 18C10.5 18.25 6 16.75 2.5 13.5Z', fill: C1 },
    { d: 'M5.5 14.25C9 16.75 12.75 17.25 16 16.5C14 13.75 9.5 13 5.5 14.25Z', fill: C2, w: 1.4, inner: true },
    { d: 'M16 11.25A1.15 1.15 0 0 1 18.3 11.25A2.3 2.3 0 0 1 13.7 11.25A3.45 3.45 0 0 1 19.25 8.5', line: 1.5, inner: true, cls: 'wm-a' },
  ]])
}
