// forge/hand/line/kalash.mjs — a puja kalash: a round-bellied pot with a narrow neck and a wide rim, a pointed coconut
// sitting in the mouth and four mango leaves fanning upward behind it like a crown (was a muddled leafy top).
const f = n => Math.round(n * 100) / 100
function leaf(bx, by, tx, ty, w) {
  const mx = (bx + tx) / 2, my = (by + ty) / 2, L = Math.hypot(tx - bx, ty - by)
  const nx = -(ty - by) / L * w, ny = (tx - bx) / L * w
  return `M${bx} ${by}Q${f(mx + nx)} ${f(my + ny)} ${tx} ${ty}Q${f(mx - nx)} ${f(my - ny)} ${bx} ${by}Z`
}
export default function render() {
  return [
    ['path', { d: 'M9.5 12C9.5 13 9 13.5 8 14C5.75 15 4.75 16.5 4.75 18C4.75 20.5 8 21.75 12 21.75C16 21.75 19.25 20.5 19.25 18C19.25 16.5 18.25 15 16 14C15 13.5 14.5 13 14.5 12', class: 'wm-k' }],
    ['path', { d: 'M7 12H17', class: 'wm-k' }],
    ['path', { d: 'M9.5 12C9.25 11.5 9 10.75 9 9.75C9 7.25 10.5 5.5 12 4.25C13.5 5.5 15 7.25 15 9.75C15 10.75 14.75 11.5 14.5 12' }],
    ['path', { d: leaf(9.25, 10, 3, 8, 1.25) + leaf(10, 7.5, 6.25, 2.5, 1.25) + leaf(14.75, 10, 21, 8, -1.25) + leaf(14, 7.5, 17.75, 2.5, -1.25), class: 'wm-a' }],
  ]
}
