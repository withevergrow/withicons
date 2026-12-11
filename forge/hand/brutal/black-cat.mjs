// forge/hand/brutal/black-cat.mjs — a sitting black cat seen from the front: two sharp ears, a round head on a pear body,
// a thick curled tail on the left and two glowing yellow eyes with slit pupils; ink body with an orange hard shadow
// (the ink shadow would swallow the silhouette) and the paper keyline. Replaces the generated shaggy blob.
// Motion: tail is parts.A (wm-a, sway about 6 13.5), body wm-k.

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
const CAT = 'M9.5 3L11.6 5.4C12.6 5.1 13.4 5.1 14.4 5.4L16.5 3L17 7.8C17.2 9.8 16.5 11.4 15.3 12.3C17.6 13.7 18.8 16.6 18.8 20.5H7.2C7.2 16.6 8.4 13.7 10.7 12.3C9.5 11.4 8.8 9.8 9 7.8Z'
export default function render() {
  return build([
    [{ d: 'M8.5 19.75C4.75 20 3.25 17.5 3.75 14.5C4.1 12.6 5.25 11.6 6.25 11.9', line: 1.55, echo: ACC, cls: 'wm-a' }],
    [
      { d: CAT, fill: INK, echo: ACC },
      { e: [11.5, 8.6, 1.15, 1.25], fill: C1, w: 0, inner: true },
      { e: [14.5, 8.6, 1.15, 1.25], fill: C1, w: 0, inner: true },
      { d: 'M11.5 7.8V9.4M14.5 7.8V9.4', line: 0.7, inner: true },
      { d: 'M12.5 10.75H13.5L13 11.35Z', fill: C2, w: 0, inner: true },
    ],
  ])
}
