// forge/hand/glass/plumbob.mjs — a floating faceted glass crystal: a tall slim double pyramid (the upper point taller)
// seen slightly turned, a lit lime facet and a deep green facet either side of the centre ridge above, a bright girdle
// where the halves meet, a fine light edge on the lit side and a twinkle, laid over glass's soft offset colour body.
// Green by default through glass's role variables (c2 lime, back mid green, c4 light green, c3 deep green) so palettes
// recolour it. Motion: crystal wm-k (it floats and turns), twinkle wm-deco, edge lights wm-shine.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify } from '../../kernel/geom.mjs'
import { unionSets, differenceSets, intersectSets, erode, dilate, translateSet, setOf, roundStrokeSet } from '../../kernel/bool.mjs'

// ---- glass kit: skeleton coordinates -> glass's frame (scaled 0.94 about the centre, the pane 0.5u up-left) ----
const SC = 0.94
const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * SC - 0.5)
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.025, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * SC - 0.5, 12 + (y - 12) * SC - 0.5])))
const A = d => place(unionSets(parsePath(d, 0.15).map(s => setOf([s.pts]))))
const R = (d, w = 2.6) => place(unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w, s.closed))))
const O = (x, y, rx, ry = rx) => `M${f2(x - rx)} ${f2(y)}A${f2(rx)} ${f2(ry)} 0 1 0 ${f2(x + rx)} ${f2(y)}A${f2(rx)} ${f2(ry)} 0 1 0 ${f2(x - rx)} ${f2(y)}Z`
const U = (...s) => tidy(unionSets(s.filter(x => x && x.length)))
const cut = (a, b, g = 0.5) => tidy(differenceSets(a, dilate(b, g * SC)))
const box = s => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const r of s) for (const [x, y] of r) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y) } return [a, b, c, d] }
const rimOf = (F, dx = 0.25, dy = 0.38) => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, dx, dy)) }
const LD = d => parsePath(d, 0.15).map(s => 'M' + simplify(s.pts.map(([x, y]) => [X(x), X(y)]), 0.02, false).map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + (s.closed ? 'Z' : '')).join('')
const GOLD = 'var(--with-glass-c2, #F5B93A)', ORANGE = 'var(--with-glass-c4, #FF8A3D)'
const RAMP = { v: [V.c1, V.shadow], p: [V.accent, V.shadow], g: [GOLD, ORANGE] }
const st = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
// pieces: { s: set, c: ramp key, cls, clear (a clearer second layer), etch: path d (skeleton), ew: etch width }
function paint(name, pieces, extra = []) {
  let n = 0
  const defs = [], out = [], cache = {}
  const grad = (key, tag, a, stops) => { if (cache[key]) return cache[key]; const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return (cache[key] = `url(#${id})`) }
  const all = U(...pieces.map(p => p.s)), [a, b, c, d] = box(all)
  const backOf = s => translateSet(tidy(erode(s, 0.3)), 0.8, 0.8)
  const backs = pieces.map(p => backOf(p.s)), bAll = U(...backs)
  const cl = (p, extra) => { const k = [p.cls, extra].filter(Boolean).join(' '); return k ? { class: k } : {} }
  out.push(['path', { d: setD(translateSet(dilate(bAll, 0.9), 0, 0.5), 0.08), fill: V.shadow, 'fill-opacity': 0.06, class: 'wm-shadow' }])
  out.push(['path', { d: setD(translateSet(dilate(bAll, 0.35), 0, 0.5), 0.08), fill: V.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }])
  pieces.forEach((p, i) => {
    const r = RAMP[p.c || 'v'] || p.c
    const g = grad('b' + (p.c || 'v'), 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c + 2), y2: f2(d + 2) }, [st(0, r[0]), st(1, r[1])])
    out.push(['path', { d: setD(backs[i], 0.06), fill: g, ...cl(p) }])
    if ((p.c || 'v') === 'v' && !p.noOrb) out.push(['path', { d: setD(backs[i], 0.06), fill: grad('orb', 'radialGradient', { cx: f2(c - (c - a) * 0.3), cy: f2(d - (d - b) * 0.3), r: f2(Math.max(4, Math.min(8, (c - a + d - b) * 0.3))) }, [st(0, V.accent, 0.6), st(0.5, V.accent, 0.22), st(1, V.accent, 0)]), ...cl(p) }])
  })
  pieces.forEach(p => {
    const g = p.clear ? grad('fc', 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, V.frost, 0.42), st(0.45, V.tint, 0.28), st(1, V.tint, 0.18)])
      : grad('f', 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, V.frost, 0.6), st(0.4, V.tint, 0.55), st(1, V.tint, 0.42)])
    out.push(['path', { d: setD(p.s, 0.04), fill: g, stroke: 'currentColor', 'stroke-opacity': 0.24, 'stroke-width': 0.5, 'stroke-linejoin': 'round', ...cl(p) }])
    // a coloured piece: its own colour washed over the pane so it reads as tinted glass, not frost
    if (p.wash) { const r = RAMP[p.c] || p.c; out.push(['path', { d: setD(p.s, 0.04), fill: grad('w' + p.c, 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, r[0], 0.55), st(1, r[0], 0.85)]), ...cl(p) }]) }
  })
  pieces.forEach(p => { if (p.etch) out.push(['path', { d: LD(p.etch), fill: 'none', stroke: V.etch, 'stroke-opacity': p.eo ?? 0.62, 'stroke-width': p.ew || 0.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...cl(p) }]) })
  out.push(...extra)
  pieces.forEach(p => { const rm = tidy(rimOf(p.s)); if (rm.length) out.push(['path', { d: setD(rm, 0.05), fill: V.shine, 'fill-opacity': 0.85, ...cl(p, 'wm-shine') }]) })
  return [['defs', {}, defs], ...out]
}

// ---- drawing (skeleton coordinates, 24 grid) ----
const LIME = 'var(--with-glass-c2, #B6F24A)', MID = 'var(--with-glass-back, #2FB33A)', LIGHT = 'var(--with-glass-c4, #7EE05A)'
const DEEP = 'var(--with-glass-c3, #0B6B1E)', SHADE = 'var(--with-glass-shadow, #0A5A1C)', INK = 'var(--with-glass-etch, #06300F)'
const T = [12, 1.5], L = [6.75, 13.25], C = [11, 14.5], Rr = [17.25, 13.25], B = [12, 22.5]
const poly = (...p) => 'M' + p.map(q => X(q[0]) + ' ' + X(q[1])).join('L') + 'Z'
const line = (...p) => 'M' + p.map(q => X(q[0]) + ' ' + X(q[1])).join('L')
export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  let n = 0
  const defs = []
  const grad = (tag, a, stops) => { const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return `url(#${id})` }
  const outline = poly(T, Rr, B, L)
  const back = 'M' + [T, Rr, B, L].map(q => f2(X(q[0]) + 0.8) + ' ' + f2(X(q[1]) + 0.8)).join('L') + 'Z'
  const out = []
  // soft diffuse shadow and the deep colour body behind, offset down-right
  out.push(['path', { d: 'M' + [T, Rr, B, L].map(q => f2(X(q[0]) + 0.9) + ' ' + f2(X(q[1]) + 1.5)).join('L') + 'Z', fill: SHADE, 'fill-opacity': 0.14, stroke: SHADE, 'stroke-opacity': 0.08, 'stroke-width': 1.6, 'stroke-linejoin': 'round', class: 'wm-shadow' }])
  out.push(['path', { d: back, fill: grad('linearGradient', { x1: X(7), y1: X(2), x2: X(18), y2: X(23) }, [st(0, MID), st(1, DEEP)]), 'stroke-linejoin': 'round', class: 'wm-k' }])
  // four facets of translucent coloured glass
  const facet = (d, a, b, op) => out.push(['path', { d, fill: grad('linearGradient', { x1: X(8), y1: X(2), x2: X(16), y2: X(22) }, [st(0, a, op), st(1, b, op)]), class: 'wm-k' }])
  facet(poly(T, C, L), LIME, LIGHT, 0.96)
  facet(poly(T, Rr, C), MID, DEEP, 0.92)
  facet(poly(L, C, B), LIGHT, MID, 0.94)
  facet(poly(C, Rr, B), DEEP, DEEP, 0.95)
  // frosted sheen over the upper half (white fading to clear), the pane's currentColor hairline edge
  out.push(['path', { d: poly(T, C, L), fill: grad('linearGradient', { x1: X(8), y1: X(4), x2: X(12), y2: X(14) }, [st(0, V.frost, 0.55), st(1, V.frost, 0)]), class: 'wm-k' }])
  out.push(['path', { d: poly(L, C, B), fill: grad('linearGradient', { x1: X(8), y1: X(14), x2: X(12), y2: X(21) }, [st(0, V.frost, 0.3), st(1, V.frost, 0)]), class: 'wm-k' }])
  out.push(['path', { d: outline, stroke: 'currentColor', 'stroke-opacity': 0.26, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }])
  // the centre ridge in deep ink, the girdle and the lit edge in light
  out.push(['path', { d: line(T, C, B), stroke: INK, 'stroke-opacity': 0.35, 'stroke-width': 0.45, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-k' }])
  out.push(['path', { d: line(L, C, Rr), stroke: V.shine, 'stroke-opacity': 0.9, 'stroke-width': 0.7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-shine' }])
  out.push(['path', { d: line([11.55, 3.4], [7.65, 12.65]), stroke: V.shine, 'stroke-opacity': 0.95, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-shine' }])
  out.push(['path', { d: line([7.75, 14.1], [10.75, 19.25]), stroke: V.shine, 'stroke-opacity': 0.5, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }])
  // a twinkle off the lit side
  const sx = X(18.75), sy = X(4.25), s = 1.6, k = 0.38
  out.push(['path', { d: `M${f2(sx)} ${f2(sy - s)}Q${f2(sx + k)} ${f2(sy - k)} ${f2(sx + s)} ${f2(sy)}Q${f2(sx + k)} ${f2(sy + k)} ${f2(sx)} ${f2(sy + s)}Q${f2(sx - k)} ${f2(sy + k)} ${f2(sx - s)} ${f2(sy)}Q${f2(sx - k)} ${f2(sy - k)} ${f2(sx)} ${f2(sy - s)}Z`, fill: LIME, stroke: DEEP, 'stroke-opacity': 0.55, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-deco' }])
  return [['defs', {}, defs], ...out]
}
