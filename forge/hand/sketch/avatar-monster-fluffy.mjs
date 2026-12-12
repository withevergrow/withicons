// forge/hand/sketch/avatar-monster-fluffy.mjs: a fluffy monster in pencil: a soft dome of scalloped fur with a few
// big rounded tufts, two round eyes and one small open mouth with two little teeth; hachure only low on the right.
const R = v => Math.round(v * 100) / 100
const CX = 12, CY = 12.6, RX = 8.4, RY = 8.6
const pt = (a, s) => `${R(CX + RX * s * Math.cos(a))} ${R(CY + RY * s * Math.sin(a))}`
export default function render() {
  const n = 11, a0 = -Math.PI / 2 + 0.12
  let fur = `M${pt(a0, 0.94)}`
  for (let k = 0; k < n; k++) {
    const a = a0 + (k / n) * 2 * Math.PI, b = a0 + ((k + 1) / n) * 2 * Math.PI, m = (a + b) / 2
    fur += `Q${pt(m, 1.14)} ${pt(b, 0.94)}`
  }
  return [
    ['path', { d: 'M15.2 19.2l2.6-2.4M17.4 17.2l1.3-1.2', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: fur + 'Z', class: 'wm-k' }],
    ['path', { d: 'M9.2 8.1a1.8 1.8 0 1 0 0.01 0ZM14.8 8.1a1.8 1.8 0 1 0 0.01 0Z', class: 'wm-a' }],
    ['path', { d: 'M9.5 10l.01 0M15.1 10l.01 0', 'stroke-width': 1.7, class: 'wm-a' }],
    ['path', { d: 'M9.6 14.4Q12 14.2 14.4 14.4Q14.2 17.2 12 17.2Q9.8 17.2 9.6 14.4ZM11.2 14.4L11.3 15.3M12.8 14.4L12.7 15.3', class: 'wm-s' }],
  ]
}
