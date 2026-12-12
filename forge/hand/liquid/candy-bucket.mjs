// forge/hand/liquid/candy-bucket.mjs: a whole orange-glass jack-o'-lantern pail on a wire handle, a lollipop and a wrapped candy peeking out of its mouth.
const NAME = 'candy-bucket'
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
        if (k === 1 && deep) stops = stops.map(s => ['stop', { ...s[1], 'stop-color': V(deep[0], deep[1]), ...(deep[2] ? { 'stop-opacity': deep[2] } : {}) }])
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

const BODY = 'M12 9.4C17.3 9.4 20.2 11 20.2 15C20.2 19.1 17 21.4 12 21.4C7 21.4 3.8 19.1 3.8 15C3.8 11 6.7 9.4 12 9.4Z'
const DK = V('shadow', '#7A2E0E')
export default function render() {
  const handle = flat([
    ['path', { d: 'M4.6 12.6C4.2 2.2 19.8 2.2 19.4 12.6', stroke: V('c1', '#4A9DFF'), 'stroke-width': 1.1, 'stroke-linecap': 'round' }],
    ['path', { d: 'M6.4 6.6C8.2 4.4 10 4 12 4', stroke: ED, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ])
  const pop = pass(build(glass({ fills: [oval(14.8, 6.2, 2.3)], lines: [['M14.2 8.6L13.6 10.6']], plate: 'A' })), 0, 'wm-k', { deep: ['c2', '#A77BFF', 0.9] })
  const wrap = pass(build(glass({ fills: [oval(9.2, 7.8, 1.9, 1.6), 'M7.6 7.8L5.6 6.4L5.4 9.4Z', 'M10.8 7.8L12.6 6.8L12.6 9.4Z'], plate: 'A' })), 6, 'wm-k', { deep: ['c4', '#FF7EC1', 0.85], shadow: false })
  const pail = pass(build(glass({ fills: [BODY], plate: 'A' })), 12, 'wm-k', { deep: ['accent', '#FF8A3D'], pool: 0.6 })
  const face = flat([
    ['path', { d: 'M8.5 10.6C7.4 12.8 7.4 17.8 8.6 20.4M15.5 10.6C16.6 12.8 16.6 17.8 15.4 20.4', stroke: DK, 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linecap': 'round' }],
    ['ellipse', { cx: 12, cy: 10.5, rx: 5.2, ry: 0.85, fill: DK, 'fill-opacity': 0.5 }],
    ['path', { d: 'M8.4 15.3L9.6 13.1L10.8 15.3Z M13.2 15.3L14.4 13.1L15.6 15.3Z', fill: DK, 'fill-opacity': 0.85 }],
    ['path', { d: 'M8 17C9.6 19.6 14.4 19.6 16 17L14.6 17.6L13.3 17.1L12 17.8L10.7 17.1L9.4 17.6Z', fill: DK, 'fill-opacity': 0.85 }],
  ])
  return compose([handle, pop, wrap, pail, face])
}
