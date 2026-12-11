// forge/hand/brutal/boxing-glove.mjs — a boxing glove, fist up: a big pink mitt with a thumb that bulges out of its left side
// and curls in across the front, on a blue cuff with white laces; replaces the rounded blob that read as a
// helmet. Motion: mitt + cuff wm-k, the thumb wm-a (the spec pulses parts.A).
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
// house recipe, as the other brutal overrides: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight); inner shapes (details on a body) get no halo and no shadow,
// flat ones no shadow; stroke overrides the ink ring colour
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
    }
  }
  return out
}
// rotate points about (cx, cy) by deg, as an absolute path of M/L/C commands; pts: [cmd, x, y, ...]
const P = (pts) => pts.map(p => typeof p === 'string' ? p : f(p[0]) + ' ' + f(p[1])).join(' ').replace(/ ?([MLCZ]) ?/g, '$1')
const rot = (cx, cy, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c] }
const tf = (pts, fn) => pts.map(p => typeof p === 'string' ? p : fn(p))
const MITT = 'M7.25 16C5.5 14.75 4.75 12.5 5 9.5C5.25 5.25 8.25 2.5 12.25 2.5L14.25 2.5C17.5 2.5 19.75 5 19.75 8.5L19.75 12.25C19.75 14.25 18.75 15.5 17.25 16Z'
const THUMB = 'M10 9.25C7.25 8.5 3.75 8.75 3.25 11.5C3 13.25 4.5 14.5 6.5 14.5L10.25 14.5C11.5 14.5 12.25 13.5 12 12.25C11.75 10.75 11.25 9.5 10 9.25Z'
const CUFF = 'M6.75 16.5C6.75 15.75 7.25 15.25 8 15.25L16.75 15.25C17.5 15.25 18 15.75 18 16.5L18 20.25C18 21 17.5 21.5 16.75 21.5L8 21.5C7.25 21.5 6.75 21 6.75 20.25Z'
export default function render() {
  return build([
    [
      { d: CUFF, fill: C3 },
      { d: 'M12.4 17V20.25M11 17.75L13.75 17.75M11 19.5L13.75 19.5', line: 1.1, stroke: PAPER, inner: true },
      { d: MITT, fill: C2 },
      { d: 'M14.5 5.5C16.25 5.75 17.25 7 17.25 8.75', line: 1.1, stroke: PAPER, inner: true },
    ],
    [{ d: THUMB, fill: C2, cls: 'wm-a' }],
  ])
}
