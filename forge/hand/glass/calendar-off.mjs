// forge/hand/glass/calendar-off.mjs — the whole frosted calendar (deep header band, two binder posts, date tiles) with
// the "off" slash as a separate accent glass rod lying across it in front; no cut-outs. Motion: calendar wm-k, slash wm-s.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify } from '../../kernel/geom.mjs'
import { unionSets, erode, dilate, translateSet, differenceSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const NAME = 'calendar-off'
const GLOW = [16, 17]
const SHEET = 'M6.5 4.5 L17.5 4.5 C19.4 4.5 20.5 5.6 20.5 7.5 L20.5 18 C20.5 19.9 19.4 21 17.5 21 L6.5 21 C4.6 21 3.5 19.9 3.5 18 L3.5 7.5 C3.5 5.6 4.6 4.5 6.5 4.5 Z'
const HEAD = 'M6.5 4.5 L17.5 4.5 C19.4 4.5 20.5 5.6 20.5 7.5 L20.5 9 L3.5 9 L3.5 7.5 C3.5 5.6 4.6 4.5 6.5 4.5 Z'
const tile = (x, y) => area(`M${x} ${y} L${x + 2.2} ${y} L${x + 2.2} ${y + 2} L${x} ${y + 2} Z`)
function pieces() {
  const tiles = unionSets([6, 10.9, 15.8].flatMap(x => [tile(x - 0.1, 11.3), tile(x - 0.1, 15.6)]))
  return [
    { s: area(SHEET), k: 'skin' },
    { s: area(HEAD), k: 'dark', op: 0.6 },
    { s: tiles, k: 'etch', op: 0.5 },
    { s: unionSets([rod([[8, 2.6], [8, 6.4]], 2), rod([[16, 2.6], [16, 6.4]], 2)]), k: 'skin' },
    { s: rod([[3.6, 3.8], [20.4, 20.6]], 2.4), k: 'acc', c: 'wm-s', op: 0.85 },
  ]
}
function extras(out) {
  const [a, b] = [P(4.5, 4.4), P(8.2, 8.1)]
  out.push(['path', { d: `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, fill: 'none', stroke: V.shine, 'stroke-opacity': 0.8, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-s' }])
}
// ---- glass engine (same recipe as forge/hand/glass/bell-off.mjs): pieces stack front-to-back, a later piece covers
// the earlier one where they overlap (no halo cut); one coloured body + accent orb behind, frosted panes in front.
const S = 0.94
const f2 = v => +v.toFixed(2)
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.01, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * S - 0.5, 12 + (y - 12) * S - 0.5])))
const area = d => unionSets(parsePath(d, 0.2).map(s => setOf([s.pts])))
const rod = (pts, w, closed = false) => tidy(roundStrokeSet(pts, w, closed))
const D = (s, t = 0.05) => setD(s, t)
const P = (x, y) => [f2(12 + (x - 12) * S - 0.5), f2(12 + (y - 12) * S - 0.5)]
const stop = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
const rimOf = F => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, 0.3, 0.45)) }
const EDGE = { stroke: 'currentColor', 'stroke-opacity': 0.38, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
const oval = (cx, cy, rx, ry = rx) => { const kx = f2(rx * 0.5523), ky = f2(ry * 0.5523); return `M${cx} ${cy - ry} C${cx + kx} ${cy - ry} ${cx + rx} ${cy - ky} ${cx + rx} ${cy} C${cx + rx} ${cy + ky} ${cx + kx} ${cy + ry} ${cx} ${cy + ry} C${cx - kx} ${cy + ry} ${cx - rx} ${cy + ky} ${cx - rx} ${cy} C${cx - rx} ${cy - ky} ${cx - kx} ${cy - ry} ${cx} ${cy - ry} Z` }
const circ = (cx, cy, r, n = 48) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i / n * 2 * Math.PI), cy + r * Math.sin(i / n * 2 * Math.PI)])

export default function render(icon) {
  const name = (icon && icon.name) || NAME
  let n = 0
  const defs = []
  const grad = (tag, a, stops) => { const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return `url(#${id})` }
  const gBack = grad('linearGradient', { x1: 3, y1: 2, x2: 21, y2: 23 }, [stop(0, V.c1), stop(1, V.shadow)])
  const gGlow = grad('radialGradient', { cx: GLOW[0], cy: GLOW[1], r: 7.5 }, [stop(0, V.accent, 0.6), stop(0.5, V.accent, 0.22), stop(1, V.accent, 0)])
  const gPane = grad('linearGradient', { x1: 5, y1: 4, x2: 17, y2: 20 }, [stop(0, V.frost, 0.8), stop(0.4, V.tint, 0.72), stop(1, V.tint, 0.6)])
  const gHood = grad('linearGradient', { x1: 3, y1: 2, x2: 20, y2: 20 }, [stop(0, V.frost, 0.42), stop(0.5, V.tint, 0.18), stop(1, V.tint, 0.08)])
  const PS = pieces()
  const sets = PS.map(p => place(p.s))
  const solidIdx = PS.map((p, i) => p.k === 'etch' ? -1 : i).filter(i => i >= 0)
  const vis = sets.map((s, i) => { const later = solidIdx.filter(j => j > i).map(j => sets[j]); return later.length ? tidy(differenceSets(s, unionSets(later))) : s })
  const all = tidy(translateSet(tidy(erode(unionSets(solidIdx.map(i => sets[i])), 0.3)), 0.8, 0.8))
  const out = []
  out.push(['path', { d: D(translateSet(dilate(all, 0.9), 0, 0.5), 0.14), fill: V.shadow, 'fill-opacity': 0.06, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  out.push(['path', { d: D(translateSet(dilate(all, 0.35), 0, 0.5), 0.1), fill: V.shadow, 'fill-opacity': 0.08, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  const bd = D(all, 0.07)
  out.push(['path', { d: bd, fill: gBack, 'fill-rule': 'evenodd', class: 'wm-k' }])
  out.push(['path', { d: bd, fill: gGlow, 'fill-rule': 'evenodd', class: 'wm-k' }])
  vis.forEach((s, i) => {
    const { k, c = 'wm-k', op = 0.55 } = PS[i]
    if (!s.length) return
    if (k === 'etch') { out.push(['path', { d: D(s, 0.03), fill: V.etch, 'fill-opacity': op, class: c }]); return }
    out.push(['path', { d: D(s), fill: k === 'skin' ? gPane : gHood, ...EDGE, 'fill-rule': 'evenodd', class: c }])
    if (k !== 'skin') out.push(['path', { d: D(s), fill: k === 'acc' ? V.accent : V.c1, 'fill-opacity': op, 'fill-rule': 'evenodd', class: c }])
    out.push(['path', { d: D(rimOf(s)), fill: V.shine, 'fill-opacity': k === 'skin' ? 0.85 : 0.7, class: c === 'wm-k' ? 'wm-shine' : c + ' wm-shine' }])
  })
  extras(out)
  return [['defs', {}, defs], ...out]
}
