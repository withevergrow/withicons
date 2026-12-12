// forge/hand/liquid/baseball.mjs: a clear glass ball with two slim opposed seams in accent glass, each with short stitch ticks, so the ball body stays open and reads at 24px.
const NAME = 'baseball'
import { parsePath } from '../../kernel/geom.mjs'
import { build } from '../../styles/_liquid-core.mjs'

const HEX = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', accent: '#FF5F8F' }
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const oval = (cx, cy, rx, ry = rx) => `M${P(cx + rx, cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${P(cx - rx, cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${P(cx + rx, cy)}Z`
// a round-ended bar from (x1, y1) to (x2, y2), half-width r
function bar(x1, y1, x2, y2, r) {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l * r, ny = (x2 - x1) / l * r
  return `M${P(x1 + nx, y1 + ny)}L${P(x2 + nx, y2 + ny)}A${r} ${r} 0 0 0 ${P(x2 - nx, y2 - ny)}L${P(x1 - nx, y1 - ny)}A${r} ${r} 0 0 0 ${P(x1 + nx, y1 + ny)}Z`
}
// an anchor off the canvas: it paints nothing and makes every fill of its pass vote for its plate
const OFF = plate => ({ pts: [[-8, -8], [-7, -8]], closed: false, plate })
// one glass pass: filled regions (even-odd) and closed cut-outs, as clear (K) or coloured (A) glass
const glass = (fills, { plate = 'K', cuts = [] } = {}) => ({
  name: NAME, paths: [], lines: plate === 'K' ? [] : [OFF(plate)],
  fills: fills.map(d => ({ subs: parsePath(d) })), cutouts: cuts.map(d => ({ subs: parsePath(d) })),
})
// a pass's nodes with gradient ids moved by off, every node classed cls (the lights of the main pass stay wm-shine),
// the glass recoloured to role (its refraction band to deep), the lens pool dimmed on small pieces
function pass(nodes, off, cls, { role, ops = [0.5, 0.92], deep, shadow = true, pool = 1, main = false } = {}) {
  const re = new RegExp(`wg-liquid-${NAME}-([0-9]+)`, 'g')
  const ren = s => String(s).replace(re, (_, n) => `wg-liquid-${NAME}-${+n + off}`)
  const defs = [], body = []
  for (const n of nodes) {
    if (n[0] === 'defs') {
      for (const g of n[2]) {
        const k = +g[1].id.split('-').pop()
        let stops = g[2]
        if (role && (k === 0 || k === 1)) stops = stops.map((s, i) => ['stop', { ...s[1], 'stop-color': `var(--with-liquid-${role}, ${HEX[role]})`, 'stop-opacity': k === 1 ? ops[Math.min(i, 1)] : s[1]['stop-opacity'] }])
        if (deep && k === 2) stops = stops.map(s => ['stop', { ...s[1], 'stop-color': `var(--with-liquid-${deep}, ${HEX[deep]})` }])
        defs.push([g[0], { ...g[1], id: ren(g[1].id) }, stops])
      }
      continue
    }
    const a = { ...n[1] }
    if (a.class === 'wm-shadow' && !shadow) continue
    if (a.fill) a.fill = ren(a.fill)
    if (a.stroke) a.stroke = ren(a.stroke)
    if (a.stroke === 'currentColor' && a['stroke-opacity'] === 0.3) { a['stroke-opacity'] = 0.45; a['stroke-width'] = 0.26 }
    if (a.class !== 'wm-shadow' && !(main && a.class === 'wm-shine')) a.class = cls
    if (a.fill === `url(#wg-liquid-${NAME}-${4 + off})`) a['fill-opacity'] = pool
    body.push([n[0], a])
  }
  return { defs, body }
}
// shadows first, then the passes back to front; only the gradients still in use
function compose(passes) {
  const sh = n => n[1].class === 'wm-shadow'
  const body = [...passes.flatMap(p => p.body.filter(sh)), ...passes.flatMap(p => p.body.filter(n => !sh(n)))]
  const used = new Set(body.flatMap(n => [n[1].fill, n[1].stroke]).map(v => (String(v).match(/#([^)]+)\)/) || [])[1]).filter(Boolean))
  return [['defs', {}, passes.flatMap(p => p.defs).filter(g => used.has(g[1].id))], ...body]
}
const layer = (fills, opt, off, cls, popt) => pass(build(glass(fills, opt)) || [], off, cls, popt)
const cub = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]) }
function seam(sx) {
  const m = x => 12 + sx * (x - 12)
  const A = [m(6.6), 4.9], B = [m(9.7), 8.4], C = [m(9.7), 15.6], D = [m(6.6), 19.1]
  const pts = Array.from({ length: 25 }, (_, i) => cub(A, B, C, D, i / 24))
  const out = []
  for (let i = 0; i < pts.length - 1; i++) out.push(bar(...pts[i], ...pts[i + 1], 0.62))
  // stitch ticks across the seam
  for (const t of [0.2, 0.37, 0.5, 0.63, 0.8]) {
    const p = cub(A, B, C, D, t), q = cub(A, B, C, D, t + 0.01)
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l
    out.push(bar(p[0] - nx * 1.35, p[1] - ny * 1.35 - 0.35, p[0] + nx * 1.35, p[1] + ny * 1.35 - 0.35, 0.36))
  }
  return out
}
export default function render() {
  const ball = layer([oval(12, 12, 9.2)], {}, 0, 'wm-k', { main: true })
  const seams = layer([...seam(1), ...seam(-1)], { plate: 'A' }, 6, 'wm-k', { role: 'accent', ops: [0.75, 1], deep: 'accent', shadow: false, pool: 0.3 })
  return compose([ball, seams])
}
