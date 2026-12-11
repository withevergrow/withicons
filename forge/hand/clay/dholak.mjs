// forge/hand/clay/dholak.mjs — a dholak in orange clay, side on: a level barrel shell between two cream skin heads that
// stand proud of it as rounded rims at both ends, with a dark rope lacing zig-zagging from head to head and a row of
// pale steel tuning rings drawn in across its middle. The generated dholak was nearly the dhak again with no heads and
// read as a woven barrel; here the two raised heads and the ring-pulled lacing make it the double-headed hand drum
// (the dhak is drawn tilted, three-quarter, with a strap). Shell and heads are the generator's model and light.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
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
const DRUM = { c2: '#FFF0DC', c3: '#E2BE92' }
function recolor(n) {
  if (!Array.isArray(n)) return
  if (typeof n[0] !== 'string') { n.forEach(recolor); return }
  const a = n[1] || {}
  for (const k in a) if (typeof a[k] === 'string') a[k] = a[k].replace(/var\(--with-clay-(c2|c3), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${DRUM[r]})`)
  if (Array.isArray(n[2])) n[2].forEach(recolor)
}

const CY = 12.75, XL = 5, XR = 19
const h = x => 3.7 + 1.0 * (1 - ((x - 12) / 7) ** 2)
const shell = (k = 1) => {
  const top = [], bot = []
  for (let i = 0; i <= 14; i++) { const x = XL + (XR - XL) * i / 14; top.push([x, CY - h(x)]); bot.push([x, CY + h(x)]) }
  return 'M' + [...top, ...bot.reverse()].map(([x, y]) => [12 + (x - 12) * k, CY + (y - CY) * k].map(r2).join(' ')).join('L') + 'Z'
}
const SHELL = shell()
// the heads: rounded rims standing proud of the shell at each end
const rim = (x, hw, hh) => `M${x - hw} ${CY - hh + hw}A${hw} ${hw} 0 0 1 ${x + hw} ${CY - hh + hw}V${CY + hh - hw}A${hw} ${hw} 0 0 1 ${x - hw} ${CY + hh - hw}Z`
const RIMS = [XL - 0.5, XR + 0.5]

export default function render(icon) {
  const name = (icon && icon.name) || 'dholak'
  const sk = skeleton(name, [
    { d: shell(0.45), f: SHELL, plate: 'K' },
    ...RIMS.map(x => ({ d: `M${x} ${CY - 3}V${CY + 3}`, f: rim(x, 1.25, 5.6), plate: 'A' })),
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  const rnd = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  // lacing: rope zig-zags from rim to rim, pulled together by steel rings along the middle
  const zig = [], rings = []
  const n = 6
  for (let i = 0; i <= n; i++) {
    const x = 6.6 + i * (10.8 / n), up = i % 2 === 0
    zig.push(tf(x, CY + (up ? -1 : 1) * (h(x) - 0.55)))
    if (i < n) rings.push(tf(x + 10.8 / n / 2, CY))
  }
  const d = 'M' + zig.map(p => p.join(' ')).join('L')
  nodes.push(['path', { d: d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${r2(+x + 0.06)} ${r2(+y + 0.26)}`), stroke: col('shine'), 'stroke-opacity': 0.35, 'stroke-width': 0.5, ...rnd, class: 'wm-a' }])
  nodes.push(['path', { d, stroke: col('shadow'), 'stroke-opacity': 0.6, 'stroke-width': 0.5, ...rnd, class: 'wm-a' }])
  for (const [x, y] of rings) {
    nodes.push(['path', { d: ellD(x + 0.05, y + 0.2, 0.62, 0.75), fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(x, y, 0.62, 0.75), fill: col('tint'), stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.18, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(x - 0.18, y - 0.25, 0.2, 0.13, -40), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
  }
  recolor(nodes)
  return nodes
}
