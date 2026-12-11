// forge/hand/brutal/snake.mjs — a coiled S snake rising to the right: a thick yellow body tube with a band of ink diamonds,
// a clear triangular head with an ink eye and a forked pink tongue; the house ink outline, hard shadow and paper keyline.
// Replaces the generated thin empty outline. Motion: whole snake sways (wm-k).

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

const P = [[3.4, 19.6], [10, 21], [17.6, 19.6], [16.6, 15.6], [15.6, 11.6], [6.4, 13.8], [7, 9.2], [7.4, 6.2], [10, 5.6], [12.2, 5.9]]
const D = `M${P[0].join(' ')}C${P.slice(1, 4).map(q => q.join(' ')).join(' ')}C${P.slice(4, 7).map(q => q.join(' ')).join(' ')}C${P.slice(7).map(q => q.join(' ')).join(' ')}`
function at(seg, t) {
  const [a, b, c, d] = P.slice(seg * 3, seg * 3 + 4), u = 1 - t
  const x = u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0]
  const y = u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
  const dx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0])
  const dy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1])
  const l = Math.hypot(dx, dy), tx = dx / l * 0.8, ty = dy / l * 0.8, nx = -ty, ny = tx
  return `M${f(x - tx)} ${f(y - ty)}L${f(x + nx)} ${f(y + ny)}L${f(x + tx)} ${f(y + ty)}L${f(x - nx)} ${f(y - ny)}Z`
}
export default function render() {
  return build([
    [{ d: 'M18.6 6.4H20.4M20.4 6.4L21.6 5.4M20.4 6.4L21.6 7.4', line: 1, stroke: C2, flat: true }],
    [
      { d: D, line: 5.6, core: C1, cw: 3.4 },
      { d: [at(0, 0.3), at(0, 0.62), at(1, 0.15), at(1, 0.5), at(1, 0.85)].join(''), fill: INK, w: 0, inner: true },
    ],
    [
      { d: 'M11.6 3.4C14.6 3.6 17.4 4.8 18.6 6.4C17.4 8 14.6 9.2 11.6 9.4C10.4 8.2 10.4 4.6 11.6 3.4Z', fill: C1 },
      { c: [14, 5.6, 0.8], fill: INK, w: 0, inner: true },
    ],
  ])
}
