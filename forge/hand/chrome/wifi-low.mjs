// forge/hand/chrome/wifi-low.mjs — wifi at full size with only the dot and the first arc in polished chrome; the two outer arcs stay in place as faint ghost tubes, so the icon has wifi's optical size and reads as a weak signal. The generated drawing was just the small inner fragment, a quarter of wifi's size. Same model and paint as the generator (_chrome-core.mjs); the ghost arcs are the full wifi body minus the lit part, laid flat and translucent.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { model, layers, emit, col } from '../../styles/_chrome-core.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { area } from '../../kernel/geom.mjs'

// a skeleton in the shape model() expects. A part is { d, plate, fill, line }: line false = a fill with no stroke of its own
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.line !== false).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx + r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx - r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx + r)} ${r2(cy)}Z`

// wifi's own geometry (forge/icons/wifi.json): dot, three arcs, the wedge fill and the cutouts that carve the arcs
const DOT = 'M12.875 18.5A0.875 0.875 0 1 1 11.125 18.5A0.875 0.875 0 1 1 12.875 18.5Z'
const ARC = ['M8.361 15.447A4.75 4.75 0 0 1 15.639 15.447', 'M5.297 12.876A8.75 8.75 0 0 1 18.703 12.876', 'M2.233 10.304A12.75 12.75 0 0 1 21.767 10.304']
const WEDGE = r => `M12 18.5L${r[0]}A${r[1]} ${r[1]} 0 0 1 ${r[2]}Z`
const W1 = WEDGE(['8.361 15.447', 4.75, '15.639 15.447']), W3 = WEDGE(['2.233 10.304', 12.75, '21.767 10.304'])
const CUT = [
  'M8.689 16.739A3.75 3.75 0 0 1 9.127 16.09L9.382 15.868L9.69 15.716L10.019 15.621L10.346 15.561L10.656 15.511L10.942 15.438A3.24 3.24 0 0 1 13.058 15.438L13.344 15.511L13.654 15.561L13.981 15.621L14.31 15.716L14.618 15.868L14.873 16.09A3.75 3.75 0 0 1 15.311 16.739L13.656 17.62A1.875 1.875 0 0 0 10.344 17.62Z',
  'M5.157 14.862A7.75 7.75 0 0 1 6.063 13.518L6.297 13.309L6.577 13.15L6.881 13.025L7.186 12.917L7.474 12.801L7.729 12.654A7.24 7.24 0 0 1 16.271 12.654L16.526 12.801L16.814 12.917L17.119 13.025L17.423 13.15L17.703 13.309L17.937 13.518A7.75 7.75 0 0 1 18.843 14.862L17.068 15.805A5.74 5.74 0 0 0 6.932 15.805Z',
  'M1.625 12.984A11.75 11.75 0 0 1 2.999 10.947L3.226 10.741L3.5 10.581L3.796 10.449L4.093 10.327L4.371 10.194L4.614 10.027A11.24 11.24 0 0 1 19.386 10.027L19.629 10.194L19.907 10.327L20.204 10.449L20.5 10.581L20.774 10.741L21.001 10.947A11.75 11.75 0 0 1 22.375 12.984L20.6 13.927A9.74 9.74 0 0 0 3.4 13.927Z',
]

const smooth = r => r.length < 5 ? r : r.map((p, i) => { const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] })
const loopsOf = Fd => F.contour(F.copy(Fd)).filter(l => l.length > 2 && Math.abs(area(l)) >= 0.04).map(smooth)

export default function render(icon) {
  const name = (icon && icon.name) || 'wifi-low'
  // the lit part: dot and first arc, placed exactly where full wifi puts them
  const lit = model(skeleton(name, [{ d: DOT }, { d: ARC[0] }, { d: W1, fill: true, line: false }], [CUT[0]]))
  const full = model(skeleton(name, [{ d: DOT }, ...ARC.map(d => ({ d })), { d: W3, fill: true, line: false }], CUT))
  // the ghost: every arc of full wifi that is not lit
  const ghost = F.subtract(F.copy(full.K), F.offset(F.copy(lit.sil), -0.6))
  const Ls = layers(lit)
  const g = [
    { loops: loopsOf(ghost), fill: col('c1'), cls: 'wm-deco', op: 0.35, q: 'body' },
    { loops: loopsOf(F.offset(F.copy(ghost), 0.45)), fill: col('tint'), cls: 'wm-deco', op: 0.45, q: 'body' },
  ].filter(L => L.loops.length)
  Ls.list = [...g, ...Ls.list]
  return emit(Ls, name, 0)
}
