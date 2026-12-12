// forge/hand/liquid/bluetooth-off.mjs: a whole clear-glass bluetooth rune with a separate coloured glass rod lying across it in front (no cut-outs).
const NAME = 'bluetooth-off'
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

const RUNE = 'M7 7.6L16.4 16.4L12 20.4V3.6L16.4 7.6L7 16.4'
export default function render() {
  const rune = pass(build(glass({ lines: [[RUNE]] })), 0, 'wm-k')
  const rod = pass(build(glass({ fills: [bar(4.4, 4.4, 19.6, 19.6, 1.2)], plate: 'A' })), 6, 'wm-s', { deep: ['accent', '#FF5F8F'], pool: 0.5 })
  return compose([rune, rod])
}
