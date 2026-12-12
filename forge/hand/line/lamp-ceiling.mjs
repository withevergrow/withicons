// forge/hand/line/lamp-ceiling.mjs — a pendant ceiling lamp: canopy and cord, a dome shade, the bulb showing in the gap
// under it and three short rays close below (replaces the broad thin rays that read as a sprinkler).
export default function render() {
  const ray = (deg, r0, r1) => {
    const a = deg * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), f = n => Math.round(n * 100) / 100
    return `M${f(12 + s * r0)} ${f(14.5 + c * r0)}L${f(12 + s * r1)} ${f(14.5 + c * r1)}`
  }
  return [
    ['path', { d: 'M9.5 2.5H14.5M12 2.5V7.5', class: 'wm-k' }],
    ['path', { d: 'M4.5 14.5C4.5 10.5 7.75 7.5 12 7.5C16.25 7.5 19.5 10.5 19.5 14.5Z', class: 'wm-k' }],
    ['path', { d: 'M9.75 14.5A2.25 2.25 0 0 0 14.25 14.5', class: 'wm-a' }],
    ['path', { d: ray(0, 4.5, 6.75) + ray(42, 4.5, 6.5) + ray(-42, 4.5, 6.5), class: 'wm-a' }],
  ]
}
