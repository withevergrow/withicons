// forge/hand/brutal/fire-extinguisher.mjs — a fire extinguisher: a pink-red tank with a white label band, a blue valve head
// with an ink squeeze lever on top, and a curved hose that drops down the right side to a cone nozzle; replaces the merged
// body + lumpy hose. Motion: tank wm-k, hose + nozzle wm-a (the spec wiggles parts.A about 19.5 8).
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
const TANK = 'M6.5 10.5C6.5 8.25 8.25 6.75 10.5 6.75C12.75 6.75 14.5 8.25 14.5 10.5L14.5 19.75C14.5 20.75 13.75 21.5 12.75 21.5L8.25 21.5C7.25 21.5 6.5 20.75 6.5 19.75Z'
const VALVE = 'M8.75 4.25L12.25 4.25L12.25 6.75L8.75 6.75Z'
const HOSE = 'M12.25 5.25L15.75 5.25C17.75 5.25 19 6.75 19 8.75L19 14.5'
const NOZZLE = 'M18.25 14.25L19.75 14.25L21 18.75L17 18.75Z'
const LEVER = 'M10.5 4.25L10.5 2.75L6.25 2.25'
const LABEL = 'M6.5 12.5L14.5 12.5L14.5 16.5L6.5 16.5Z'
export default function render() {
  return build([
    [
      { d: HOSE, line: 1.6, cls: 'wm-a' },
      { d: NOZZLE, fill: INK, cls: 'wm-a' },
    ],
    [
      { d: LEVER, line: 1.6 },
      { d: VALVE, fill: C3 },
      { d: TANK, fill: C2 },
      { d: LABEL, fill: PAPER, inner: true },
      { d: 'M8.75 14.5L12.25 14.5', line: 1.2, inner: true },
    ],
  ])
}
