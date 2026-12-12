// forge/hand/line/signal-zero.mjs — no signal: the four bar slots of the signal set drawn as dotted columns at the bars'
// x positions and heights, every slot empty (replaces the four lone dots that read as an ellipsis).
const f = n => Math.round(n * 100) / 100
const col = (x, top, gaps) => {
  let d = ''
  for (let i = 0; i <= gaps; i++) d += `M${x} ${f(19.5 - (19.5 - top) * i / gaps)}H${x + 0.01}`
  return d
}
export default function render() {
  return [
    ['path', { d: col(4.5, 16.5, 1), class: 'wm-k' }],
    ['path', { d: col(9.5, 12.5, 3), class: 'wm-k' }],
    ['path', { d: col(14.5, 8.5, 4), class: 'wm-k' }],
    ['path', { d: col(19.5, 4.5, 5), class: 'wm-k' }],
  ]
}
