// forge/hand/liquid/plumbob.mjs — a floating crystal in liquid glass: a tall slim double pyramid (the upper point taller),
// turned slightly so a lit lime facet on the left meets a deeper green facet on the right at a centre ridge, with a bright
// girdle where the halves meet, a thin rim light and a twinkle. Vivid green by default (green fallbacks on the style's
// roles: tint highlight, c1 mid, c3 deep), so palettes still recolour it. Motion: crystal wm-k, twinkle wm-deco.
import { parsePath, setD, ribbon, circle } from '../../kernel/geom.mjs'
import { unionSets, normalize, setOf, translateSet, roundStrokeSet } from '../../kernel/bool.mjs'
// the house's hand-drawn glass recipe (as rat, rabbit): soft cast shadow, a tinted glass body with an ink hairline,
// a deep refraction rim, a lensing highlight and edge-light shine marks
const r2 = (n) => Math.round(n * 100) / 100
const V = (role, hex) => `var(--with-liquid-${role}, ${hex})`
const COL = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', accent: '#FF5F8F', shine: '#FFFFFF', shadow: '#0C1A3A', edge: '#B9E6FF', tint: '#EAF6FF' }
function lin(id, x1, y1, x2, y2, stops) {
  return ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, role, op]) => ['stop', op === 1 ? { offset: o, 'stop-color': V(role, COL[role]) } : { offset: o, 'stop-color': V(role, COL[role]), 'stop-opacity': op }])]
}
function liquid(icon, parts) {
  const P = `wg-liquid-${icon}-`
  const defs = ['defs', {}, [
    lin(P + 0, 2, 2, 22, 22, [[0, 'c1', 0.2], [0.6, 'c1', 0.45], [1, 'c1', 0.72]]),
    lin(P + 1, 2, 2, 22, 22, [[0, 'c2', 0.35], [1, 'c2', 0.8]]),
    lin(P + 2, 2, 2, 22, 22, [[0, 'c3', 0.45], [1, 'c3', 1]]),
    lin(P + 3, 2, 2, 22, 22, [[0, 'accent', 0.8], [1, 'accent', 1]]),
    ['radialGradient', { id: P + 4, cx: 8.5, cy: 7.5, r: 10, gradientUnits: 'userSpaceOnUse' },
      [['stop', { offset: 0, 'stop-color': V('shine', COL.shine), 'stop-opacity': 0.75 }], ['stop', { offset: 1, 'stop-color': V('shine', COL.shine), 'stop-opacity': 0 }]]],
    lin(P + 5, 2, 8, 10, 23, [[0, 'shadow', 0.1], [1, 'c4', 0.34]]),
    lin(P + 6, 2, 2, 22, 22, [[0, 'c3', 0.3], [1, 'c3', 0.6]]),
    lin(P + 7, 2, 2, 22, 22, [[0, 'tint', 0.9], [1, 'tint', 0.62]]),
    lin(P + 8, 2, 2, 22, 22, [[0, 'c4', 0.45], [1, 'c4', 0.85]]),
  ]]
  const fills = { k: `url(#${P}0)`, a: `url(#${P}1)`, s: `url(#${P}3)`, d: `url(#${P}6)`, t: `url(#${P}7)`, p: `url(#${P}8)`, dark: V('c3', COL.c3) }
  const out = [defs]
  for (const p of parts) if (!p.noShadow && !p.raw) for (const sh of p.shapes(0.7, 0.9)) out.push([sh[0], { ...sh[1], fill: `url(#${P}5)`, class: 'wm-shadow' }])
  for (const p of parts) {
    if (p.raw) { out.push(...p.raw); continue }
    const cls = p.cls || 'wm-k'
    const fill = fills[p.fill || 'k']
    for (const sh of p.shapes(0, 0)) {
      const a = { ...sh[1] }
      if (p.fill === 'dark') { out.push([sh[0], { ...a, fill, class: cls }]); continue }
      out.push([sh[0], { ...a, fill, stroke: 'currentColor', 'stroke-opacity': 0.35, 'stroke-width': 0.24, class: cls }])
      out.push([sh[0], { ...a, fill: 'none', stroke: p.fill === 's' ? V('accent', COL.accent) : `url(#${P}2)`, 'stroke-width': 0.5, 'stroke-linejoin': 'round', 'stroke-opacity': 0.8, class: cls }])
      if (!p.noShine) out.push([sh[0], { ...a, fill: `url(#${P}4)`, class: cls }])
    }
    for (const h of (p.shine ? p.shine() : [])) out.push([h[0], { ...h[1], fill: V('edge', COL.edge), 'fill-opacity': 0.85, class: 'wm-shine' }])
  }
  const used = new Set(out.slice(1).flatMap(n => [n[1].fill, n[1].stroke]).map(v => (String(v).match(/#([^)]+)\)/) || [])[1]).filter(Boolean))
  defs[2] = defs[2].filter(g => used.has(g[1].id))
  return out.map(fix)
}
function fix(n) {
  const [t, a, c] = n; const b = {}
  for (const k in a) b[k] = typeof a[k] === 'number' ? r2(a[k]) : a[k]
  return c ? [t, b, c.map(fix)] : [t, b]
}
const C = (cx, cy, r) => (dx, dy) => ['circle', { cx: cx + dx, cy: cy + dy, r }]
const E = (cx, cy, rx, ry) => (dx, dy) => ['ellipse', { cx: cx + dx, cy: cy + dy, rx, ry }]
const R = (x, y, w, h, rx) => (dx, dy) => ['rect', { x: x + dx, y: y + dy, width: w, height: h, rx }]
// a region set (polygon rings) as a shape
const S = (set) => (dx, dy) => ['path', { d: setD(translateSet(set, dx, dy), 0.04), 'fill-rule': 'evenodd' }]
// a path d as a region set (even-odd: inner subpaths are holes)
const shape = (d) => setOf(parsePath(d, 0.12).map(s => s.pts))
// a tapered, round-ended ribbon along a centreline: width w0 at the start, w1 at the end
// (w1 may be omitted and w0 given as a function of u in 0..1 for a swelling ribbon)
function taper(d, w0, w1, ease = (u) => u) {
  const pts = parsePath(d, 0.15)[0].pts
  const w = typeof w0 === 'function' ? w0 : (u) => w0 + (w1 - w0) * ease(u)
  if (typeof w0 === 'function') { w0 = w(0); w1 = w(1) }
  const rb = ribbon(pts, (t, i, u) => w(u))
  const e = pts.at(-1), s = pts[0]
  return unionSets([normalize(rb.outer), normalize(circle(s[0], s[1], w0 / 2, 0.15)), normalize(circle(e[0], e[1], w1 / 2, 0.15))])
}
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
// a rotated ellipse as a path (no transform attribute)
function rotE(cx, cy, rx, ry, deg) {
  const a = deg * Math.PI / 180, ux = Math.cos(a) * rx, uy = Math.sin(a) * rx
  return (dx, dy) => ['path', { d: `M${r2(cx - ux + dx)} ${r2(cy - uy + dy)}A${rx} ${ry} ${deg} 1 0 ${r2(cx + ux + dx)} ${r2(cy + uy + dy)}A${rx} ${ry} ${deg} 1 0 ${r2(cx - ux + dx)} ${r2(cy - uy + dy)}Z` }]
}
const line = (d, w, role = 'c3', op = 0.85, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: V(role, COL[role]), 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': op, class: cls }]
const eye = (cx, cy, r, cls = 'wm-k') => [
  ['circle', { cx, cy, r, fill: V('c3', COL.c3), class: cls }],
  ['circle', { cx: r2(cx - r * 0.33), cy: r2(cy - r * 0.36), r: r2(r * 0.36), fill: V('shine', COL.shine), class: cls }],
]

const G = { tint: '#E9FFB8', c1: '#34C24A', c2: '#7BE04A', c3: '#0A6B25', c4: '#9BF06A', shine: '#FFFFFF', shadow: '#053A12', edge: '#D8FF8A' }
const g = (role) => V(role, G[role])
const TOP = [12, 1.5], BOT = [12, 22.5], LFT = [6, 13.6], FRT = [10.9, 14.5], RGT = [18, 13.6]
const poly = (...pts) => 'M' + pts.map(p => `${p[0]} ${p[1]}`).join('L') + 'Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  const P = `wg-liquid-${name}-`
  const st = (role, op, o) => ['stop', op === 1 ? { offset: o, 'stop-color': g(role) } : { offset: o, 'stop-color': g(role), 'stop-opacity': op }]
  const lg = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: P + n, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops.map(s => st(...s))]
  const defs = ['defs', {}, [
    lg(0, 7, 4, 12, 14, [['tint', 1, 0], ['c2', 0.95, 0.55], ['c1', 0.95, 1]]),   // upper-left lit facet
    lg(1, 11, 3, 17, 14, [['c1', 0.95, 0], ['c3', 0.95, 1]]),                    // upper-right facet
    lg(2, 7, 14, 12, 22, [['c1', 0.95, 0], ['c3', 0.95, 1]]),                    // lower-left facet
    lg(3, 12, 14, 16, 21, [['c3', 0.95, 0], ['shadow', 0.95, 1]]),               // lower-right shadow facet
    lg(4, 2, 8, 10, 23, [['shadow', 0.12, 0], ['c1', 0.3, 1]]),                  // cast shadow
  ]]
  const ink = { stroke: 'currentColor', 'stroke-opacity': 0.4, 'stroke-width': 0.24, 'stroke-linejoin': 'round' }
  const OUT = poly(TOP, RGT, BOT, LFT)
  const sh = OUT.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${r2(+x + 0.7)} ${r2(+y + 0.9)}`)
  return [
    defs,
    ['path', { d: sh, fill: `url(#${P}4)`, class: 'wm-shadow' }],
    ['path', { d: poly(TOP, FRT, LFT), fill: `url(#${P}0)`, class: 'wm-k' }],
    ['path', { d: poly(TOP, RGT, FRT), fill: `url(#${P}1)`, class: 'wm-k' }],
    ['path', { d: poly(LFT, FRT, BOT), fill: `url(#${P}2)`, class: 'wm-k' }],
    ['path', { d: poly(FRT, RGT, BOT), fill: `url(#${P}3)`, class: 'wm-k' }],
    ['path', { d: OUT, fill: 'none', ...ink, class: 'wm-k' }],
    // glass optics: a shine sliver down the lit facet, the bright girdle and the centre ridge, a rim light on the upper-left edge
    ['path', { d: 'M11.2 4.4L8 12.6L9.3 12.8Z', fill: g('shine'), 'fill-opacity': 0.55, class: 'wm-shine' }],
    ['path', { d: `M${LFT.join(' ')}L${FRT.join(' ')}L${RGT.join(' ')}`, fill: 'none', stroke: g('edge'), 'stroke-width': 0.55, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-opacity': 0.95, class: 'wm-shine' }],
    ['path', { d: `M${TOP.join(' ')}L${FRT.join(' ')}L${BOT.join(' ')}`, fill: 'none', stroke: g('shine'), 'stroke-width': 0.3, 'stroke-linejoin': 'round', 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: `M11.7 2.3L6.5 13.1`, fill: 'none', stroke: g('shine'), 'stroke-width': 0.4, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: 'M19 3.6L19.45 4.95L20.8 5.4L19.45 5.85L19 7.2L18.55 5.85L17.2 5.4L18.55 4.95Z', fill: g('edge'), stroke: g('c1'), 'stroke-width': 0.2, 'stroke-opacity': 0.6, class: 'wm-deco' }],
  ]
}
