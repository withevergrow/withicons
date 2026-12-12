// forge/hand/sketch/avatar-person-wheelchair.mjs: the accessibility pose in pencil: head, upright torso, arm on the
// rim, thigh along the seat, shin to the footrest; one big rear wheel ring below the seat and a small front caster.
const R = v => Math.round(v * 100) / 100
const ring = (cx, cy, r, a0, ph) => {
  const pts = []
  for (let i = 0; i <= 25; i++) {
    const t = i / 24, a = (a0 + t * 360) * Math.PI / 180
    const rr = r + 0.18 * Math.sin(3 * a + ph) + (t > 1 ? (t - 1) * 1.5 : 0)
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)])
  }
  let d = `M${R(pts[0][0])} ${R(pts[0][1])}`
  for (let i = 1; i < pts.length - 1; i++) d += `Q${R(pts[i][0])} ${R(pts[i][1])} ${R((pts[i][0] + pts[i + 1][0]) / 2)} ${R((pts[i][1] + pts[i + 1][1]) / 2)}`
  return d
}
export default function render() {
  return [
    ['path', { d: 'M10.6 20.2l2.3-2M12.3 18.1l1.2-1', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: 'M9.75 2.6a1.9 1.9 0 1 0 0.01 0Z', class: 'wm-k' }],
    // torso, thigh on the seat, shin to the footrest
    ['path', { d: 'M9.5 7Q9.6 9.6 9.7 12.1L15 12.1L16.6 17.4L18.9 17.4', class: 'wm-k' }],
    // arm reaching to the rim
    ['path', { d: 'M9.6 8.6L12.6 10.4', 'stroke-width': 1.1, class: 'wm-k' }],
    // big rear wheel and small caster
    ['path', { d: ring(9, 16.6, 4.6, -120, 0.4), class: 'wm-k' }],
    ['path', { d: 'M18.2 19.2a1.2 1.2 0 1 0 0.01 0Z', class: 'wm-k' }],
    ['path', { d: 'M17.9 17.4L18.1 18.9', 'stroke-width': 1.1, class: 'wm-k' }],
  ]
}
