// forge/hand/liquid/jingle-bells.mjs: two distinct clear glass bells tilted apart under a pink bow, each with a lip groove and its own clapper bead (wm-a), so the pair never merges into one lump.
const NAME = 'jingle-bells'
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
// the bell drawn upright about its own centre, then turned by deg and set at (cx, cy)
const BELL = 'M0 -4.9 C2.8 -4.9 3.8 -2.6 3.8 0.1 C3.8 2.1 4.1 2.9 4.9 3.6 C5.4 4 5.1 4.5 4.6 4.5 H-4.6 C-5.1 4.5 -5.4 4 -4.9 3.6 C-4.1 2.9 -3.8 2.1 -3.8 0.1 C-3.8 -2.6 -2.8 -4.9 0 -4.9 Z'
function place(d, cx, cy, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  return parsePath(d).map(sp => 'M' + sp.pts.map(([x, y]) => P(cx + x * c - y * s, cy + x * s + y * c)).join('L') + 'Z').join('')
}
const at = (x, y, cx, cy, deg) => { const a = deg * Math.PI / 180; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)] }
const BELLS = [[7.1, 14.2, 18], [16.9, 14.2, -18]]
function groove(cx, cy, deg) { const p = at(-3.5, 2.2, cx, cy, deg), q = at(3.5, 2.2, cx, cy, deg); return bar(p[0], p[1], q[0], q[1], 0.36) }
export default function render() {
  const bells = layer(BELLS.map(([x, y, a]) => place(BELL, x, y, a)), { cuts: BELLS.map(b => groove(...b)) }, 0, 'wm-k', { main: true })
  const clappers = layer(BELLS.map(([x, y, a]) => { const [u, v] = at(0, 5.9, x, y, a); return oval(u, v, 1.3) }), { plate: 'A' }, 6, 'wm-a', { role: 'c3', ops: [0.55, 0.9], pool: 0.5 })
  const bow = layer([
    'M12 6.6 C10.4 3.2 6.8 2.6 6.8 4.9 C6.8 7 10.2 7.4 12 6.6 Z', 'M12 6.6 C13.6 3.2 17.2 2.6 17.2 4.9 C17.2 7 13.8 7.4 12 6.6 Z', oval(12, 6.5, 1.3),
    bar(11.4, 7.2, 9.4, 9.6, 0.6), bar(12.6, 7.2, 14.6, 9.6, 0.6),
  ], { plate: 'A' }, 12, 'wm-s', { role: 'c4', ops: [0.6, 0.95], pool: 0.5 })
  return compose([clappers, bells, bow])
}
