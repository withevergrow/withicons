// forge/hand/suite/clover.mjs — a four-leaf clover: four separate heart-shaped leaves meeting at the centre with light midribs
// and a violet stem curving out between the lower leaves; the generated drawing merged the leaves into a lumpy cross.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'clover'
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

// one heart leaf pointing at the centre (12, 11), turned in quarter steps (pairs only: M/C/Z)
const HEART = 'M12 10.1C9.75 8.75 7.75 7.25 8 5C8.25 2.75 11 2.5 12 4.5C13 2.5 15.75 2.75 16 5C16.25 7.25 14.25 8.75 12 10.1Z'
const RIB = 'M12 9L12 5.75'
const turn = (d, k) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => {
  let dx = (+x - 12) * 1.12, dy = (+y - 11) * 1.12
  for (let i = 0; i < k; i++) [dx, dy] = [-dy, dx]
  return `${Math.round((12 + dx) * 100) / 100} ${Math.round((11 + dy) * 100) / 100}`
})
const LEAVES = [0, 1, 2, 3].map(k => turn(HEART, k)).join('')
const RIBS = [0, 1, 2, 3].map(k => turn(RIB, k)).join('')

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4, 3, 20, 19)]],
    ['path', { d: 'M12 11C14.5 13.5 16 16.5 16.75 21', stroke: col('c2'), 'stroke-width': 1.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: down(LEAVES, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: LEAVES, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: LEAVES, fill: url(1), class: 'wm-k' }],
    ['path', { d: RIBS, stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 11, r: 0.9, fill: col('c2'), class: 'wm-k' }],
  ]
}
