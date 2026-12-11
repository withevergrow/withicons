// forge/hand/suite/sleigh.mjs — Santa's sleigh facing right: a blue body with a tall rounded seat back, a low seat and a front that sweeps up into a scroll, standing on struts over a violet runner that curls up at the front, a violet sack of gifts with an orange present on the seat; the generated drawing was a bench that read as a sofa.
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

const NAME = 'sleigh'

const BODY = 'M2.6 6.6C2.6 5.4 3.5 4.6 4.6 4.6C5.7 4.6 6.6 5.4 6.6 6.6V11.2H15.4C16.6 11.2 17.2 10.4 17.6 9.2C18.1 7.8 19.2 7 20.4 7.2C21.5 7.4 21.9 8.6 21.2 9.4C20.6 10 19.9 9.6 19.9 9C19.8 10.8 19.4 13.4 17.6 15.4C16.8 16.3 15.6 16.8 14.4 16.8H4.6C3.5 16.8 2.6 15.9 2.6 14.8Z'
const SACK = 'M8.6 11.2C7.8 9.6 8.2 7.6 9.6 6.6L9.2 5.4C9.1 5 9.4 4.7 9.8 4.8L11.2 5.2L12.6 4.8C13 4.7 13.3 5 13.2 5.4L12.8 6.6C14.2 7.6 14.6 9.6 13.8 11.2Z'
const GIFT = 'M13.4 8.4H16.4V11.2H13.4Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(2, 2.6, 4.6, 21.8, 16.8), sheenG(3, 7.8, 4.6, 14.6, 11.2)]],
    // runner and struts
    ['path', { d: 'M5.6 16.6V19.4M14.8 16.6V19.4', stroke: col('c2'), 'stroke-width': 1.4, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: 'M2 19.6H18.4C20.4 19.6 21.8 18.4 21.8 16.8C21.8 15.8 21 15.2 20.2 15.4', stroke: col('c2'), 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    // gifts on the seat
    ['path', { d: SACK, fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: SACK, fill: url(3), class: 'wm-a' }],
    ['path', { d: 'M9.8 6.5H12.6', stroke: col('accent'), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: GIFT, fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: 'M14.9 8.4V11.2M13.4 9.6H16.4', stroke: col('shine'), 'stroke-width': 0.6, 'stroke-opacity': 0.85, class: 'wm-s' }],
    // body
    ['path', { d: down(BODY), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M5 13.8H16', stroke: col('edge'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
  ]
}
