// forge/hand/brutal/avatar-monster-fluffy.mjs — a fluffy monster face: a round pink body with an even ring of soft scallops for
// fur, two big white eyes with ink pupils and a wide ink grin with two white teeth; the generated drawing's serrated
// outline was a noisy blob that lost the face at 24px. House recipe with the paper keyline. Motion: whole breathes
// (wm-k), the eyes blink (parts.A, wm-a about 12 9.5).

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
const C = [12, 12.25], R = 7.75, NB = 12, BR = 2.25
function fur() {
  let d = ''
  for (let i = 0; i <= NB; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / NB, p = f(C[0] + R * Math.cos(a)) + ' ' + f(C[1] + R * Math.sin(a))
    d += i ? 'A' + BR + ' ' + BR + ' 0 0 1 ' + p : 'M' + p
  }
  return d + 'Z'
}
const MOUTH = 'M8.25 14H15.75C15.75 16.6 14.1 18.25 12 18.25C9.9 18.25 8.25 16.6 8.25 14Z'
const TEETH = 'M9.6 14.1H11.1L10.35 15.6ZM12.9 14.1H14.4L13.65 15.6Z'
export default function render() {
  return build([[
    { d: fur(), fill: C2 },
    { c: [9.25, 10.25, 2.35], fill: PAPER, w: 1.6, inner: true, cls: 'wm-a' },
    { c: [14.75, 10.25, 2.35], fill: PAPER, w: 1.6, inner: true, cls: 'wm-a' },
    { c: [9.75, 10.75, 1.05], fill: INK, w: 0, inner: true, cls: 'wm-a' },
    { c: [15.25, 10.75, 1.05], fill: INK, w: 0, inner: true, cls: 'wm-a' },
    { d: MOUTH, fill: INK, w: 0, inner: true },
    { d: TEETH, fill: PAPER, w: 0, inner: true },
  ]])
}
