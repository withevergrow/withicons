// forge/hand/liquid/shrimp.mjs — a shrimp in liquid glass curled into one clean C: five clear-glass shell bands that
// narrow towards the tail, a rounded head with a short pointed rostrum and a deep eye, a violet glass fan tail of three
// blades and two long sweeping antennae. The generated version tangled segments, legs and fan.
// Motion: the whole shrimp floats (wm-k).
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

const CX = 12.5, CY = 12.25
const pol = (a, r) => [CX + r * Math.cos(a * Math.PI / 180), CY + r * Math.sin(a * Math.PI / 180)]
const pt = (p) => `${r2(p[0])} ${r2(p[1])}`
// an annular band between angles a0..a1 (degrees, clockwise), outer radius ro and inner ri
const bandD = (a0, a1, ro0, ro1, ri0, ri1) => `M${pt(pol(a0, ro0))}A${r2((ro0 + ro1) / 2)} ${r2((ro0 + ro1) / 2)} 0 0 1 ${pt(pol(a1, ro1))}L${pt(pol(a1, ri1))}A${r2((ri0 + ri1) / 2)} ${r2((ri0 + ri1) / 2)} 0 0 0 ${pt(pol(a0, ri0))}Z`
const A0 = -122, A1 = 78
const RO = (a) => 9.1 - (a - A0) / (A1 - A0) * 2.4, RI = (a) => 3.5 + (a - A0) / (A1 - A0) * 1.6
const SEGS = [[-122, -85], [-82, -45], [-42, -5], [-2, 37], [40, 78]].map(([a, b]) => shape(bandD(a, b, RO(a), RO(b), RI(a), RI(b))))
// head: a carapace band with a rounded front and a rostrum spike pointing down-left
const HEAD = unionSets([
  shape(`M${pt(pol(-126, 9.2))}A9 9 0 0 0 ${pt(pol(-162, 8.6))}C${pt(pol(-172, 8.4))} ${pt(pol(-176, 5))} ${pt(pol(-170, 3.9))}A3.7 3.7 0 0 1 ${pt(pol(-126, 3.5))}Z`),
  shape(`M${pt(pol(-168, 7.6))}L3.2 12.9L${pt(pol(-175, 5.2))}Z`),
])
// fan tail: three rounded glass blades splaying from the last band
const TAIL = unionSets([shape('M14.2 17.4L11.8 16.9L12.2 19.4L14.4 19.2Z')].concat([[10.5, 16.4, 2.4, 1.05, 28], [10.1, 18.3, 2.3, 0.95, 0], [10.6, 20.2, 2.4, 1.05, -28]].map(([cx, cy, rx, ry, a]) => {
  const t = a * Math.PI / 180, ux = Math.cos(t) * rx, uy = Math.sin(t) * rx
  return shape(`M${r2(cx - ux)} ${r2(cy - uy)}A${rx} ${ry} ${a} 1 0 ${r2(cx + ux)} ${r2(cy + uy)}A${rx} ${ry} ${a} 1 0 ${r2(cx - ux)} ${r2(cy - uy)}Z`)
})))

export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  return liquid(name, [
    { raw: [line('M4.4 9.6C2.2 7.8 1.8 4.6 3.6 2.2M5.6 8.4C4.6 5.6 6.2 3 9 2', 0.6, 'c1', 1)] },
    { fill: 'a', shapes: (dx, dy) => [S(TAIL)(dx, dy)], noShine: true },
    { fill: 'k', shapes: (dx, dy) => SEGS.map(s => S(s)(dx, dy)), shine: () => [E(15, 4.3, 1.6, 0.45)(0, 0)] },
    { fill: 'k', shapes: (dx, dy) => [S(HEAD)(dx, dy)], shine: () => [E(7, 5.6, 1.1, 0.4)(0, 0)] },
    { raw: eye(6.4, 8.5, 0.85) },
  ])
}
