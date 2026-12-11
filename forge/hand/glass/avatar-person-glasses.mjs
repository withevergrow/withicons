// forge/hand/glass/avatar-person-glasses.mjs — Glass person with glasses: the short hair is one clean deep violet glass
// cap with a smooth side-swept fringe, the face a clear frosted oval, and the glasses are the hero: two big round bright
// lenses with a bold etch-ink rim, a clearly arched bridge and temples out to the face edge, eye dots inside, over a
// small smile. (The earlier drawing had narrow rectangular rims hugging the face and muddied at 24px.)
// Roles: back/shadow body + hair, pane/frost glass + lenses, accent glow, etch frame and face, shine rim. Motion: body wm-k, face + glasses wm-a.
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify, area as ringArea } from '../../kernel/geom.mjs'
import { unionSets, erode, dilate, translateSet, differenceSets, intersectSets, setOf } from '../../kernel/bool.mjs'

const NAME = 'avatar-person-glasses'
const S = 0.94
const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * S - 0.5)
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.01, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * S - 0.5, 12 + (y - 12) * S - 0.5])))
const area = d => unionSets(parsePath(d, 0.2).map(s => setOf([s.pts])))
const D = (s, t = 0.06) => setD(s.filter(r => Math.abs(ringArea(r)) > 0.08), t)
const stop = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
const rimOf = F => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, 0.3, 0.45)) }
const EDGE = { stroke: 'currentColor', 'stroke-opacity': 0.32, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
const tf = d => d.replace(/([MLHVCQZ])([^MLHVCQZ]*)/g, (m, c, a) => c + (a.match(/-?\d*\.?\d+/g) || []).map(Number).map(X).join(' '))
const oval = (cx, cy, rx, ry = rx) => { const kx = f2(rx * 0.5523), ky = f2(ry * 0.5523); return `M${cx} ${cy - ry} C${cx + kx} ${cy - ry} ${cx + rx} ${cy - ky} ${cx + rx} ${cy} C${cx + rx} ${cy + ky} ${cx + kx} ${cy + ry} ${cx} ${cy + ry} C${cx - kx} ${cy + ry} ${cx - rx} ${cy + ky} ${cx - rx} ${cy} C${cx - rx} ${cy - ky} ${cx - kx} ${cy - ry} ${cx} ${cy - ry} Z` }

// ---- drawing (skeleton coordinates, 24 grid) ----
const SHOULDERS = 'M3.5 21 C3.5 18.6 5.4 17 7.9 17 C9.4 17 10.6 17.9 12 17.9 C13.4 17.9 14.6 17 16.1 17 C18.6 17 20.5 18.6 20.5 21 C20.5 21.55 20.05 22 19.5 22 H4.5 C3.95 22 3.5 21.55 3.5 21 Z'
const FACE = oval(12, 11, 6.3, 6.6)
// short hair: a cap with a soft side-swept hairline; each lower tip ends in a rounded tuck that crosses the face edge
// at a clear angle (a deliberate overlap, no tangent sliver at the temple)
const CAP = 'M5.7 9.6 C5.3 9.9 5 9.7 5 9.2 C5 5.8 8 3.4 12 3.4 C16 3.4 19 5.8 19 9.2 C19 9.7 18.7 9.9 18.3 9.6 C17.2 8.1 15.6 7.2 13.6 6.9 C11.6 6.6 10 6.4 8.8 5.9 C8 7.2 6.9 8.4 5.7 9.6 Z'
// the glasses: two rounded lenses on a bridge, short temples to the face edge
// two big round lenses (r 2.45) on a clear arched bridge, temples running out to the face edge
const lens = cx => { const r = 2.45, k = 1.35, y = 11.7; return `M${cx} ${y - r} C${cx + k} ${y - r} ${cx + r} ${y - k} ${cx + r} ${y} C${cx + r} ${y + k} ${cx + k} ${y + r} ${cx} ${y + r} C${cx - k} ${y + r} ${cx - r} ${y + k} ${cx - r} ${y} C${cx - r} ${y - k} ${cx - k} ${y - r} ${cx} ${y - r} Z` }
const LENSES = lens(8.85) + ' ' + lens(15.15)
const FRAME_BITS = 'M11.3 11.2 C11.75 10.55 12.25 10.55 12.7 11.2 M6.4 11.1 H5.85 M17.6 11.1 H18.15'
const EYE_Y = 11.9
const SMILE = 'M10.6 15.65 C11.45 16.3 12.55 16.3 13.4 15.65'
export default function render(icon) {
  const name = (icon && icon.name) || NAME
  let n = 0
  const defs = []
  const grad = (tag, a, stops) => { const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return `url(#${id})` }
  const gBack = grad('linearGradient', { x1: 3, y1: 2, x2: 21, y2: 23 }, [stop(0, V.c1), stop(1, V.shadow)])
  const gGlow = grad('radialGradient', { cx: 15, cy: 18, r: 7.5 }, [stop(0, V.accent, 0.6), stop(0.5, V.accent, 0.22), stop(1, V.accent, 0)])
  const gPane = grad('linearGradient', { x1: 5, y1: 3, x2: 18, y2: 21 }, [stop(0, V.frost, 0.7), stop(0.4, V.tint, 0.62), stop(1, V.tint, 0.5)])
  // the hair's own opaque violet base, and a frosty sheen on its lit top-left
  const gHair = grad('linearGradient', { x1: 6, y1: 2, x2: 15, y2: 12 }, [stop(0, V.c1), stop(0.7, V.shadow)])
  const gSheen = grad('linearGradient', { x1: 5, y1: 2, x2: 12, y2: 9 }, [stop(0, V.frost, 0.42), stop(0.55, V.frost, 0.1), stop(1, V.frost, 0)])

  const hair = place(area(CAP))
  const sh = place(area(SHOULDERS)), face = place(area(FACE))
  const skinVis = [tidy(differenceSets(sh, face)), tidy(differenceSets(face, hair))]
  const back = s => translateSet(tidy(erode(s, 0.3)), 0.8, 0.8)
  const body = tidy(unionSets([back(sh), back(face)]))
  const all = tidy(unionSets([body, hair]))
  const out = []
  out.push(['path', { d: D(translateSet(dilate(all, 0.9), 0, 0.5), 0.3), fill: V.shadow, 'fill-opacity': 0.06, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  out.push(['path', { d: D(translateSet(dilate(all, 0.35), 0, 0.5), 0.25), fill: V.shadow, 'fill-opacity': 0.08, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  // the skin is lit as one: one colour body behind face and shoulders, with an accent glow low in the chest
  const bd = D(body, 0.07)
  out.push(['path', { d: bd, fill: gBack, 'fill-rule': 'evenodd', class: 'wm-k' }])
  out.push(['path', { d: bd, fill: gGlow, 'fill-rule': 'evenodd', class: 'wm-k' }])
  skinVis.forEach(s => out.push(['path', { d: D(s), fill: gPane, ...EDGE, 'fill-rule': 'evenodd', class: 'wm-k' }]))
  // the hair: a soft drop onto the face, the opaque violet base, the sheen with a hairline
  out.push(['path', { d: D(intersectSets(translateSet(hair, 0.05, 0.25), face), 0.12), fill: V.shadow, 'fill-opacity': 0.3, class: 'wm-k' }])
  const hd = D(hair)
  out.push(['path', { d: hd, fill: gHair, class: 'wm-k' }])
  out.push(['path', { d: hd, fill: gSheen, ...EDGE, 'stroke-opacity': 0.3, class: 'wm-k' }])
  for (const s of [...skinVis, hair]) out.push(['path', { d: D(rimOf(s), 0.08), fill: V.shine, 'fill-opacity': 0.85, class: 'wm-shine' }])
  // the glasses: bright clear lenses with a bold etch frame, eyes behind
  const ink = { fill: 'none', stroke: V.etch, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }
  out.push(['path', { d: tf(LENSES), fill: V.frost, 'fill-opacity': 0.55, 'fill-rule': 'evenodd', class: 'wm-a' }])
  for (const x of [8.85, 15.15]) out.push(['ellipse', { cx: X(x), cy: X(EYE_Y), rx: 0.62, ry: 0.8, fill: V.etch, 'fill-opacity': 0.9, class: 'wm-a' }])
  out.push(['path', { d: tf(LENSES + ' ' + FRAME_BITS), ...ink, 'stroke-opacity': 0.95, 'stroke-width': 1.3 }])
  out.push(['path', { d: tf(SMILE), ...ink, 'stroke-opacity': 0.85, 'stroke-width': 0.85 }])
  return [['defs', {}, defs], ...out]
}
