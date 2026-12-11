// forge/hand/line/fan.mjs — a desk fan: a grille ring round three broad oval blades swept like a pinwheel about a hub, on
// a neck and a domed base; replaces the trefoil-like blades and the tiny stand.
const f = n => Math.round(n * 100) / 100
const C = [12, 10]
function blade(t) {
  // an oval blade whose long axis is tilted 25 degrees off the radius, so the three read as swept fan blades
  const ax = t + 30 * Math.PI / 180, cr = 3.9
  const cx = C[0] + cr * Math.cos(t), cy = C[1] + cr * Math.sin(t)
  const rx = 3.1, ry = 2.1, ux = Math.cos(ax), uy = Math.sin(ax)
  const p1 = [cx + rx * ux, cy + rx * uy], p2 = [cx - rx * ux, cy - rx * uy]
  const deg = f(ax * 180 / Math.PI)
  return `M${f(p1[0])} ${f(p1[1])}A${rx} ${ry} ${deg} 1 1 ${f(p2[0])} ${f(p2[1])}A${rx} ${ry} ${deg} 1 1 ${f(p1[0])} ${f(p1[1])}Z`
}
export default function render() {
  const t0 = -Math.PI / 2
  return [
    ['circle', { cx: 12, cy: 10, r: 7.75, class: 'wm-k' }],
    ['path', { d: 'M12 17.75V19.5M7.5 21.5C7.5 20.25 9 19.5 12 19.5C15 19.5 16.5 20.25 16.5 21.5Z', class: 'wm-k' }],
    ['path', { d: [0, 1, 2].map(i => blade(t0 + i * 2 * Math.PI / 3)).join(''), class: 'wm-a' }],
    ['circle', { cx: 12, cy: 10, r: 1.4, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
