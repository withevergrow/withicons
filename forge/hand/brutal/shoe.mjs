// forge/hand/brutal/shoe.mjs — a side-view sneaker, toe to the right: a bold yellow upper with a pink heel tab, a white toe
// cap, three ink laces on the slope and a thick white sole band with a tread line; replaces the boot-like outline.
// Motion: shoe wm-k, laces wm-a (the spec pulses parts.A).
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
const UPPER = 'M2.25 16.5L2.25 8C2.25 7 2.75 6.5 3.75 6.5L7.75 6.5C8.5 6.5 8.75 7 8.75 7.5C8.75 8.75 9.75 9.75 11.5 10.25L17.25 12.25C20 13 21.75 14.25 21.75 16.5Z'
const SOLE = 'M2 16.5L21.75 16.5C22.25 16.5 22.25 17 22.25 17.5L22.25 18.25C22.25 19.25 21.5 20 20.5 20L3.5 20C2.5 20 1.75 19.25 1.75 18.25L1.75 17C1.75 16.75 1.75 16.5 2 16.5Z'
const TOE = 'M16.5 12C18.25 12.75 19.25 14.25 19.25 16.5L21.75 16.5C21.75 14.25 20 13 17.25 12.25Z'
const TAB = 'M2.25 6.5L4.75 6.5L4.75 11L2.25 11Z'
export default function render() {
  return build([
    [
      { d: UPPER, fill: C1 },
      { d: SOLE, fill: PAPER },
      { d: TOE, fill: PAPER, inner: true },
      { d: TAB, fill: C2, inner: true },
      { d: 'M9.5 10.25L8.5 12M12 11.25L11 13M14.5 12.1L13.5 13.85', line: 1.3, cls: 'wm-a', inner: true },
      { d: 'M4.75 18.25L8.5 18.25M11 18.25L14.75 18.25', line: 1.1, inner: true },
    ],
  ])
}
