// forge/hand/glass/ant.mjs — a side-on ant as three distinct glass beads (big abdomen, small thorax, round head) parted
// by clear waists, three chunky jointed legs and two elbowed antennae, so it never runs together into one blob.
// Motion: body wm-k, antennae wm-a (they twitch about 18.5 8).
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
export default function render(icon) {
  const abd = A(O(6.25, 13.25, 4.25, 3.4)), thx = A(O(12.6, 12.5, 2.4, 1.9)), head = A(O(17.75, 10.5, 2.6))
  const legs = cut(cut(R('M12 13.5 L9.25 16.5 L7.75 20.25 M12.75 13.75 L12.75 20.25 M13.5 13.5 L16.25 16.75 L18.25 20.25', 1.75), abd, 0.5), thx, 0)
  const ant = R('M18.25 8 L17.25 4.5 L14.75 2.75 M19.25 8.5 L21 5 L21.5 2.25', 1.3)
  const th = cut(thx, abd, 0.6)
  return paint((icon && icon.name) || 'ant', [
    { s: legs, cls: 'wm-k' },
    { s: cut(abd, legs, 0.45), cls: 'wm-k', etch: 'M5.25 10.5 C6.25 12 6.25 14.5 5.25 16 M8 10.25 C9 12 9 14.5 8 16.25', ew: 0.7 },
    { s: th, cls: 'wm-k' },
    { s: cut(head, th, 0.6), cls: 'wm-k' },
    { s: cut(ant, head, 0.4), cls: 'wm-a', clear: true },
  ], [['path', { d: O(X(18.6), X(9.9), 0.6), fill: V.etch }]])
}
