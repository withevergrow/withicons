// forge/hand/duo/ant.mjs: an ant seen from above, walking to the top right: three tinted body segments of falling size (abdomen, thorax, head), three clean legs a side from the thorax and two elbowed accent antennae.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r }
// drawn upright (head up, axis x = 12), then turned 45 degrees clockwise about the centre and shifted onto the grid
const DX = -0.75, DY = 1.5, K = Math.SQRT1_2
const P = ([x, y]) => [12 + DX + (x - 12) * K - (y - 12) * K, 12 + DY + (x - 12) * K + (y - 12) * K]
const f = p => { const q = P(p); return `${r2(q[0])} ${r2(q[1])}` }
const oval = (cx, cy, rx, ry) => `M${f([cx, cy - ry])} A${rx} ${ry} 45 1 1 ${f([cx, cy + ry])} A${rx} ${ry} 45 1 1 ${f([cx, cy - ry])} Z`
const line = pts => 'M' + pts.map(f).join(' L')
const mirror = pts => pts.map(([x, y]) => [24 - x, y])
const HEAD = oval(12, 4.5, 2.25, 2.25)
const THORAX = oval(12, 10, 1.75, 2.5)
const ABDOMEN = oval(12, 16.75, 2.75, 3.5)
const LEGS = [
  [[10.4, 8.75], [8, 7.25], [7, 5]],
  [[10.25, 10.25], [7, 10.75], [5.75, 12.75]],
  [[10.5, 11.75], [8, 14], [6.25, 17]],
]
const LEG_D = [...LEGS, ...LEGS.map(mirror)].map(line).join(' ')
const ANT = [[11, 2.5], [10, 1], [8.25, 0.75]]
const ANT_D = [ANT, mirror(ANT)].map(line).join(' ')
export default function render() {
  return [
    ['path', { d: ABDOMEN, ...TONE, class: 'wm-k' }],
    ['path', { d: THORAX, ...TONE, class: 'wm-k' }],
    ['path', { d: HEAD, ...TONE, class: 'wm-k' }],
    ['path', { d: ANT_D, stroke: ACC, class: 'wm-a' }],
    ['path', { d: LEG_D, class: 'wm-k' }],
    ['path', { d: ABDOMEN, class: 'wm-k' }],
    ['path', { d: THORAX, class: 'wm-k' }],
    ['path', { d: HEAD, class: 'wm-k' }],
  ]
}
