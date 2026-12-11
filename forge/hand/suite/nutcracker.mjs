// forge/hand/suite/nutcracker.mjs — a nutcracker soldier standing to attention: a tall violet shako with an orange band and plume, a light face with dark eyes, a dark curled moustache over a square jaw, a blue jacket with orange epaulettes, light buttons and a belt, violet legs and deep blue boots; the generated drawing was a stack of boxes that read as a robot.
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

const NAME = 'nutcracker'

const HAT = 'M8.6 2.6H15.4V7.4H8.6Z'
const FACE = 'M9 7.2H15V12.2H9Z'
const JACKET = 'M7.4 12.4H16.6V17.6H7.4Z'
const LEGS = 'M8.8 17.4H11.4V20.8H8.8Z M12.6 17.4H15.2V20.8H12.6Z'
const BOOTS = 'M8.4 20.4H11.6V22.2H8.4Z M12.4 20.4H15.6V22.2H12.4Z'
const ARMS = 'M5.4 13.2H7.4V17.8H5.4Z M16.6 13.2H18.6V17.8H16.6Z'

export default function render() {
  const rj = { 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, [lipG(0, 'c1'), lipG(1, 'c2'), sheenG(2, 5.4, 12.4, 18.6, 17.8), sheenG(3, 8.6, 2.6, 15.4, 7.4)]],
    // legs, boots, arms
    ['path', { d: LEGS, fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.8, ...rj, class: 'wm-k' }],
    ['path', { d: BOOTS, fill: col('ink'), stroke: col('ink'), 'stroke-width': 0.8, ...rj, class: 'wm-k' }],
    ['path', { d: down(ARMS), fill: url(0), stroke: url(0), 'stroke-width': 1, ...rj, class: 'wm-shadow' }],
    ['path', { d: ARMS, fill: col('c1'), stroke: col('c1'), 'stroke-width': 1, ...rj, class: 'wm-k' }],
    // jacket
    ['path', { d: down(JACKET), fill: url(0), stroke: url(0), 'stroke-width': 1, ...rj, class: 'wm-shadow' }],
    ['path', { d: JACKET, fill: col('c1'), stroke: col('c1'), 'stroke-width': 1, ...rj, class: 'wm-k' }],
    ['path', { d: `${JACKET}${ARMS}`, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M7.2 16.1H16.8', stroke: col('shadow'), 'stroke-width': 1.1, 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: 'M5 12.6H8.2M15.8 12.6H19', stroke: col('accent'), 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 13.6, r: 0.55, fill: col('edge'), class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 15, r: 0.55, fill: col('edge'), class: 'wm-deco' }],
    // face, jaw and moustache
    ['path', { d: FACE, fill: col('tint'), stroke: col('tint'), 'stroke-width': 0.8, ...rj, class: 'wm-k' }],
    ['circle', { cx: 10.6, cy: 8.7, r: 0.55, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 13.4, cy: 8.7, r: 0.55, fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M10.4 11.5H13.6', stroke: col('shadow'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: 'M12 9.7C11 9.3 9.6 9.4 8.8 10.8C10.2 11 11.3 10.8 12 10.2C12.7 10.8 13.8 11 15.2 10.8C14.4 9.4 13 9.3 12 9.7Z', fill: col('ink'), class: 'wm-k' }],
    // shako with band and plume
    ['path', { d: down(HAT), fill: url(1), stroke: url(1), 'stroke-width': 1, ...rj, class: 'wm-shadow' }],
    ['path', { d: HAT, fill: col('c2'), stroke: col('c2'), 'stroke-width': 1, ...rj, class: 'wm-k' }],
    ['path', { d: HAT, fill: url(3), class: 'wm-k' }],
    ['path', { d: 'M8.4 6.4H15.6', stroke: col('accent'), 'stroke-width': 1.2, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 4.4, r: 0.9, fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: 'M12 2.4C12 1.6 12.6 1.1 13.4 1.2', stroke: col('accent'), 'stroke-width': 1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-deco' }],
  ]
}
