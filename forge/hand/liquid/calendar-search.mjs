// forge/hand/liquid/calendar-search.mjs: a whole clear-glass calendar with rings and a few dates, and a separate coloured magnifier laid over its lower right corner.
const NAME = 'calendar-search'
import { parsePath } from '../../kernel/geom.mjs'
import { build } from '../../styles/_liquid-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const fill = d => ({ subs: parsePath(d) })
const OFF = plate => ({ pts: [[-8, -8], [-7, -8]], closed: false, plate })
const lineOf = (d, plate) => parsePath(d).map(s => ({ pts: s.pts, closed: s.closed, plate }))
function bar(x1, y1, x2, y2, r) {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * r, ny = (x2 - x1) / L * r
  return `M${P(x1 + nx, y1 + ny)}L${P(x2 + nx, y2 + ny)}A${r} ${r} 0 0 0 ${P(x2 - nx, y2 - ny)}L${P(x1 - nx, y1 - ny)}A${r} ${r} 0 0 0 ${P(x1 + nx, y1 + ny)}Z`
}
const oval = (cx, cy, rx, ry = rx) => `M${r2(cx + rx)} ${r2(cy)}A${rx} ${ry} 0 1 1 ${r2(cx - rx)} ${r2(cy)}A${rx} ${ry} 0 1 1 ${r2(cx + rx)} ${r2(cy)}Z`
const rrect = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
// one glass object: fills (closed shapes), lines (stroked glass rods), cuts; plate K clear, A coloured, S accent bead
const glass = ({ fills = [], lines = [], cuts = [], plate }) => ({
  name: NAME, paths: [],
  lines: [...(plate ? [OFF(plate)] : []), ...lines.flatMap(([d, pl]) => lineOf(d, pl || plate || 'K'))],
  fills: fills.map(fill), cutouts: cuts.map(fill),
})
const V = (r, h) => `var(--with-liquid-${r}, ${h})`

// renumber one build's gradients by `off`, retag its nodes, optionally recolour its coloured glass (gradient 1)
function pass(nodes, off, cls, { deep, shadow = true, pool = 1 } = {}) {
  const re = new RegExp(`wg-liquid-${NAME}-([0-9]+)`, 'g')
  const ren = s => String(s).replace(re, (_, n) => `wg-liquid-${NAME}-${+n + off}`)
  const defs = [], body = []
  for (const n of nodes) {
    if (n[0] === 'defs') {
      for (const g of n[2]) {
        const k = +g[1].id.split('-').pop()
        let stops = g[2]
        if (k === 1 && deep) stops = stops.map(s => ['stop', { ...s[1], 'stop-color': V(deep[0], deep[1]) }])
        defs.push([g[0], { ...g[1], id: ren(g[1].id) }, stops])
      }
      continue
    }
    const a = { ...n[1] }
    if (a.class === 'wm-shadow' && !shadow) continue
    if (a.fill) a.fill = ren(a.fill)
    if (a.stroke) a.stroke = ren(a.stroke)
    if (a.class !== 'wm-shadow' && a.class !== 'wm-shine') a.class = cls
    if (off && a.fill === `url(#wg-liquid-${NAME}-${4 + off})`) a['fill-opacity'] = pool
    body.push([n[0], a])
  }
  return { defs, body }
}
const flat = nodes => ({ defs: [], body: nodes })
function compose(passes) {
  const sh = n => n[1].class === 'wm-shadow'
  const body = [...passes.flatMap(p => p.body.filter(sh)), ...passes.flatMap(p => p.body.filter(n => !sh(n)))]
  const used = new Set(body.flatMap(n => [n[1].fill, n[1].stroke]).map(v => (String(v).match(/#([^)]+)\)/) || [])[1]).filter(Boolean))
  return [['defs', {}, passes.flatMap(p => p.defs).filter(g => used.has(g[1].id))], ...body]
}
const C3 = V('c3', '#1C3F9E'), ED = V('edge', '#B9E6FF')

const C2 = V('c2', '#A77BFF')
export default function render() {
  const body = pass(build(glass({ fills: [rrect(2.6, 4.6, 16.8, 15.4, 3)] })), 0, 'wm-k')
  const dots = []
  for (const [x, y] of [[6.6, 12.6], [10.4, 12.6], [14.2, 12.6], [6.6, 16.2], [10.4, 16.2]]) dots.push(['circle', { cx: x, cy: y, r: 0.95, fill: C3, 'fill-opacity': 0.8 }])
  const detail = flat([
    ['path', { d: 'M3.8 9.1H18.2', stroke: C3, 'stroke-opacity': 0.5, 'stroke-width': 1, 'stroke-linecap': 'round' }],
    ['rect', { x: 6.2, y: 2.2, width: 2.3, height: 4.8, rx: 1.15, fill: C2, 'fill-opacity': 0.85, stroke: C3, 'stroke-width': 0.6 }],
    ['rect', { x: 13.5, y: 2.2, width: 2.3, height: 4.8, rx: 1.15, fill: C2, 'fill-opacity': 0.85, stroke: C3, 'stroke-width': 0.6 }],
    ...dots,
  ])
  const lens = pass(build(glass({ fills: [oval(16.3, 16.3, 3.7), bar(18.9, 18.9, 21.2, 21.2, 1.15)], cuts: [oval(16.3, 16.3, 2.2)], plate: 'A' })), 6, 'wm-s', { deep: ['c4', '#FF7EC1'], pool: 0.3 })
  return compose([body, detail, lens])
}
