// forge/hand/duo/signal-zero.mjs: no signal: four ascending bar slots shown as faint tinted outlines, with only a small solid dot at the foot of the first bar.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const bar = (x, top) => `M${x - 0.5} ${top} H${x + 0.5} A1 1 0 0 1 ${x + 1.5} ${top + 1} V19.5 A1 1 0 0 1 ${x + 0.5} 20.5 H${x - 0.5} A1 1 0 0 1 ${x - 1.5} 19.5 V${top + 1} A1 1 0 0 1 ${x - 0.5} ${top} Z`
const BARS = [bar(4.5, 15.5), bar(9.5, 11.5), bar(14.5, 7.5), bar(19.5, 3.5)].join(' ')
export default function render() {
  return [
    ['path', { d: BARS, ...TONE, class: 'wm-k' }],
    ['path', { d: BARS, 'stroke-opacity': '0.35', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M4.5 19.25 V19.5', 'stroke-width': 2.75, class: 'wm-a' }],
  ]
}
