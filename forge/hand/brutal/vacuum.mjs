// forge/hand/brutal/vacuum.mjs — a canister vacuum cleaner: a yellow canister body with a pink lid band on two ink wheels,
// a ribbed hose that loops up to a grip, a long straight wand down to a blue floor head; replaces the hat-and-stick drawing.
// Motion: body wm-k, the hose wm-a (the spec wiggles parts.A about 10.5 12).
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
const BODY = 'M2.25 18.5L2.25 15.5C2.25 12.75 4 11 6.75 11L8.5 11C11.25 11 13 12.75 13 15.5L13 18.5Z'
const HOSE = 'M9.5 11.5C9.5 6.5 11 4 14 3.5C15.25 3.25 16 3.75 16.25 4.75'
const WAND = 'M16.25 4.75L19 17.5'
const HEAD = 'M15.5 18.5C15.5 17.75 16 17.25 16.75 17.25L21 17.25C21.5 17.25 22 17.75 22 18.25L22 20.25L15.5 20.25Z'
export default function render() {
  return build([
    [
      { d: HOSE, line: 2.8, cls: 'wm-a' },
      { d: HOSE, line: 0.9, stroke: C3, cls: 'wm-a', inner: true },
      { d: WAND, line: 1.8 },
      { d: HEAD, fill: C3 },
    ],
    [
      { d: BODY, fill: C1 },
      { d: 'M2.25 15L13 15', line: W, inner: true },
      { c: [4.75, 19.25, 1.6], fill: INK },
      { c: [10.5, 19.25, 1.6], fill: INK },
      { c: [4.75, 19.25, 0.5], fill: PAPER, w: 0, inner: true },
      { c: [10.5, 19.25, 0.5], fill: PAPER, w: 0, inner: true },
      { d: 'M4.75 13.1L5.75 13.1', line: 1.2, inner: true },
    ],
  ])
}
