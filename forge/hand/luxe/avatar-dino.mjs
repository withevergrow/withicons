// forge/hand/luxe/avatar-dino.mjs — a chunky side-on sapphire T-rex facing right: big head with an engraved jaw line and a gold eye,
// a gold belly, two sturdy legs, a stubby arm, a tapering tail and gold back plates (the generated drawing was a lumpy blob).
// Built with the Luxe recipe (_luxe-core build); the eye is a small gold cabochon laid over the head.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'

const BODY = 'M12.75 4.75 C12.75 3.25 13.9 2.5 15.5 2.5 H19.75 Q21.75 2.5 21.75 4.5 V6.75 Q21.75 8.75 19.75 8.75 H16.75 Q16.25 8.75 16.25 9.5 '
  + 'C16.75 11 16.75 12.75 16 14.5 L15.5 15.5 V20.25 Q15.5 21 14.75 21 H13.25 Q12.75 21 12.75 20.5 V17.5 H9.75 V20.5 Q9.75 21 9.25 21 H7.25 Q6.75 21 6.75 20.5 V17.5 '
  + 'C5.25 17.75 3.75 18.75 1.75 19.75 C2.75 17.25 4.25 14.5 6 12.5 C7.5 10.75 9.5 9.25 11.5 8.75 C12.5 8.5 12.75 6.75 12.75 4.75 Z'
const BELLY = 'M14.6 10.6 C15.3 12 15.2 13.6 14.3 15 C13.3 16.1 11.6 16.3 10.4 15.6 C11.3 13.4 12.6 11.5 14.6 10.6 Z'
const PLATES = [
  'M3.6 15.6 L2.6 13.4 L5.2 13.3 Z',
  'M6.1 12.1 L5.3 9.4 L8.3 10 Z',
  'M9.3 9.6 L9.1 6.8 L11.6 8.3 Z',
]
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M16.25 12.25 L17.75 13.25', plate: 'K' },
    { d: BELLY, plate: 'A' },
    ...PLATES.map(d => ({ d, plate: 'A' })),
  ],
  fills: [BODY, BELLY, ...PLATES],
  cutouts: ['M17.25 7 H21'],
}

function prep(name) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

const s = K.SCALE, n = v => +v.toFixed(2)
const X = x => n((x - 12) * s + 12 + K.TX), Y = y => n((y - 12) * s + 12 + K.TY)
const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', c4: '#7B4A12', accent: '#E3AE47', shine: '#FFFFFF' }[r]})`
const ell = (cx, cy, rx, ry, fill, op = 1) => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: 'wm-k' }]

export default function render(icon) {
  return [
    ...build(prep(icon.name)),
    // the eye: a gold cabochon with a dark pupil and a catch-light
    ell(17.6, 5.05, 1.15, 1.15, 'c4'), ell(17.5, 4.9, 1.05, 1.05, 'accent'),
    ell(17.75, 5.05, 0.5, 0.6, 'ink'), ell(17.55, 4.8, 0.2, 0.2, 'shine', 0.95),
  ]
}
