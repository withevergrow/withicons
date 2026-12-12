// forge/hand/line/teddy-bear.mjs — a teddy bear front on: round head with two round ears, eyes and nose, a round
// tummy with a small heart, and four short stub limbs spaced clear of each other (was a cluttered head over a heart).
const f = n => Math.round(n * 100) / 100
// arc of circle (cx,cy,r) that lies outside circle (ox,oy,or)
function outside(cx, cy, r, ox, oy, or) {
  const dx = ox - cx, dy = oy - cy, d = Math.hypot(dx, dy)
  const a = (r * r - or * or + d * d) / (2 * d), h = Math.sqrt(r * r - a * a)
  const mx = cx + dx * a / d, my = cy + dy * a / d
  const p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d]
  return `M${f(p1[0])} ${f(p1[1])}A${r} ${r} 0 1 0 ${f(p2[0])} ${f(p2[1])}`
}
// a rounded stub sticking out of circle (cx,cy,r) at angle deg
function stub(cx, cy, r, deg, len, hw) {
  const t = deg * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), vx = -uy, vy = ux
  const b = Math.asin(hw / r), a1 = t - b, a2 = t + b
  const s1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)], s2 = [cx + r * Math.cos(a2), cy + r * Math.sin(a2)]
  const e = r * Math.cos(b) + len
  const q1 = [cx + ux * e - vx * hw, cy + uy * e - vy * hw], q2 = [cx + ux * e + vx * hw, cy + uy * e + vy * hw]
  return `M${f(s1[0])} ${f(s1[1])}L${f(q1[0])} ${f(q1[1])}A${hw} ${hw} 0 0 1 ${f(q2[0])} ${f(q2[1])}L${f(s2[0])} ${f(s2[1])}`
}
export default function render() {
  const H = [12, 7, 4.25], B = [12, 15.25, 4.75]
  return [
    ['circle', { cx: H[0], cy: H[1], r: H[2], class: 'wm-k' }],
    ['path', { d: outside(8.25, 3.75, 1.75, ...H) + outside(15.75, 3.75, 1.75, ...H), class: 'wm-k' }],
    ['path', { d: outside(B[0], B[1], B[2], ...H), class: 'wm-k' }],
    ['path', { d: [stub(...B, 180, 1, 1.25), stub(...B, 0, 1, 1.25), stub(...B, 115, 0.75, 1.25), stub(...B, 65, 0.75, 1.25)].join(''), class: 'wm-k' }],
    ['circle', { cx: 10.4, cy: 6.5, r: 0.8, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 13.6, cy: 6.5, r: 0.8, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 12, cy: 8.85, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M12 18C12 18 9.75 16.75 9.75 15.25C9.75 14.5 10.25 14 11 14C11.5 14 11.75 14.25 12 14.75C12.25 14.25 12.5 14 13 14C13.75 14 14.25 14.5 14.25 15.25C14.25 16.75 12 18 12 18Z', class: 'wm-a' }],
  ]
}
