// forge/hand/kawaii/signal-zero.mjs: four ascending signal bars drawn as pale, empty outlines (no bar is filled), with a
// pink round badge holding a white x in the empty top-left corner: no signal.
const EMPTY = 'var(--with-kawaii-fill-5, #5AB4FF)'
const BADGE = 'var(--with-kawaii-fill-1, #FF5C6C)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const bar = (x, y) => `M${x + 1.1} ${y}H${r(x + 2.1)}Q${r(x + 3.2)} ${y} ${r(x + 3.2)} ${r(y + 1.1)}V19.5Q${r(x + 3.2)} 20.6 ${r(x + 2.1)} 20.6H${r(x + 1.1)}Q${x} 20.6 ${x} 19.5V${r(y + 1.1)}Q${x} ${y} ${r(x + 1.1)} ${y}Z`

const BARS = bar(2.6, 16.4) + bar(7.8, 12.6) + bar(13, 8.6) + bar(18.2, 4.4)

export default function render() {
  return [
    ['path', { d: BARS, fill: EMPTY, 'fill-opacity': 0.22, stroke: 'none' }],
    ['path', { d: BARS, 'stroke-width': 1.2, 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: disc(6.2, 6.4, 3.4), fill: BADGE, 'fill-opacity': 0.85, stroke: 'none', class: 'wm-s' }],
    ['path', { d: disc(6.2, 6.4, 3.4), 'stroke-width': 1.6, class: 'wm-s' }],
    ['path', { d: 'M5 5.2L7.4 7.6M7.4 5.2L5 7.6', stroke: SHINE, 'stroke-width': 1.3, class: 'wm-s' }],
  ]
}
