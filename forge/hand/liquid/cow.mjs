// forge/hand/liquid/cow.mjs — a front-view cow head in clear glass: a rounded head with two small curved violet-glass
// horns, two side ears, a lighter tint muzzle with two deep nostrils, two wide-set eyes and one glass patch.
// Every feature is a separate, well-spaced piece so it reads as a cow, not a cluster, at 24px. Motion: whole head (wm-k).
import { parsePath, setD, ribbon, circle } from '../../kernel/geom.mjs'
import { unionSets, normalize, translateSet, roundStrokeSet } from '../../kernel/bool.mjs'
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
// a path d as a region set
const shape = (d) => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
// a tapered, round-ended ribbon along a centreline: width w0 at the start, w1 at the end
function taper(d, w0, w1, ease = (u) => u) {
  const pts = parsePath(d, 0.15)[0].pts
  const w = (u) => w0 + (w1 - w0) * ease(u)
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

const HEAD = 'M12 5.25C15.9 5.25 17.75 7.5 17.75 10.5C17.75 12.4 17.1 13.6 16.75 14.5H7.25C6.9 13.6 6.25 12.4 6.25 10.5C6.25 7.5 8.1 5.25 12 5.25Z'
const HORN_L = taper('M8.9 6.2C7.4 5.9 6.3 4.9 5.9 3.1', 2, 0.9)
const HORN_R = taper('M15.1 6.2C16.6 5.9 17.7 4.9 18.1 3.1', 2, 0.9)
const PATCH = 'M13.25 5.4C15.6 5.5 17.3 6.7 17.65 9.1C16.4 9.6 15.1 9.2 14.4 8.2C13.8 7.4 13.4 6.5 13.25 5.4Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'cow'
  return liquid(name, [
    { fill: 'a', shapes: (dx, dy) => [S(HORN_L)(dx, dy), S(HORN_R)(dx, dy)], noShine: true },
    { fill: 'k', shapes: (dx, dy) => [rotE(4.25, 9.75, 2.6, 1.35, 20)(dx, dy), rotE(19.75, 9.75, 2.6, 1.35, -20)(dx, dy)], shine: () => [] },
    { fill: 'p', shapes: (dx, dy) => [rotE(4.5, 9.9, 1.4, 0.6, 20)(dx, dy), rotE(19.5, 9.9, 1.4, 0.6, -20)(dx, dy)], noShadow: true, noShine: true },
    { fill: 'k', shapes: (dx, dy) => [S(shape(HEAD))(dx, dy)], shine: () => [E(8.6, 7.9, 1.2, 0.55)(0, 0)] },
    { fill: 'd', shapes: () => [S(shape(PATCH))(0, 0)], noShadow: true, noShine: true },
    { fill: 't', shapes: (dx, dy) => [E(12, 16.4, 5.4, 3.85)(dx, dy)], shine: () => [E(9.4, 14.2, 1.3, 0.45)(0, 0)] },
    { raw: [...eye(9.2, 10.6, 1.05), ...eye(14.8, 10.6, 1.05)] },
    { fill: 'dark', shapes: () => [E(10, 16.6, 0.85, 1.15)(0, 0), E(14, 16.6, 0.85, 1.15)(0, 0)], noShadow: true },
  ])
}
