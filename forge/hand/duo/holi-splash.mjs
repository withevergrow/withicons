// forge/hand/duo/holi-splash.mjs: a bold Holi colour splat, a tinted core with six round-tipped lobes, an accent swirl of powder inside and three clean droplets flying off.
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// lobes: [angle deg, neck radius, half-width deg]
const LOBES = [[-95, 6.2, 15], [-32, 5.4, 19], [22, 6.7, 13], [90, 5.6, 19], [148, 6.5, 14], [208, 5.2, 18]]
function splat(cx, cy) {
  const pt = (deg, r) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)]
  let d = ''
  LOBES.forEach(([a, rn, w], i) => {
    const L = pt(a - w, rn), R = pt(a + w, rn)
    const chord = Math.hypot(R[0] - L[0], R[1] - L[1]), rl = (chord / 2) * 1.12
    d += (i === 0 ? `M${f(L[0])} ${f(L[1])}` : '') + ` A${f(rl)} ${f(rl)} 0 1 1 ${f(R[0])} ${f(R[1])}`
    const [na, nrn, nw] = LOBES[(i + 1) % LOBES.length]
    const N = pt(na - nw, nrn)
    d += ` A1.9 1.9 0 0 0 ${f(N[0])} ${f(N[1])}`
  })
  return d + ' Z'
}
const BODY = splat(11.75, 12.5)
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: 'M8.5 12.25 A3.25 3.25 0 0 1 11.5 9', stroke: ACC, class: 'wm-a' }],
    ['circle', { cx: 20.75, cy: 3.5, r: 1.3, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['circle', { cx: 21, cy: 20, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['circle', { cx: 3, cy: 3.75, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
  ]
}
