// forge/hand/brutal/rat.mjs — a neo-brutal rat in side view facing right: a long yellow body arching to a pointed
// snout, a round ear with a pink lining, an ink eye with a paper catchlight, a pink nose, whiskers, two little paws
// and a long pink tail (an inked tube) curling under the rump; the house ink outline, hard shadow and paper keyline.
// The pen is the house's thinned weight (1.4, like its adaptive inkWeight on busy drawings) so the colour fields read at
// 16px; the generated drawing from the rat skeleton was a thick ink blob. Motion: the whole rat wiggles (wm-k).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = 1.4, S = -0.4, O = 1.05, HALO = 1.3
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

const BODY = 'M7 17C4.75 17 3.75 15.5 3.75 13.5C3.75 10.25 6.5 8.25 10.25 8.25C13.25 8.25 15.5 9.25 17.25 11L21 14.25' +
  'C21.75 14.9 21.4 15.9 20.5 16L17.5 16.4C16.6 16.8 15.75 17 14.75 17Z'
const TAIL = 'M4.75 15.75C2.25 16 1.5 17.75 2.25 19C3 20.25 5.5 20.6 8.5 19.9'
export default function render() {
  return build([
    [{ d: TAIL, line: 2.5, core: C2, cw: 1.1 }],
    [
      { d: BODY, fill: C1 },
      { d: 'M19.1 14.5L22.2 13.6M19.3 15.3L22.4 15.85', line: 0.5, inner: true },
      { c: [16.85, 12.3, 0.95], fill: INK, w: 0, inner: true },
      { c: [16.6, 11.95, 0.3], fill: PAPER, w: 0, inner: true },
      { c: [20.9, 15.05, 0.7], fill: C2, w: 0.5, inner: true },
    ],
    [{ e: [9.5, 17.6, 1.6, 1.05], fill: C1 }, { e: [15, 17.6, 1.6, 1.05], fill: C1 }],
    [{ c: [13.75, 7.85, 2.45], fill: C1 }, { c: [13.8, 7.9, 1.2], fill: C2, w: 0, inner: true }],
  ])
}
