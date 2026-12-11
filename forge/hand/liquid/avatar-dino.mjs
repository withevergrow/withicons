// forge/hand/liquid/avatar-dino.mjs: a cute dino head filling the avatar frame like its siblings, a round clear glass head with a rounded snout, a row of pink back spikes, a big deep eye, nostril and smile.
const NAME = 'avatar-dino'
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
// the head is drawn at full size and set 0.86 about (14, 16.5), leaving room for the spikes above and behind
const S = 0.86, OX = 14, OY = 16.5
const T = d => parsePath(d).map(sp => 'M' + sp.pts.map(([x, y]) => P(OX + (x - OX) * S, OY + (y - OY) * S)).join('L') + 'Z').join('')
const TP = (x, y) => [OX + (x - OX) * S, OY + (y - OY) * S]
const HEAD = 'M3.6 13.4 C3.6 8 7.2 4.6 11.8 4.6 C15.2 4.6 17.6 6.4 18.5 8.9 C20.8 9.2 22 10.9 22 13.2 C22 16 20 17.8 17.2 17.8 H16.2 C15.6 20 13.6 21.6 10.6 21.6 C6.4 21.6 3.6 18.2 3.6 13.4 Z'
// five rounded spikes fanned along the crown and back of the head
function spikes() {
  const c = TP(11.8, 13), out = []
  for (const [deg, h, w] of [[170, 3.5, 1.5], [200, 4.2, 1.75], [230, 4.5, 1.8], [260, 4.3, 1.75], [290, 3.4, 1.5]]) {
    const a = deg * Math.PI / 180, r = 6.4, ux = Math.cos(a), uy = Math.sin(a), tx = -uy, ty = ux
    const b1 = [c[0] + ux * r + tx * w, c[1] + uy * r + ty * w], b2 = [c[0] + ux * r - tx * w, c[1] + uy * r - ty * w], tip = [c[0] + ux * (r + h), c[1] + uy * (r + h)]
    out.push(`M${P(...b1)}L${P(...tip)}L${P(...b2)}Z`)
  }
  return out
}
const SMILE = 'M14.6 14.4 C16 15.3 18 15.3 19.8 14.5 C20.3 14.3 20.6 14.8 20.2 15.2 C18.4 16.4 15.9 16.4 14.2 15.2 C13.8 14.9 14.1 14.2 14.6 14.4 Z'
export default function render() {
  const back = layer(spikes(), { plate: 'A' }, 0, 'wm-k', { role: 'c4', ops: [0.75, 1], pool: 0.5 })
  const head = layer([T(HEAD)], {}, 6, 'wm-k', { main: true })
  const face = layer([T(oval(13.4, 10.4, 1.55, 1.75)), T(oval(20.3, 11.6, 0.6, 0.65)), T(SMILE)], { plate: 'A' }, 12, 'wm-k', { role: 'c3', ops: [0.75, 1], shadow: false, pool: 0.35 })
  return compose([back, head, face])
}
