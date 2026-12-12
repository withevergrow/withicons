// forge/hand/clay/dhak.mjs — a dhak in orange clay: a long barrel drum lying tilted up to the right, seen three-quarter
// so its front skin head shows as a big cream oval, a cream rope hoop round the back end, diagonal rope lacing running
// along the shell, and two thin wooden sticks resting against the head. The generated dhak was a squat barrel with a yellow
// zig-zag and a stray tuft, so it read as a basket or a woven pot; the skin head, the long tilted shell and the sticks
// say drum. Shell and heads are the generator's model and light (_clay-core.mjs); lacing and sticks are laid on.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
// cream skin heads and hoops, wooden sticks (palettes still set the roles)
const DRUM = { c2: '#FFF0DC', c3: '#E2BE92', c4: '#8A4A22' }
function recolor(n) {
  if (!Array.isArray(n)) return
  if (typeof n[0] !== 'string') { n.forEach(recolor); return }
  const a = n[1] || {}
  for (const k in a) if (typeof a[k] === 'string') a[k] = a[k].replace(/var\(--with-clay-(c2|c3|c4), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${DRUM[r]})`)
  if (Array.isArray(n[2])) n[2].forEach(recolor)
}

// the drum is laid out level (axis y 12, back end x 3.5, front head x 18.25) and then tilted about the centre
const TILT = -14 * Math.PI / 180, CX = 11.4, CY = 13.4
const rot = ([x, y]) => [CX + (x - 12) * Math.cos(TILT) - (y - 12) * Math.sin(TILT), CY + (x - 12) * Math.sin(TILT) + (y - 12) * Math.cos(TILT)]
const X0 = 2.75, X1 = 17.5, RX = 3.6
const h = x => 5.2 + 1.2 * (1 - ((x - 10.5) / 7.75) ** 2)
const poly = pts => 'M' + pts.map(p => rot(p).map(r2).join(' ')).join('L') + 'Z'
const line = pts => 'M' + pts.map(p => rot(p).map(r2).join(' ')).join('L')
const ell = (cx, cy, rx, ry, a0 = 0, a1 = 2 * Math.PI, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] })
const shellPts = (k = 1) => {
  const top = [], bot = [], sq = ([x, y]) => [10.5 + (x - 10.5) * k, 12 + (y - 12) * k]
  for (let i = 0; i <= 16; i++) { const x = X0 + (X1 - X0) * i / 16; top.push([x, 12 - h(x)]); bot.push([x, 12 + h(x)]) }
  return [...top, ...ell(X1, 12, RX, h(X1), -Math.PI / 2, Math.PI / 2, 14).slice(1, -1), ...bot.reverse(), ...ell(X0, 12, 1.1, h(X0), Math.PI / 2, 1.5 * Math.PI, 10).slice(1, -1)].map(sq)
}
const SHELL = poly(shellPts())
// the shell's centreline ring (well inside it) keeps the fill on the body plate
const HEAD = poly(ell(X1, 12, RX, h(X1)))
const HEAD_CORE = poly(ell(X1, 12, RX - 1.3, h(X1) - 1.3, 0, 2 * Math.PI, 24))
const HOOP = line(ell(4.75, 12, 1.2, h(4.75) - 0.2, -Math.PI / 2, Math.PI / 2, 12))

export default function render(icon) {
  const name = (icon && icon.name) || 'dhak'
  const sk = skeleton(name, [
    { d: poly(shellPts(0.78)), f: SHELL, plate: 'K' },
    { d: HEAD_CORE, f: HEAD, plate: 'A' },
    { d: HOOP, plate: 'A' },
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  const out = (x, y) => tf(...rot([x, y]))
  const P = pts => 'M' + pts.map(p => out(...p).join(' ')).join('L')
  const rnd = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  // lacing: a rope zig-zag between the back hoop and the head, pressed on the shell
  const zig = []
  for (let i = 0; i <= 4; i++) { const x = 6.25 + i * 1.85, up = i % 2 === 0; zig.push([x, 12 + (up ? -1 : 1) * (h(x) - 0.75)]) }
  const d = P(zig)
  nodes.push(['path', { d: d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${r2(+x + 0.08)} ${r2(+y + 0.28)}`), stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.65, ...rnd, class: 'wm-a' }])
  nodes.push(['path', { d, stroke: col('c2'), 'stroke-width': 0.65, ...rnd, class: 'wm-a' }])
  // two thin wooden sticks resting against the skin head, crossing at the upper right
  for (const [p, q] of [[[15.4, 3.4], [22.6, 9.8]], [[19.6, 2.4], [17.8, 10.2]]]) {
    const [a0, a1] = tf(...p), [b0, b1] = tf(...q)
    const S = `M${a0} ${a1}L${b0} ${b1}`
    nodes.push(['path', { d: `M${r2(a0 + 0.08)} ${r2(a1 + 0.3)}L${r2(b0 + 0.08)} ${r2(b1 + 0.3)}`, stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 1.05, ...rnd, class: 'wm-k' }])
    nodes.push(['path', { d: S, stroke: col('c4'), 'stroke-width': 1.05, ...rnd, class: 'wm-k' }])
    nodes.push(['path', { d: `M${r2(a0 - 0.12)} ${r2(a1 - 0.15)}L${r2(b0 - 0.12)} ${r2(b1 - 0.15)}`, stroke: col('shine'), 'stroke-opacity': 0.45, 'stroke-width': 0.28, ...rnd, class: 'wm-shine' }])
  }
  recolor(nodes)
  return nodes
}
