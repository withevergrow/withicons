// forge/hand/suite/face-mask.mjs — a surgical face mask: a rounded panel with a bowed lower edge, three folded pleats across it
// and thin violet ear loops drawn as strokes; the generated drawing was a pill with two bars and blob-like loops.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'face-mask'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})

const MASK = 'M6.25 7.5C10 6.5 14 6.5 17.75 7.5A1.5 1.5 0 0 1 18.75 8.9V14.75A1.5 1.5 0 0 1 17.9 16.1C14.25 17.9 9.75 17.9 6.1 16.1A1.5 1.5 0 0 1 5.25 14.75V8.9A1.5 1.5 0 0 1 6.25 7.5Z'
const PLEATS = 'M7.25 10.25C10.25 9.5 13.75 9.5 16.75 10.25M7.25 12.6C10.25 12 13.75 12 16.75 12.6M7.25 14.9C10.25 15.5 13.75 15.5 16.75 14.9'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 5.25, 6.75, 18.75, 17.5)]],
    // ear loops
    ['path', { d: 'M5.5 8.75C3 8.25 1.75 9.5 1.75 12C1.75 14.5 3 15.5 5.5 15M18.5 8.75C21 8.25 22.25 9.5 22.25 12C22.25 14.5 21 15.5 18.5 15', stroke: col('c2'), 'stroke-width': 1.25, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: down(MASK, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: MASK, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: MASK, fill: url(1), class: 'wm-k' }],
    // pleats: a dark fold with a light crest above it
    ['path', { d: PLEATS, stroke: col('shadow'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-k' }],
    ['path', { d: down(PLEATS, -0.8), stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-k' }],
  ]
}
