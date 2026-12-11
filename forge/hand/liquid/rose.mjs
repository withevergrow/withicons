// forge/hand/liquid/rose.mjs: a rose in pink glass, a wide cupped front petal wrapped round a bud with a spiral of petals, on a straight stem with one leaf (wm-a, sways), so it reads as a rose, never a lollipop.
const NAME = 'rose'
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
const BUD = 'M6.6 7.6 C6.6 4.4 9 2.2 12 2.2 C15 2.2 17.4 4.4 17.4 7.6 C17.4 9 15 10 12 10 C9 10 6.6 9 6.6 7.6 Z'
const CUP = 'M4.2 6.8 C6.2 9 9 9.9 12 9.9 C15 9.9 17.8 9 19.8 6.8 C20.2 12.2 16.8 15.6 12 15.6 C7.2 15.6 3.8 12.2 4.2 6.8 Z'
// the spiral of petals inside the bud, grooved through the glass
function spiral() {
  const pts = []
  for (let i = 0; i <= 26; i++) { const t = i / 26 * Math.PI * 2.15, r = 0.5 + t * 0.47; pts.push([12 + Math.cos(t + 2.4) * r, 6.2 + Math.sin(t + 2.4) * r * 0.78]) }
  return pts.slice(1).map((p, i) => bar(...pts[i], ...p, 0.34))
}
// the seams between the cup's petals
const SEAMS = ['M8.9 10.4 C9 12.2 9.8 13.8 11 14.8 C8.8 14.3 8 12.6 8.1 10.1 Z', 'M15.1 10.4 C15 12.2 14.2 13.8 13 14.8 C15.2 14.3 16 12.6 15.9 10.1 Z']
export default function render() {
  const stem = layer([bar(12, 15, 12, 21.7, 0.9), 'M12.5 19.4 C12.7 16.8 15 15.4 18.4 15.6 C18 18.2 15.6 19.7 12.5 19.4 Z'], { plate: 'A' }, 0, 'wm-a', { pool: 0.5 })
  const bud = layer([BUD], { plate: 'A', cuts: spiral() }, 6, 'wm-k', { role: 'c4', ops: [0.45, 0.85] })
  const cup = layer([CUP], { plate: 'A', cuts: SEAMS }, 12, 'wm-k', { role: 'c4', ops: [0.55, 0.95], main: true })
  return compose([stem, bud, cup])
}
