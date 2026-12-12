// forge/hand/dock/shankh.mjs — a white conch lying on its side: a stepped spire with whorl ridges pointing up to the right,
// the full body whorl, and a deep pink opening under a flared lip that sweeps out to the siphonal tail at the left; the
// generated glyph was a pink blob on a pink tile. Drawn on the 24 grid with the house tile, tilted 18 degrees.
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

const NAME = 'shankh'
// upright conch: apex at the top, opening on the left, tail at the bottom
const SHELL = 'M11 6.3C13 6 14.5 6.4 15.2 7C16.4 7.1 17.2 7.6 17.6 8.3C18.6 8.6 19.3 9.1 19.6 9.6C20.4 10 21 10.6 21.3 11.1C21 11.8 20.4 12.3 19.6 12.6' +
  'C19 13.3 18.4 13.7 17.6 13.9C17 14.9 16.2 15.4 15.1 15.7C13.8 16.9 12.4 17.5 10.6 17.6C7.6 17.8 4.6 16.2 2.4 13.6C3.8 9.8 7 6.4 11 6.3Z'
const OPENING = 'M4 13.3C5.6 10.9 8.3 9.1 11.3 8.9C11.2 11.6 9.5 14 6.6 14.6C5.5 14.8 4.6 14.2 4 13.3Z'
const RIDGES = 'M15.2 7C16 9.6 16 12.8 15.1 15.7M17.6 8.3C18.1 10 18.1 12.1 17.6 13.9M19.6 9.6C19.9 10.6 19.9 11.6 19.6 12.6M12.9 9.4C13.6 11.4 13.5 13.6 12.6 15.4'

export default function render(icon) {
  const X = ctx(NAME, 'indian-festivals', icon, 0.84, 11.85, 12, { c2: '#FF8FB4' }, -18)
  const { v, url, M, line } = X
  const sh = v('shadow')
  return [
    ...X.head(5, 19, [X.lin(4, 8, 8, 6, 15, [X.stop(0, 'c2'), X.stop(1, 'accent', 0.9)])]),
    X.drop(SHELL),
    ...X.raised(SHELL, url(3), 'wm-k'),
    // the whorl ridges of the spire and the body
    line(RIDGES, sh, 0.8, 'wm-k', { 'stroke-opacity': 0.7 }),
    // the opening: a deep pink inner shade inside the flared lip
    ['path', { d: M(OPENING), fill: url(4), class: 'wm-a' }],
    ['path', { d: M(OPENING), stroke: sh, 'stroke-opacity': 0.35, 'stroke-width': r2(0.45 * X.S), class: 'wm-a' }],
    line('M6 12.6C7.2 11.4 8.4 10.6 9.8 10.2', v('shine'), 0.6, 'wm-shine', { 'stroke-opacity': 0.7 }),
  ]
}
