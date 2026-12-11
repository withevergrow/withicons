// forge/hand/luxe/avatar-panda.mjs — a cream enamel panda face with sapphire ears, navy eye patches, bright eyes, a navy nose and mouth
// (the generated drawing was a navy head with a tiny gold face that read as a bear or a cat).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}
// laid-over details follow the Luxe frame (scaled and nudged like the built parts)
const n = v => +v.toFixed(2)
const X = x => n((x - 12) * K.SCALE + 12 + K.TX), Y = y => n((y - 12) * K.SCALE + 12 + K.TY)

// cream porcelain enamel for the face (still the c1 / c3 / edge role variables)
TUNE['avatar-panda'] = { tone: { c1: '#F6F0E2', c3: '#B9AC8E', shadow: '#3A3324', edge: '#FFFFFF' } }

const HEAD = 'M20 13.5 A8 7.25 0 1 1 4 13.5 A8 7.25 0 1 1 20 13.5 Z'
const HEADG = { paths: [{ d: HEAD, plate: 'K' }], fills: [HEAD], cutouts: [] }
const EAR_L = 'M9.1 7.4 A2.9 2.9 0 1 1 3.3 7.4 A2.9 2.9 0 1 1 9.1 7.4 Z', EAR_R = 'M20.7 7.4 A2.9 2.9 0 1 1 14.9 7.4 A2.9 2.9 0 1 1 20.7 7.4 Z'
const EARS = { paths: [{ d: EAR_L, plate: 'K' }, { d: EAR_R, plate: 'K' }], fills: [EAR_L, EAR_R], cutouts: [] }

const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', shine: '#FFFFFF', c1: '#2039B4' }[r]})`
const s = K.SCALE
const path = (d, fill, op, cls) => ['path', { d, fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const ell = (cx, cy, rx, ry, fill, op, cls) => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
// a tilted eye patch: a teardrop leaning out, baked into path data
const patch = m => `M${X(12 + m * 1.3)} ${Y(11.2)} C${X(12 + m * 3.4)} ${Y(10.2)} ${X(12 + m * 5.4)} ${Y(12.4)} ${X(12 + m * 4.9)} ${Y(14.6)} C${X(12 + m * 4.5)} ${Y(16.3)} ${X(12 + m * 2.2)} ${Y(16)} ${X(12 + m * 1.4)} ${Y(14.4)} C${X(12 + m * 0.9)} ${Y(13.4)} ${X(12 + m * 0.8)} ${Y(11.8)} ${X(12 + m * 1.3)} ${Y(11.2)} Z`

export default function render(icon) {
  const ears = build(prep(icon.name + ':ears', EARS))
  const head = build(prep(icon.name, HEADG))
  const nose = `M${X(10.7)} ${Y(16.1)} H${X(13.3)} Q${X(13.3)} ${Y(16.9)} ${X(12)} ${Y(17.6)} Q${X(10.7)} ${Y(16.9)} ${X(10.7)} ${Y(16.1)} Z`
  const mouth = `M${X(12)} ${Y(17.5)} V${Y(18.3)} M${X(10.6)} ${Y(18.5)} Q${X(12)} ${Y(19.5)} ${X(12)} ${Y(18.3)} Q${X(12)} ${Y(19.5)} ${X(13.4)} ${Y(18.5)}`
  return [
    ...ears, ...head,
    path(patch(-1), 'ink', 1, 'wm-k'), path(patch(1), 'ink', 1, 'wm-k'),
    ell(9.1, 13.4, 0.95, 1.05, 'shine', 1, 'wm-k'), ell(14.9, 13.4, 0.95, 1.05, 'shine', 1, 'wm-k'),
    ell(9.3, 13.6, 0.55, 0.65, 'ink', 1, 'wm-k'), ell(14.7, 13.6, 0.55, 0.65, 'ink', 1, 'wm-k'),
    ['path', { d: nose, fill: col('ink'), class: 'wm-k' }],
    ['path', { d: mouth, fill: 'none', stroke: col('ink'), 'stroke-width': n(0.55 * s), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
  ]
}
