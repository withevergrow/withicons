// forge/hand/brutal/cloud-sun.mjs — an orange sun with four ink rays peeking out from behind a yellow three-bump cloud, the cloud's
// hard shadow falling on the sun; ink outline + paper keyline like cloud-moon so it reads on dark pages (the previous
// drawing lost every outline on dark). Motion: sun and rays are parts.A (wm-a, pulse about 10 10), cloud wm-k.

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
// cloud: flat base, left / top / right circles joined at their upper intersections
const CL = [8.5, 16.5, 3.25], CT = [13.5, 12.9, 4.75], CR = [18, 16.25, 3.5], BASE = 19.75
function meet(a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy)
  const l = (a[2] * a[2] - b[2] * b[2] + d * d) / (2 * d), h = Math.sqrt(a[2] * a[2] - l * l)
  const mx = a[0] + dx * l / d, my = a[1] + dy * l / d
  const p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d]
  return p1[1] < p2[1] ? p1 : p2
}
const arc = (c, from, to) => {
  const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]), a1 = Math.atan2(to[1] - c[1], to[0] - c[0])
  let span = a0 - a1; while (span < 0) span += 2 * Math.PI
  return 'A' + c[2] + ' ' + c[2] + ' 0 ' + (span > Math.PI ? 1 : 0) + ' 0 ' + f(to[0]) + ' ' + f(to[1])
}
const rt = meet(CR, CT), tl = meet(CT, CL)
const CLOUD = 'M' + CL[0] + ' ' + BASE + 'H' + CR[0] + arc(CR, [CR[0], BASE], rt) + arc(CT, rt, tl) + arc(CL, tl, [CL[0], BASE]) + 'Z'
const SC = [8.75, 8.5], RAYS = [180, 225, 270, 315].map(a => {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
  return 'M' + f(SC[0] + c * 5.6) + ' ' + f(SC[1] + s * 5.6) + 'L' + f(SC[0] + c * 6.5) + ' ' + f(SC[1] + s * 6.5)
}).join('')
export default function render() {
  return build([
    [{ c: [SC[0], SC[1], 3.5], fill: ACC, cls: 'wm-a' }, { d: RAYS, line: W, echo: C1, cls: 'wm-a' }],
    [{ d: CLOUD, fill: C1 }],
  ])
}
