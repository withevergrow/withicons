// forge/hand/brutal/dhak.mjs — a dhak standing upright: a bulging yellow barrel drum with a pale drumhead ellipse on top,
// pink hoops at both rims joined by a thin ink zigzag lacing, and two orange-tipped drumsticks crossed above the head;
// the house ink outline, hard shadow and paper keyline. Replaces the generated lumpy black mass with a stick on top.
// Motion: lacing is parts.A (wm-a, pulse about 13.5 16), drum and sticks wm-k.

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
const BODY = 'M5 10C4 13 4 16.5 5 19.5A7 2 0 0 0 19 19.5C20 16.5 20 13 19 10Z'
export default function render() {
  return build([
    [
      { d: 'M4.25 3L14.5 9M19.75 3L9.5 9', line: W },
      { c: [4, 2.9, 1.2], fill: ACC, w: 0.95 },
      { c: [20, 2.9, 1.2], fill: ACC, w: 0.95 },
    ],
    [
      { d: BODY, fill: C1 },
      { d: 'M5.6 12.4C9.5 13.9 14.5 13.9 18.4 12.4M5.6 18.4C9.5 19.9 14.5 19.9 18.4 18.4', line: 0.9, stroke: C2, inner: true },
      { d: 'M7 13.6L8.75 18.9L10.5 13.9L12.25 19.1L14 13.9L15.75 18.9L17.25 13.6', line: 0.9, inner: true, cls: 'wm-a' },
      { e: [12, 10, 7, 2], fill: PAPER },
    ],
  ])
}
