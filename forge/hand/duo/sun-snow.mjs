// forge/hand/duo/sun-snow.mjs: sunny with snow: a small tinted sun with short rays upper-left and a larger snowflake lower-right, kept clear of each other.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = (n) => Math.round(n * 100) / 100
const SUN = 'M10 7.5 A2.5 2.5 0 1 1 5 7.5 A2.5 2.5 0 1 1 10 7.5 Z'
// seven short rays; the one facing the flake is left out
const RAYS = [0, 45, 90, 180, 225, 270, 315].map((a) => {
  const t = (a - 90) * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  return `M${r2(7.5 + c * 4.5)} ${r2(7.5 + s * 4.5)} L${r2(7.5 + c * 5.75)} ${r2(7.5 + s * 5.75)}`
}).join(' ')
const O = [16.5, 16.25], R = 5.25
const flake = () => {
  let d = ''
  for (let i = 0; i < 6; i++) {
    const t = (i * 60 - 90) * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
    const q = (l, w) => `${r2(O[0] + c * l - s * w)} ${r2(O[1] + s * l + c * w)}`
    d += `M${q(0, 0)} L${q(R - 1.1, 0)} L${q(R, -1.1)} M${q(R - 1.1, 0)} L${q(R, 1.1)} `
  }
  return d.trim()
}
export default function render() {
  return [
    ['path', { d: SUN, ...TONE, class: 'wm-k' }],
    ['path', { d: SUN, class: 'wm-k' }],
    ['path', { d: RAYS, stroke: ACC, class: 'wm-k' }],
    ['path', { d: flake(), class: 'wm-a' }],
  ]
}
