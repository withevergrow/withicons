// forge/hand/line/champagne-toast.mjs — a champagne toast: two tall flutes tilted toward each other so their rims
// clink at the centre, each on a stem and foot, with three short sparks above; no crossing lines.
const f = n => Math.round(n * 100) / 100
function flute(cx, cy, a) {
  const c = Math.cos(a), s = Math.sin(a)
  const P = (x, y) => `${f(cx + x * c - y * s)} ${f(cy + x * s + y * c)}`
  return [
    `M${P(-2.25, 0)}L${P(2.25, 0)}C${P(2.25, 4)} ${P(1.5, 6.75)} ${P(0, 8)}C${P(-1.5, 6.75)} ${P(-2.25, 4)} ${P(-2.25, 0)}Z`,
    `M${P(0, 8)}L${P(0, 12.75)}M${P(-2.25, 12.75)}L${P(2.25, 12.75)}`,
  ]
}
export default function render() {
  const a = 0.33, L = flute(9.6, 7.25, a), R = flute(14.4, 7.25, -a)
  return [
    ['path', { d: L[0] }], ['path', { d: L[1] }],
    ['path', { d: R[0] }], ['path', { d: R[1] }],
    ['path', { d: 'M12 1.75V3.75M8.25 2.5L9.25 4M15.75 2.5L14.75 4', class: 'wm-s' }],
  ]
}
