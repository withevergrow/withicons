// forge/hand/suite/sky-lantern.mjs — a sky lantern: a rounded paper body, wide at the top and narrowing to a violet rim, glowing light around a little orange flame burning inside just above its open bottom, with light rib seams and a thin string loop on top; the generated drawing was a hexagon with a cross that read as a bin or a gift.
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

const NAME = 'sky-lantern'

const BODY = 'M12 4.2C16.2 4.2 18.8 5.6 18.8 8.8C18.8 11.8 17.6 14.6 16.2 16.6H7.8C6.4 14.6 5.2 11.8 5.2 8.8C5.2 5.6 7.8 4.2 12 4.2Z'
const RIM = 'M7.6 16H16.4A.9 .9 0 0 1 17.3 16.9V17.1A.9 .9 0 0 1 16.4 18H7.6A.9 .9 0 0 1 6.7 17.1V16.9A.9 .9 0 0 1 7.6 16Z'
const FLAME = 'M12 9.8C13.7 11.4 14.4 12.7 14.4 13.7C14.4 15 13.3 15.9 12 15.9C10.7 15.9 9.6 15 9.6 13.7C9.6 12.7 10.3 11.4 12 9.8Z'

// the whole drawing sits 1.2 lower to centre it on the grid
const DY = 1.2
const lower = n => {
  const [tag, a, kids] = n
  const b = { ...a }
  if (b.d) b.d = down(b.d, DY)
  for (const k of ['cy', 'y1', 'y2']) if (b[k] != null) b[k] = r2(b[k] + DY)
  return kids ? [tag, b, kids.map(lower)] : [tag, b]
}

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'), lipG(1, 'c2'),
      sheenG(2, 5.2, 4.2, 18.8, 16.6),
      // the warm glow rising from the flame
      ['radialGradient', { id: id(3), cx: 12, cy: 14.6, r: 6.2, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'tint', 0.95), stop(0.45, 'tint', 0.55), stop(1, 'tint', 0)]],
    ]],
    // string loop
    ['path', { d: 'M12 4.4V2.9', stroke: col('c2'), 'stroke-width': 1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 12, cy: 2.3, r: 0.8, stroke: col('c2'), 'stroke-width': 0.8, fill: 'none', class: 'wm-k' }],
    ['path', { d: down(BODY), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(3), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M9.2 5.2C8.4 7.4 8.2 9.4 8.4 11M14.8 5.2C15.6 7.4 15.8 9.4 15.6 11', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', fill: 'none', 'stroke-opacity': 0.6, class: 'wm-k' }],
    // the flame (sways)
    ['path', { d: FLAME, fill: col('accent'), class: 'wm-a' }],
    ['path', { d: 'M12 12.6C12.8 13.4 13.1 14 13.1 14.4C13.1 15 12.6 15.4 12 15.4C11.4 15.4 10.9 15 10.9 14.4C10.9 14 11.2 13.4 12 12.6Z', fill: col('shine'), 'fill-opacity': 0.8, class: 'wm-a' }],
    ['path', { d: down(RIM), fill: url(1), class: 'wm-shadow' }],
    ['path', { d: RIM, fill: col('c2'), class: 'wm-k' }],
  ].map(lower)
}
