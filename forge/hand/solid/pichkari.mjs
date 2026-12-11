// forge/hand/solid/pichkari.mjs — solid pichkari: a Holi water pump laid on the diagonal, T-handle and plunger rod behind a barrel with a collar slit, a tapered nozzle and three water droplets flying from its tip.
const r = n => Math.round(n * 100) / 100
const C = Math.cos(-32 * Math.PI / 180), S = Math.sin(-32 * Math.PI / 180)
// local frame: x runs along the pump towards the nozzle, y across it
const W = (x, y) => { const dx = x - 12, X = 12.75 + dx * C - y * S, Y = 12 + dx * S + y * C; return `${r(X)} ${r(Y)}` }
const poly = pts => 'M' + pts.map(p => W(p[0], p[1])).join('L') + 'Z'
// rounded rectangle in the local frame (corner radius q)
const rr = (x0, y0, x1, y1, q) => `M${W(x0 + q, y0)}L${W(x1 - q, y0)}A${q} ${q} 0 0 1 ${W(x1, y0 + q)}L${W(x1, y1 - q)}A${q} ${q} 0 0 1 ${W(x1 - q, y1)}L${W(x0 + q, y1)}A${q} ${q} 0 0 1 ${W(x0, y1 - q)}L${W(x0, y0 + q)}A${q} ${q} 0 0 1 ${W(x0 + q, y0)}Z`
// a droplet whose round end points away from the nozzle tip
function drop(a) {
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t)
  const cx = 19.25 + 3.6 * ux, cy = 3.6 * uy, rho = 1.1, dist = 2.2
  const tx = cx - ux * dist, ty = cy - uy * dist, al = Math.acos(rho / dist)
  const p = s => { const b = Math.atan2(-uy, -ux) + s * al; return [cx + rho * Math.cos(b), cy + rho * Math.sin(b)] }
  const p1 = p(1), p2 = p(-1)
  return `M${W(tx, ty)}L${W(p1[0], p1[1])}A${rho} ${rho} 0 1 1 ${W(p2[0], p2[1])}Z`
}
export default function render() {
  return [
    ['path', { d: rr(1.25, -3.25, 3.25, 3.25, 1) + poly([[3, -0.8], [6, -0.8], [6, 0.8], [3, 0.8]]), class: 'wm-k' }],
    ['path', {
      d: `M${W(6.25, -3)}L${W(14.5, -3)}L${W(16.25, -0.8)}L${W(19.25, -0.8)}L${W(19.25, 0.8)}L${W(16.25, 0.8)}L${W(14.5, 3)}L${W(6.25, 3)}A1 1 0 0 1 ${W(5.25, 2)}L${W(5.25, -2)}A1 1 0 0 1 ${W(6.25, -3)}Z` +
        rr(8, -1.75, 9.25, 1.75, 0.6) + rr(10.75, -1.75, 12, 1.75, 0.6),
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
    ['path', { d: drop(-45) + drop(0) + drop(45), class: 'wm-s' }],
  ]
}
