// forge/hand/glass/candy-bucket.mjs — a jack-o'-lantern trick-or-treat pail in frosted glass: a lobed pumpkin body
// with a carved face as deep glass inlays, a glass handle arching over the top (pivot 12 2.5) and candies peeking out
// of the dark mouth. Replaces the generated drawing, which read as a plain bucket.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify } from '../../kernel/geom.mjs'
import { unionSets, erode, dilate, translateSet, differenceSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const NAME = 'candy-bucket'
const GLOW = [15, 17]
const BODY = 'M6.5 9.2 C3.8 10 3 13 3.4 16 C3.8 19.4 6.3 21.2 9.2 21.2 L14.8 21.2 C17.7 21.2 20.2 19.4 20.6 16 C21 13 20.2 10 17.5 9.2 C15.6 8.6 8.4 8.6 6.5 9.2 Z'
const HANDLE = 'M3.9 10.4 A8.1 8.1 0 0 1 20.1 10.4 L18.2 10.4 A6.2 6.2 0 0 0 5.8 10.4 Z'
const FACE = 'M6.9 14.3 L8.7 11.9 L10.3 14.3 Z M13.7 14.3 L15.3 11.9 L17.1 14.3 Z M7 16.2 C8.4 16.9 9.6 17.1 10.6 17.1 L11.2 16.5 L12 17.2 L12.8 16.5 L13.4 17.1 C14.4 17.1 15.6 16.9 17 16.2 C16.2 18.4 14.4 19.4 12 19.4 C9.6 19.4 7.8 18.4 7 16.2 Z'
function pieces() {
  return [
    { s: area(HANDLE), k: 'dark', op: 0.45 },
    { s: area(oval(8.8, 7.4, 2.4)), k: 'acc', op: 0.75 },
    { s: unionSets([area(oval(14.7, 7.4, 2.4, 1.8)), area('M12.1 7.3 L10.9 5.9 L11 8.7 Z'), area('M17.1 7.3 L18.3 5.9 L18.2 8.7 Z')]), k: 'dark', op: 0.5 },
    { s: area(BODY), k: 'skin' },
    { s: area(oval(12, 9.5, 5.9, 1.05)), k: 'dark', op: 0.75 },
    { s: area(FACE), k: 'dark', op: 0.7 },
  ]
}
function extras(out) {
  const [a, b] = [P(5, 13), P(5.4, 17.4)]
  out.push(['path', { d: `M${a[0]} ${a[1]} Q${f2(a[0] - 0.4)} ${f2((a[1] + b[1]) / 2)} ${b[0]} ${b[1]}`, fill: 'none', stroke: V.shine, 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }])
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
