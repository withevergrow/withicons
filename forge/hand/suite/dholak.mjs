// forge/hand/suite/dholak.mjs — barrel shell: wider in the middle, tapering to both drum heads
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'dholak'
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
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const shell = (dy = 0) => `M5 ${6.75 + dy}C9 ${5 + dy} 15 ${5 + dy} 19 ${6.75 + dy}V${17.25 + dy}C15 ${19 + dy} 9 ${19 + dy} 5 ${17.25 + dy}Z`
// zigzag lacing from rim to rim
const LACE = 'M7.1 7.3L8.7 16.7L10.3 6.9L11.9 17.1L13.5 6.9L15.1 16.9L16.7 7.3'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 5, 5, 19, 19), lipG(2, 'c2')]],
    ['path', { d: shell(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: shell(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: shell(), fill: url(1), class: 'wm-k' }],
    // zigzag rope lacing
    ['path', { d: LACE, stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': 0.9, class: 'wm-k' }],
    // left head seen edge-on: a violet rim
    ['path', { d: 'M5.6 6.5A2.1 5.5 0 0 0 5.6 17.5A2.1 5.5 0 0 0 5.6 6.5Z', fill: col('c2'), class: 'wm-a' }],
    ['ellipse', { cx: 4.85, cy: 12, rx: 1.15, ry: 4.3, fill: col('tint'), class: 'wm-a' }],
    // right head facing us: violet rim round a light skin
    ['ellipse', { cx: 19.1, cy: 12.6, rx: 2.4, ry: 5.75, fill: url(2), class: 'wm-shadow' }],
    ['ellipse', { cx: 19.1, cy: 12, rx: 2.4, ry: 5.75, fill: col('c2'), class: 'wm-a' }],
    ['ellipse', { cx: 19.1, cy: 12, rx: 1.45, ry: 4.6, fill: col('tint'), class: 'wm-a' }],
    ['ellipse', { cx: 18.75, cy: 10.5, rx: 0.5, ry: 1.9, fill: col('shine'), 'fill-opacity': 0.8, class: 'wm-shine' }],
  ]
}
