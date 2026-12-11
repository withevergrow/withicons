// forge/hand/duo/avatar-monster-fluffy.mjs: a round fur-ball monster with nine big fur scallops, two solid eyes and an open mouth with two fangs, sized to stay clear at 16px.
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// scalloped outline: N bumps on a circle, each an arc bulging outward
function fur(cx, cy, r, n, rot) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = rot + (i * 2 * Math.PI) / n
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a)
    if (i === 0) d += `M${f(x)} ${f(y)}`
    else { const br = r * Math.sin(Math.PI / n) * 1.08; d += ` A${f(br)} ${f(br)} 0 0 1 ${f(x)} ${f(y)}` }
  }
  return d + ' Z'
}
const BODY = fur(12, 12.75, 7.6, 9, Math.PI / 2)
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['circle', { cx: 9.25, cy: 10.75, r: 1.3, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['circle', { cx: 14.75, cy: 10.75, r: 1.3, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M8.5 14 H15.5 C15.5 16.75 14 18.5 12 18.5 C10 18.5 8.5 16.75 8.5 14 Z', ...TINT }],
    ['path', { d: 'M8.5 14 H15.5 C15.5 16.75 14 18.5 12 18.5 C10 18.5 8.5 16.75 8.5 14 Z' }],
    ['path', { d: 'M9.75 14 L10.5 16 L11.25 14 Z M12.75 14 L13.5 16 L14.25 14 Z', fill: ACC, stroke: ACC, 'stroke-width': 1 }],
  ]
}
