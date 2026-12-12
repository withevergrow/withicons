// forge/hand/brutal/heater.mjs — a space heater: a yellow box with three glowing orange heating fins, a pair of feet, and two
// bold ink heat waves rising above; replaces the generated column radiator whose knobs read as a crown.
// Motion: body wm-k (glow), heat waves are parts.S (wm-s, rise).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), ACC = pal('accent', '#FF8A3D')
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
  return build([
    [
      { d: 'M9 7C7.25 5.5 10.75 3.75 9 2M15 7C13.25 5.5 16.75 3.75 15 2', line: 1.3, flat: true, cls: 'wm-s' },
    ],
    [
      { d: 'M6 19.5V21.75H8.75V19.5ZM15.25 19.5V21.75H18V19.5Z', fill: INK, w: 0.9 },
      { d: 'M6 9H18A2 2 0 0 1 20 11V18A2 2 0 0 1 18 20H6A2 2 0 0 1 4 18V11A2 2 0 0 1 6 9Z', fill: C1 },
      { d: 'M8 11.75V17.25M12 11.75V17.25M16 11.75V17.25', line: 2.05, core: ACC, cw: 1.4, inner: true },
    ],
  ])
}
