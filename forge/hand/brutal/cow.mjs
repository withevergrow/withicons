// forge/hand/brutal/cow.mjs — a cow's face from the front: a yellow head with small horns, drooping ears either side,
// two ink eyes and one ink patch, and a wide pink snout with two ink nostrils; the house ink outline, hard shadow and
// paper keyline. Replaces the generated busy blue-and-yellow box. Motion: whole head nods (wm-k).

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

export default function render() {
  return build([
    [
      { d: 'M8.2 5.4C7.4 4.2 7.4 2.8 8 1.8C9.2 2.6 9.8 3.8 9.8 5Z', fill: PAPER },
      { d: 'M15.8 5.4C16.6 4.2 16.6 2.8 16 1.8C14.8 2.6 14.2 3.8 14.2 5Z', fill: PAPER },
      { d: 'M7 7.4C5 6.8 2.8 7.4 2.4 8.8C3.2 10.4 5.6 10.8 7.2 10Z', fill: C1 },
      { d: 'M17 7.4C19 6.8 21.2 7.4 21.6 8.8C20.8 10.4 18.4 10.8 16.8 10Z', fill: C1 },
    ],
    [
      { d: 'M7 6.4C7 5.2 8 4.4 9.2 4.4H14.8C16 4.4 17 5.2 17 6.4L17.4 13.6H6.6Z', fill: C1 },
      { d: 'M13.6 4.6H14.8C15.9 4.6 16.8 5.4 16.8 6.5L16.9 8.6C15.6 9 14 8.2 13.8 7Z', fill: INK, w: 0, inner: true },
      { c: [9.8, 9.4, 0.9], fill: INK, w: 0, inner: true },
      { c: [14.2, 9.6, 0.9], fill: INK, w: 0, inner: true },
    ],
    [
      { e: [12, 15.6, 6, 3.9], fill: C2 },
      { e: [9.6, 15.8, 0.8, 1.1], fill: INK, w: 0, inner: true },
      { e: [14.4, 15.8, 0.8, 1.1], fill: INK, w: 0, inner: true },
    ],
  ])
}
