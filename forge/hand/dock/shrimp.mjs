// forge/hand/dock/shrimp.mjs — a shrimp curled in one C: a plump segmented body arching over from a round head at the left
// to a slim tail tucked under it, a three-lobed fan tail, one dark eye, a short pointed rostrum and two long antennae.
// The generated glyph was a busy ring of curls and legs. Drawn on the 24 grid with the house tile, shadow, keyline and lip.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { WAYS, colourway } from '../../styles/_dock-tune.mjs'

const r2 = n => +(+n).toFixed(2)
const p2 = (x, y) => `${r2(x)} ${r2(y)}`
// a full circle / ellipse on the 24 grid (two arcs)
const circ = (x, y, r) => `M${p2(x - r, y)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(x + r, y)}A${r2(r)} ${r2(r)} 0 1 1 ${p2(x - r, y)}Z`
const ell = (x, y, rx, ry) => `M${p2(x - rx, y)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(x + rx, y)}A${r2(rx)} ${r2(ry)} 0 1 1 ${p2(x - rx, y)}Z`
// a polygon / polyline through points
const poly = (pts, close = true) => 'M' + pts.map(p => p2(p[0], p[1])).join('L') + (close ? 'Z' : '')

// the house tile and materials, with a uniform map from the 24 drawing grid (scale S about cx0, cy0) onto the tile
function ctx(NAME, icon, S, cx0, cy0, C0) {
  const C = C0 || colourway(icon || { name: NAME })
  const id = n => `wg-dock-${NAME}-${n}`, url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const fx = x => r2(12 + (x - cx0) * S)
  const fy = (y, dy = 0) => r2(D.CY + (y - cy0) * S + dy)
  function M(d, dy = 0) {
    const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
    let out = '', i = 0, c = ''
    const n = () => +t[i++]
    const pt = () => `${fx(n())} ${fy(n(), dy)} `
    while (i < t.length) {
      if (/[A-Za-z]/.test(t[i])) { c = t[i++]; out += c; if (c === 'Z') continue }
      if (c === 'M' || c === 'L') out += pt()
      else if (c === 'H') out += fx(n()) + ' '
      else if (c === 'V') out += fy(n(), dy) + ' '
      else if (c === 'Q') out += pt() + pt()
      else if (c === 'C') out += pt() + pt() + pt()
      else if (c === 'A') out += `${r2(n() * S)} ${r2(n() * S)} ${n()} ${n()} ${n()} ` + pt()
      else i++
    }
    return out.replace(/ ([A-Z])/g, '$1').trim()
  }
  const tile = squircle(D.X0, D.Y0, D.X1, D.Y1, D.R, D.SMOOTH)
  const rim = squircle(D.X0 + 0.16, D.Y0 + 0.16, D.X1 - 0.16, D.Y1 - 0.16, D.R - 0.16, D.SMOOTH)
  // defs 0-3 are the house set (3 = the light glyph material over [gy0, gy1] on the grid); extras follow from 4
  const head = (gy0, gy1, extra = []) => [
    ['defs', {}, [
      lin(0, 12, 3, 12, 33, [stop(0, 'c1'), stop(1, 'shadow')]),
      ['radialGradient', { id: id(1), cx: 12, cy: 1, r: 14, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'shine', 0.42), stop(0.55, 'shine', 0.1), stop(1, 'shine', 0)]],
      lin(2, 12, 2, 12, 22, [stop(0, 'shine', 0.75), stop(0.3, 'shine', 0), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.55)]),
      lin(3, 12, fy(gy0), 12, fy(gy1), [stop(0, 'shine'), stop(1, 'tint')]),
      ...extra,
    ]],
    ['path', { d: squircle(D.X0 + 0.2, D.Y0 + 0.5, D.X1 - 0.2, D.Y1 + 0.5, D.R, D.SMOOTH), fill: v('shadow'), 'fill-opacity': 0.28, class: 'wm-shadow' }],
    ['path', { d: tile, fill: url(0), class: 'wm-deco' }],
    ['path', { d: tile, fill: url(1), class: 'wm-deco' }],
    ['path', { d: rim, stroke: url(2), 'stroke-width': 0.32, class: 'wm-deco' }],
  ]
  const cl = cls => (cls ? { class: cls } : {})
  const sw = w => r2(w * S)
  const round = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  // the soft shadow of the glyph on the tile: filled shapes and strokes
  const shade = d => ['path', { d: M(d, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-shadow' }]
  const shadeS = (d, w) => ['path', { d: M(d, D.DROP), stroke: v('shadow'), 'stroke-opacity': 0.4, 'stroke-width': r2(w * S + 0.7), ...round, class: 'wm-shadow' }]
  // a crisp deep keyline hugging a piece (its lip included), so a light piece never melts into a light tile
  const key = (d, cls) => ['path', { d: M(d) + M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.6, 'stroke-width': 0.8, 'stroke-linejoin': 'round', ...cl(cls) }]
  const keyS = (d, w, cls) => ['path', { d: M(d) + M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.6, 'stroke-width': r2(w * S + 0.8), ...round, ...cl(cls) }]
  // a raised filled piece: its darker bottom lip, then the piece
  const raised = (d, fill, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), fill, ...cl(cls), ...extra }],
    ['path', { d: M(d, D.LIP), fill: v('shadow'), 'fill-opacity': 0.3, ...cl(cls), ...extra }],
    ['path', { d: M(d), fill, ...cl(cls), ...extra }],
  ]
  // a raised stroked piece (limbs, rails, tails)
  const raisedS = (d, w, paint, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
    ['path', { d: M(d, D.LIP), stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
    ['path', { d: M(d), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }],
  ]
  const flat = (d, fill, cls, extra = {}) => ['path', { d: M(d), fill, ...cl(cls), ...extra }]
  const line = (d, w, paint, cls, extra = {}) => ['path', { d: M(d), stroke: paint, 'stroke-width': sw(w), ...round, ...cl(cls), ...extra }]
  return { C, id, url, v, stop, lin, fx, fy, M, head, shade, shadeS, key, keyS, raised, raisedS, flat, line, S }
}


const NAME = 'shrimp'
const O = [12.6, 12.4], RM = 5.4                      // the curl: centre and centre-line radius
const A0 = 196, A1 = 456                              // from the head (left) clockwise over the top to the tail (bottom)
const w = a => 4.6 - 2.9 * ((a - A0) / (A1 - A0)) ** 1.2   // body weight, plump at the head, slim at the tail
const at = (a, r) => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)]
const BODY = (() => {
  const outer = [], inner = []
  for (let a = A0 + 4; a <= A1; a += 10) { outer.push(at(a, RM + w(a) / 2)); inner.push(at(a, RM - w(a) / 2)) }
  const e = at(A1, RM), r = w(A1) / 2
  return poly(outer).replace(/Z$/, '') + `A${r2(r)} ${r2(r)} 0 0 1 ${p2(...inner[inner.length - 1])}` + poly(inner.reverse()).replace(/^M/, 'L')
})()
const HC = at(A0 + 4, RM)
const HEAD = circ(HC[0] - 0.25, HC[1] + 0.1, 2.75)
// the rostrum: a short point off the head, down and to the left
const ROST = poly([[HC[0] - 2.2, HC[1] - 1.1], [HC[0] - 4.5, HC[1] + 1.9], [HC[0] - 1.6, HC[1] + 1.7]])
// segment lines across the body
const SEGS = [242, 278, 314, 350, 386, 420].map(a => {
  const p = at(a, RM + w(a) / 2 - 0.45), q = at(a, RM - w(a) / 2 + 0.45), m = at(a + 4, RM)
  return `M${p2(...p)}Q${p2(...m)} ${p2(...q)}`
}).join('')
// the fan tail: three lobes spreading from the tail tip along the curl
const T = at(A1, RM), TD = A1 + 90                    // tail tip and the direction the curl runs on
const lobe = (deg, len, wd) => {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a)
  const c = [T[0] + ux * len / 2, T[1] + uy * len / 2], hx = ux * len / 2, hy = uy * len / 2
  return `M${p2(c[0] - hx, c[1] - hy)}A${r2(len / 2)} ${r2(wd / 2)} ${r2(deg)} 1 1 ${p2(c[0] + hx, c[1] + hy)}A${r2(len / 2)} ${r2(wd / 2)} ${r2(deg)} 1 1 ${p2(c[0] - hx, c[1] - hy)}Z`
}
const FAN = lobe(TD - 40, 3.7, 1.8) + lobe(TD, 4.1, 1.9) + lobe(TD + 40, 3.7, 1.8)
const ANT = `M${p2(HC[0] - 0.6, HC[1] - 2.4)}C${p2(HC[0] - 1.6, HC[1] - 5.6)} ${p2(HC[0] - 3, HC[1] - 6.6)} ${p2(HC[0] - 4, HC[1] - 6.3)}` +
  `M${p2(HC[0] + 0.5, HC[1] - 2.6)}C${p2(HC[0] + 0.3, HC[1] - 6.4)} ${p2(HC[0] - 0.6, HC[1] - 7.9)} ${p2(HC[0] - 1.2, HC[1] - 8)}`

export default function render(icon) {
  const X = ctx(NAME, icon, 0.8, 11.1, 12.1)
  const { v, url, shade, shadeS, key, keyS, raised, raisedS, flat, line } = X
  return [
    ...X.head(4.5, 20, []),
    shadeS(ANT, 0.8),
    shade(BODY + HEAD + FAN + ROST),
    keyS(ANT, 0.8, 'wm-k'),
    line(ANT, 0.8, url(3), 'wm-k'),
    key(FAN, 'wm-k'),
    ...raised(FAN, url(3), 'wm-k'),
    key(BODY + ROST, 'wm-k'),
    ...raised(BODY + ROST, url(3), 'wm-k'),
    key(HEAD, 'wm-k'),
    ...raised(HEAD, url(3), 'wm-k'),
    line(SEGS, 0.5, v('shadow'), 'wm-k', { 'stroke-opacity': 0.35 }),
    flat(circ(HC[0] + 0.2, HC[1] - 0.45, 0.72), v('ink'), 'wm-k'),
    flat(circ(HC[0] + 0.42, HC[1] - 0.68, 0.24), v('shine'), 'wm-shine'),
  ]
}
