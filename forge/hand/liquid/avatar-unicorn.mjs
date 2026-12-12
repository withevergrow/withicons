// forge/hand/liquid/avatar-unicorn.mjs: a unicorn head in profile, a clear glass horse head with a small coloured horn set on the forehead (wm-a, twinkles), a pointed ear, a pink mane of three strands, a deep eye and nostril, and a tiny sparkle.
const NAME = 'avatar-unicorn'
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
const HEAD = 'M9.6 6 C11.6 4.9 14.4 5.2 15.9 7.2 C17.5 9.4 17.9 12.6 17.9 15.6 C17.9 18 18.3 19.8 19 21.6 H10 C10.2 19.9 9.8 18.4 8.6 17.4 C7.6 17.6 6.3 17.7 5.1 17.3 C3.5 16.7 2.9 15.2 3.6 13.8 L6.6 8.6 C7.3 7.3 8.3 6.6 9.6 6 Z'
const EAR = 'M12.4 5.8 L13.7 2.4 C13.9 1.9 14.5 1.9 14.7 2.4 L15.8 7 Z'
const HORN = 'M9.4 6.6 L6.6 1.9 C6.4 1.5 6.9 1.2 7.2 1.5 L11.3 5.6 Z'
// the mane falls down the back of the neck in three strands
const MANE = [
  'M14.8 5 C17.4 4.6 19.4 6 19.8 8.4 C20.1 10.2 19.4 11.4 18.6 12.4 C18.4 10.4 17.6 8 16 6.6 C15.6 6.2 15.2 5.6 14.8 5 Z',
  'M18.8 12.2 C20.4 12.8 21.4 14.4 21.2 16.4 C21.1 17.6 20.4 18.6 19.6 19.2 C19.2 17.4 18.4 15.8 18.2 14.2 Z',
  'M19.6 19.3 C20.4 19.9 20.6 20.8 20.4 21.6 H18.6 C18.6 20.8 18.9 20 19.6 19.3 Z',
]
const SPARK = 'M3.6 4.2 C3.8 5.2 4.2 5.6 5.2 5.8 C4.2 6 3.8 6.4 3.6 7.4 C3.4 6.4 3 6 2 5.8 C3 5.6 3.4 5.2 3.6 4.2 Z'
export default function render() {
  const head = layer([HEAD, EAR], {}, 0, 'wm-k', { main: true })
  const mane = layer(MANE, { plate: 'A' }, 6, 'wm-k', { role: 'c4', ops: [0.6, 0.95], pool: 0.5 })
  const horn = layer([HORN], { plate: 'A', cuts: [bar(7.4, 4.4, 9, 3.4, 0.25)] }, 12, 'wm-a', { pool: 0.5 })
  const face = layer([oval(11.9, 10.6, 1.05, 1.25), oval(5.3, 15.1, 0.5, 0.55)], { plate: 'A' }, 18, 'wm-k', { role: 'c3', ops: [0.75, 1], shadow: false, pool: 0.35 })
  const spark = layer([SPARK], { plate: 'A' }, 24, 'wm-deco', { role: 'accent', ops: [0.7, 1], shadow: false, pool: 0.4 })
  return compose([head, mane, horn, face, spark])
}
