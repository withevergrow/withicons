// forge/hand/kawaii/lasso.mjs: a cowboy rope lasso: a wide peach rope loop with twist ticks, a wrapped honda knot where the
// loop closes, and a long wavy tail with a frayed end (replaces a thin selection loop with a cursor tail).
import { heartD } from '../../styles/_kawaii-face.mjs'
const ROPE = 'var(--with-kawaii-fill-2, #FF9A66)'
const WRAP = 'var(--with-kawaii-fill-1, #FF6FA5)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const ACCENT = 'var(--with-kawaii-accent, #FF5C9A)'
const r2 = v => Math.round(v * 100) / 100

const CX = 12.5, CY = 7.6, RX = 8.3, RY = 5
const LOOP = `M${CX - RX} ${CY}a${RX} ${RY} 0 1 0 ${2 * RX} 0a${RX} ${RY} 0 1 0 ${-2 * RX} 0Z`
const TAIL = 'M9.3 12.4C7.4 14.2 7.8 16.4 10.4 17C13 17.6 15.8 17.4 16.8 19.4'

// twist ticks: short slanted strokes across the rope band, evenly spaced around the loop
function ticks() {
  let d = ''
  const n = 13
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n * Math.PI * 2
    if (t > 1.6 && t < 2.5) continue // keep the knot clear
    const x = CX + RX * Math.cos(t), y = CY + RY * Math.sin(t)
    let tx = -RX * Math.sin(t), ty = RY * Math.cos(t)
    const l = Math.hypot(tx, ty); tx /= l; ty /= l
    const ax = ty * 0.7 - tx * 0.45, ay = -tx * 0.7 - ty * 0.45
    d += `M${r2(x - ax)} ${r2(y - ay)}L${r2(x + ax)} ${r2(y + ay)}`
  }
  return d
}

export default function render() {
  return [
    ['path', { d: LOOP + TAIL, 'stroke-width': 3.6, class: 'wm-k' }],
    ['path', { d: LOOP + TAIL, stroke: ROPE, 'stroke-width': 1.8 }],
    ['path', { d: ticks() + 'M8.3 14.6L9.5 15.3M12.4 16.9L13.2 17.9', stroke: 'currentColor', 'stroke-width': 0.6 }],
    ['path', { d: 'M8.3 4.4Q10.2 3.6 12.4 3.5', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M8.3 11.1L9.6 10.6Q10.4 10.4 10.7 11.2L11.1 12.4Q11.3 13.2 10.6 13.4L9.3 13.9Q8.5 14.1 8.2 13.3L7.8 12.1Q7.6 11.3 8.3 11.1Z', fill: WRAP, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M17.3 20.6L17.2 22M17.9 20.3L19 21.3M16.6 20.5L15.7 21.5', 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: heartD(20.5, 15.2, 1.5), fill: ACCENT, stroke: 'none', class: 'wm-deco' }],
  ]
}
