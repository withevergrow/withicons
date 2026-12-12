// forge/hand/suite/paisley.mjs — a paisley (buta): a round blue belly whose tail sweeps up and curls over to the left into a little round hook, with a light inner paisley holding a violet seed with an orange heart and a ring of light dots along the rim; the generated drawing was a plain teardrop that read as a flame or a drop.
import { col } from '../../styles/_suite-core.mjs'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const NAME = 'paisley'

const BODY = 'M10.6 21.4C6.3 21.4 3.2 18.4 3.2 14.4C3.2 9.4 7.6 7.5 11.4 6.6C13.4 6.1 14.2 5.3 13.7 4.3C13.3 3.4 12.2 3.4 11.6 4C11 4.6 10 4.4 9.9 3.6C9.8 2.6 11.2 1.7 13 1.7C17.6 1.7 20.6 6.6 20.2 12C19.8 17.8 15.8 21.4 10.6 21.4Z'
const INNER = 'M10.8 18.6C8.3 18.6 6.3 16.8 6.3 14.4C6.3 11.6 8.8 10.3 11.4 9.6C13.6 9 15.2 7.8 15.8 6.4C17 7.8 17.6 9.8 17.4 12C17.1 15.9 14.4 18.6 10.8 18.6Z'
const DOTS = [[4.5, 11.2], [5.9, 9], [8.2, 7.6], [18.6, 15.8], [16.7, 18.6], [13.9, 20.1], [18.9, 7.6], [19.3, 11.6]]

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3, 2, 21, 21.5)]],
    ['path', { d: down(BODY), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    ['path', { d: INNER, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M11.1 16.7C9.7 16.7 8.6 15.7 8.6 14.4C8.6 12.8 10 12 11.6 11.6C13 11.2 14.3 10.5 15 9.5C15.5 10.5 15.7 11.6 15.5 12.8C15.1 15.1 13.4 16.7 11.1 16.7Z', fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 11.4, cy: 14.3, r: 1.15, fill: col('accent'), class: 'wm-a' }],
    ...DOTS.map(([cx, cy]) => ['circle', { cx, cy, r: 0.6, fill: col('edge'), 'fill-opacity': 0.9, class: 'wm-deco' }]),
  ]
}
