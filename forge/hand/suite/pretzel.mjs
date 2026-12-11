// forge/hand/suite/pretzel.mjs — a solid baked pretzel knot: one fat warm rope (belly at the bottom, two lobes on top,
// the ends twisted over each other in the middle) with a soft sheen and white salt flakes; the generated drawing was a
// hollow teal outline ring.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'pretzel'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]

const r2 = v => Math.round(v * 100) / 100
// the rope's centre line: left end on the belly, up through the twist into the right lobe, round the belly, down the
// left lobe, back through the twist to the right end
const rope = (dy = 0) => {
  const P = [
    [8, 17.5], 'C', [9.5, 15.5], [11, 14], [12, 12.5],
    'C', [13.25, 10.6], [13.5, 8.75], [13.5, 7.25],
    'C', [13.5, 5], [15, 3.75], [16.75, 3.75],
    'C', [19.25, 3.75], [20.75, 6], [20.75, 9],
    'C', [20.75, 15], [16.75, 20], [12, 20],
    'C', [7.25, 20], [3.25, 15], [3.25, 9],
    'C', [3.25, 6], [4.75, 3.75], [7.25, 3.75],
    'C', [9, 3.75], [10.5, 5], [10.5, 7.25],
    'C', [10.5, 8.75], [10.75, 10.6], [12, 12.5],
    'C', [13, 14], [14.5, 15.5], [16, 17.5],
  ]
  return 'M' + P.map(p => typeof p === 'string' ? p : `${p[0]} ${r2(p[1] + dy)}`).join(' ').replace(/ C /g, 'C')
}
// the arm that crosses on top at the twist (from the left lobe down to the right end)
const TOP = 'M10.75 9.5C11 10.75 11.25 11.4 12 12.5C13 14 14.5 15.5 16 17.5'
const W = 3
// the seam only where the top arm lies on the under arm
const SEAM = 'M11.35 11.45C11.55 11.85 11.75 12.15 12 12.5C12.3 12.95 12.55 13.3 12.8 13.65'

const salt = (x, y, w, h) => ['rect', { x, y, width: w, height: h, rx: 0.3, fill: col('edge'), 'fill-opacity': 0.92, class: 'wm-k' }]

export default function render() {
  const s = { 'stroke-width': W, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'accent'), stop(1, 'shadow')]),
      lin(1, 2, 2, 22, 22, [stop(0, 'shine', 0.32), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.26)]),
    ]],
    ['path', { d: rope(0.6), stroke: url(0), ...s, class: 'wm-shadow' }],
    ['path', { d: rope(), stroke: col('accent'), ...s, class: 'wm-k' }],
    ['path', { d: rope(), stroke: url(1), ...s, class: 'wm-k' }],
    // the over-crossing arm, with a thin baked seam where it lies on the other one
    ['path', { d: SEAM, stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': W + 1, 'stroke-linecap': 'butt', class: 'wm-k' }],
    ['path', { d: TOP, stroke: col('accent'), ...s, 'stroke-linecap': 'butt', class: 'wm-k' }],
    ['path', { d: TOP, stroke: url(1), ...s, 'stroke-linecap': 'butt', class: 'wm-k' }],
    // salt flakes
    salt(5.25, 6.75, 1, 0.75),
    salt(17.75, 6.75, 1, 0.75),
    salt(4.75, 13.25, 0.9, 0.7),
    salt(18.35, 13.25, 0.9, 0.7),
    salt(9.5, 18.75, 1, 0.75),
    salt(13.5, 18.75, 1, 0.75),
    salt(15.4, 4.4, 0.9, 0.7),
    salt(7.7, 4.4, 0.9, 0.7),
  ]
}
