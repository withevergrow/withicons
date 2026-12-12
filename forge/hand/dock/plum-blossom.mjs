// forge/hand/dock/plum-blossom.mjs — a plum branch crossing the tile from the bottom left to the top right with a twig, two
// open five-petal blossoms with gold stamens and a round bud, all kept inside the safe area; the generated glyph was one
// flower with a stray yellow curl. Branch in the deep wood tone (c2), petals in the light glyph material.
import { squircle, D } from '../../styles/_dock-core.mjs'
import { colourway } from '../../styles/_dock-tune.mjs'

const r2 = n => +(+n).toFixed(2)
// a map from the 24 drawing grid onto the tile: uniform scale S (and an optional turn of rot degrees) about (cx0, cy0),
// landing on the tile centre; H and V become L, so turned drawings stay exact
function ctx(NAME, cat, icon, S, cx0, cy0, over, rot = 0) {
  const C = { ...colourway(icon || { name: NAME, category: cat }), ...(over || {}) }
  const id = n => `wg-dock-${NAME}-${n}`, url = n => `url(#${id(n)})`
  const v = role => `var(--with-dock-${role}, ${C[role]})`
  const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': v(role) } : { offset, 'stop-color': v(role), 'stop-opacity': op }]
  const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
  const ca = Math.cos(rot * Math.PI / 180), sa = Math.sin(rot * Math.PI / 180)
  const P = (x, y, dy = 0) => { const a = x - cx0, b = y - cy0; return [r2(12 + (a * ca - b * sa) * S), r2(D.CY + (a * sa + b * ca) * S + dy)] }
  const fy = (y, dy = 0) => P(cx0, y, dy)[1]
  function M(d, dy = 0) {
    const t = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
    let out = '', i = 0, c = '', x = 0, y = 0
    const n = () => +t[i++]
    const pt = () => { x = n(); y = n(); return P(x, y, dy).join(' ') + ' ' }
    while (i < t.length) {
      if (/[A-Za-z]/.test(t[i])) { c = t[i++]; if (c === 'Z') { out += 'Z'; continue } if (c !== 'H' && c !== 'V') out += c }
      if (c === 'M' || c === 'L') out += pt()
      else if (c === 'H') { x = n(); out += 'L' + P(x, y, dy).join(' ') + ' ' }
      else if (c === 'V') { y = n(); out += 'L' + P(x, y, dy).join(' ') + ' ' }
      else if (c === 'Q') out += pt() + pt()
      else if (c === 'C') out += pt() + pt() + pt()
      else if (c === 'A') { const rx = n(), ry = n(), xr = n(), la = n(), sw = n(); out += `${r2(rx * S)} ${r2(ry * S)} ${r2(xr + rot)} ${la} ${sw} ` + pt() }
      else i++
    }
    return out.replace(/ ([A-Z])/g, '$1').trim()
  }
  const circ = (x, y, r, dy = 0) => { const [cx, cy] = P(x, y, dy); return { cx, cy, r: r2(r * S) } }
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
  // the soft drop shadow of a shape on the tile
  const drop = (d, cls = 'wm-shadow') => ['path', { d: M(d, D.DROP), fill: v('shadow'), 'fill-opacity': 0.4, stroke: v('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: cls }]
  // a raised filled shape: darker bottom lip under it, then the shape itself
  const raised = (d, fill, cls, extra = {}) => [
    ['path', { d: M(d, D.LIP), fill, class: cls, ...extra }],
    ['path', { d: M(d, D.LIP), fill: v('shadow'), 'fill-opacity': 0.3, class: cls, ...extra }],
    ['path', { d: M(d), fill, class: cls, ...extra }],
  ]
  // a round-capped stroke on the grid (width w in grid units)
  const line = (d, paint, w, cls, extra = {}) => ['path', { d: M(d, extra.dy || 0), stroke: paint, 'stroke-width': r2(w * S), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'dy')) }]
  return { C, id, url, v, stop, lin, P, fy, M, circ, head, drop, raised, line, S }
}

const NAME = 'plum-blossom'
// a five-petal blossom: round petals on a ring of radius rr about (x, y), turned by a0 degrees
function flower(x, y, R, pr, a0) {
  let d = ''
  for (let k = 0; k < 5; k++) {
    const a = (a0 + k * 72 - 90) * Math.PI / 180
    const cx = x + R * Math.cos(a), cy = y + R * Math.sin(a)
    d += `M${r2(cx - pr)} ${r2(cy)}A${pr} ${pr} 0 1 0 ${r2(cx + pr)} ${r2(cy)}A${pr} ${pr} 0 1 0 ${r2(cx - pr)} ${r2(cy)}Z`
  }
  return d + `M${r2(x - R)} ${y}A${R} ${R} 0 1 0 ${r2(x + R)} ${y}A${R} ${R} 0 1 0 ${r2(x - R)} ${y}Z`
}
const BRANCH = 'M3.6 20.2C6.4 17.4 8.6 15.8 11 14.4C13.6 12.9 15.6 11 17.4 8.2C18.3 6.8 19.2 5.4 20.3 4.2'
const TWIG = 'M11 14.4C11.4 12.4 11 10.6 9.8 8.8M14.6 11.9C16.6 12.4 18.3 13.6 19.4 15.3'
const MAIN = [15, 9, 2.15, 2.05, 8]      // the big blossom near (15, 9) (the motion origin)
const SMALL = [8.4, 15.9, 1.75, 1.7, -12]
const BUD = [19.4, 15.6, 1.45]
const BUD2 = [9.7, 8.4, 1.2]

export default function render(icon) {
  const X = ctx(NAME, 'lunar-new-year', icon, 0.8, 12, 12.2, { c2: '#5A2E22', c3: '#FFD23F' })
  const { v, url, M, circ, line } = X
  const sh = v('shadow')
  const fl = ([x, y, R, pr, a]) => flower(x, y, R, pr, a)
  const stamens = ([x, y, R], cls) => [
    ['circle', { ...circ(x, y, R * 0.78), fill: v('c1'), 'fill-opacity': 0.55, class: cls }],
    ['circle', { ...circ(x, y, R * 0.42), fill: v('c3'), class: cls }],
  ]
  return [
    ...X.head(3.6, 20.4),
    X.drop(fl(MAIN) + fl(SMALL)),
    line(BRANCH + TWIG, sh, 2, 'wm-shadow', { dy: D.DROP, 'stroke-opacity': 0.4 }),
    // the branch and its twigs
    line(BRANCH, v('c2'), 1.75, 'wm-k'),
    line(TWIG, v('c2'), 1.15, 'wm-k'),
    // the buds
    ...[BUD, BUD2].flatMap(([x, y, r]) => [
      ['circle', { ...circ(x, y, r, D.LIP), fill: sh, 'fill-opacity': 0.6, class: 'wm-k' }],
      ['circle', { ...circ(x, y, r), fill: url(3), class: 'wm-k' }],
      ['circle', { ...circ(x, y + r * 0.55, r * 0.55), fill: v('c1'), 'fill-opacity': 0.5, class: 'wm-k' }],
    ]),
    // the small blossom, then the big one (the sparkling part)
    ...X.raised(fl(SMALL), url(3), 'wm-k'),
    ...stamens(SMALL, 'wm-k'),
    ...X.raised(fl(MAIN), url(3), 'wm-s'),
    ...stamens(MAIN, 'wm-s'),
  ]
}
