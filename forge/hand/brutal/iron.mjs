// forge/hand/brutal/iron.mjs — a clothes iron in side view, nose to the left: a yellow pointed body on a separate blue
// soleplate, a pink handle arch on top with a clear gap, a dial dot, a cord out of the back and steam puffs rising
// at the nose; replaces the wedge that read as a boat or a shoe. Motion: iron wm-k, steam wm-a (the spec lets parts.A rise).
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
const SOLE = 'M2.25 18.75C2.25 17.75 2.75 17 3.75 17L20.25 17C21 17 21.5 17.5 21.5 18.25L21.5 18.75C21.5 19.5 21 20 20.25 20L3.5 20C2.75 20 2.25 19.5 2.25 18.75Z'
const BODY = 'M3 17C3.75 13 6.75 10.5 11 10.5L19.75 10.5C20.75 10.5 21.5 11.25 21.5 12.25L21.5 17Z'
const HANDLE = 'M9.75 10.75L9.75 8.5C9.75 7 11 5.75 12.5 5.75L19.75 5.75C20.75 5.75 21.5 6.5 21.5 7.5L21.5 10.75L18.75 10.75L18.75 9C18.75 8.75 18.5 8.5 18.25 8.5L13 8.5C12.75 8.5 12.5 8.75 12.5 9L12.5 10.75Z'
const STEAM = 'M4 9.5C2.75 8.5 5 7.25 3.75 5.75M7 8.75C5.75 7.75 8 6.5 6.75 5'
export default function render() {
  return build([
    [
      { d: STEAM, line: 1.3, cls: 'wm-a', flat: true },
      { d: HANDLE, fill: C2 },
      { d: SOLE, fill: C3 },
      { d: BODY, fill: C1 },
      { c: [15.5, 13.75, 1.3], fill: C2, w: 1.2, inner: true },
    ],
  ])
}
