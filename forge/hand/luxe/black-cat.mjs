// forge/hand/luxe/black-cat.mjs — a seated sapphire-black enamel cat with pointed ears, a curling tail and glowing gold eyes with slit pupils
// (the generated silhouette read as a bear or a dog). The tail is the swaying part (wm-a).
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
// re-tag a built part's motion classes (the drawing's own plates stay the materials)
const retag = (nodes, map) => nodes.map(([t, a, c]) => [t, { ...a, class: map[a.class || 'wm-k'] || a.class || 'wm-k' }, ...(c ? [c] : [])])
// laid-over details follow the Luxe frame (scaled and nudged like the built parts)
const n = v => +v.toFixed(2)
const X = x => n((x - 12) * K.SCALE + 12 + K.TX), Y = y => n((y - 12) * K.SCALE + 12 + K.TY)

// night-black sapphire enamel (still the c1 / c3 / edge role variables)
TUNE['black-cat'] = { tone: { c1: '#243090', c3: '#0D1448', edge: '#A9C4FF' } }
TUNE['black-cat:tail'] = TUNE['black-cat']

const CAT = 'M8.25 2.75 L10.4 5.1 C11.45 4.85 12.55 4.85 13.6 5.1 L15.75 2.75 C16.2 4.5 16.2 6 15.85 7.4 C16.5 9.6 15.6 11.1 14.5 11.9 C16.9 13.3 18 16 18 18.5 C18 20 17 21 15.5 21 H8.5 C7 21 6 20 6 18.5 C6 16 7.1 13.3 9.5 11.9 C8.4 11.1 7.5 9.6 8.15 7.4 C7.8 6 7.8 4.5 8.25 2.75 Z'
const BODY = { paths: [{ d: CAT, plate: 'K' }], fills: [CAT], cutouts: ['M12 16.5 V20.5'] }
const TAIL = { paths: [{ d: 'M15.5 20.75 C19 21 21 19.25 21 16.5 C21 14.5 20.25 13.25 19 12.5', plate: 'K' }], fills: [], cutouts: [] }

const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', accent: '#E3AE47', tint: '#FFEFC4', shine: '#FFFFFF' }[r]})`
const s = K.SCALE
const ell = (cx, cy, rx, ry, fill, op) => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: 'wm-k' }]

export default function render(icon) {
  const tail = retag(build(prep(icon.name + ':tail', TAIL)), { 'wm-k': 'wm-a', 'wm-shine': 'wm-a' })
  const body = build(prep(icon.name, BODY))
  return [
    ...tail, ...body,
    // gold eyes with slit pupils and a catch-light
    ell(10.2, 8.6, 1.15, 1.05, 'accent', 1), ell(13.8, 8.6, 1.15, 1.05, 'accent', 1),
    ell(10.2, 8.6, 0.3, 0.85, 'ink', 1), ell(13.8, 8.6, 0.3, 0.85, 'ink', 1),
    ell(9.85, 8.15, 0.25, 0.22, 'shine', 0.9), ell(13.45, 8.15, 0.25, 0.22, 'shine', 0.9),
    // a small gold nose
    ['path', { d: `M${X(11.45)} ${Y(10.15)} H${X(12.55)} L${X(12)} ${Y(10.75)} Z`, fill: col('tint'), class: 'wm-k' }],
  ]
}
