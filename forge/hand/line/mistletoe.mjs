// forge/hand/line/mistletoe.mjs — a hanging mistletoe sprig: a stem from the top, two pairs of oval leaves spreading from
// one node, and three open berries hanging clear below, replacing the leaf-and-berry clump that read as a generic herb.
const r2 = v => Math.round(v * 100) / 100
function leaf(x0, y0, x1, y1, w) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * w / 0.75, ny = dx / L * w / 0.75
  const a = [x0 + dx * 0.2, y0 + dy * 0.2], b = [x0 + dx * 0.75, y0 + dy * 0.75]
  const p = (q, s) => `${r2(q[0] + nx * s)} ${r2(q[1] + ny * s)}`
  return `M${x0} ${y0}C${p(a, 1)} ${p(b, 1)} ${x1} ${y1}C${p(b, -1)} ${p(a, -1)} ${x0} ${y0}Z`
}
export default function render() {
  return [
    ['path', { d: 'M12 2V14' }],
    ['path', { d: leaf(12, 7, 4.5, 4.25, 1.75) }],
    ['path', { d: leaf(12, 7, 19.5, 4.25, 1.75) }],
    ['path', { d: leaf(12, 11, 4.25, 15, 1.75) }],
    ['path', { d: leaf(12, 11, 19.75, 15, 1.75) }],
    ['circle', { cx: 12, cy: 15.75, r: 1.75, class: 'wm-s' }],
    ['circle', { cx: 9.75, cy: 19.75, r: 1.75, class: 'wm-s' }],
    ['circle', { cx: 14.25, cy: 19.75, r: 1.75, class: 'wm-s' }],
  ]
}
