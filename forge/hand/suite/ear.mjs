// forge/hand/suite/ear.mjs — a right ear in profile: a full blue ear shape with a rolled outer rim (helix) drawn as a
// light inlay, a deep inner bowl with the tragus nub, and a soft fleshy lobe; the generated drawing's lone hook read as a
// question mark.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'ear'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]

const r2 = v => Math.round(v * 100) / 100
const NY = { M: [1], L: [1], C: [1, 3, 5], Z: [] }
const NN = { M: 2, L: 2, C: 6, Z: 0 }
const down = (d, dy) => d.replace(/([MLCZ])([^MLCZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

// outer silhouette: domed top, broad back, narrowing down to a round lobe, the front edge tucked in at the tragus
const EAR = 'M6.25 9C6.25 4.75 9.25 1.75 13.25 1.75C17.25 1.75 20 4.75 20 8.75C20 11.75 18.5 13.5 17.25 15C16.25 16.25 15.9 17.25 15.6 18.6C15.1 20.9 13.5 22.25 11.25 22.25C9 22.25 7.5 20.75 7.5 18.75C7.5 17.6 8.4 17 8.9 16C9.3 15.2 8.75 14.4 8 13.9C6.9 13.1 6.25 11.25 6.25 9Z'
// scapha: the groove just inside the rolled rim, running over the top and down the back
const SCAPHA = 'M9 8.25C9.25 5.6 11.1 3.9 13.4 3.9C16 3.9 17.9 5.9 17.9 8.6C17.9 10.75 16.75 12.1 15.75 13.3C15.1 14.1 14.6 14.9 14.3 15.9'
// concha: the deep bowl in front of the antihelix, opening into the ear canal
const CONCHA = 'M10.75 9.6C11.75 9.1 13.1 9.5 13.6 10.6C14.1 11.75 13.6 13 12.9 14C12.35 14.8 11.5 15.1 10.9 14.6C10.4 14.2 10.6 13.5 10.85 12.9C11.1 12.3 10.6 11.9 10.25 11.5C9.85 10.9 10.1 9.95 10.75 9.6Z'

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'c1'), stop(1, 'shadow')]),
      lin(1, 6.25, 1.75, 20, 22.25, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)]),
    ]],
    ['path', { d: down(EAR, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: EAR, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: EAR, fill: url(1), class: 'wm-k' }],
    ['path', { d: SCAPHA, stroke: col('shadow'), 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: CONCHA, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
    // helix rim highlight along the top
    ['path', { d: 'M7.9 6.9C8.75 4.4 10.75 2.85 13.25 2.85C15.4 2.85 17.25 4 18.2 5.9', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
  ]
}
