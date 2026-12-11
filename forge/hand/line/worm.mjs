// forge/hand/line/worm.mjs — an earthworm as one S-curved tube: tail tip down on the left, a hump, a dip, and the
// rounded head raised on the right with an eye and ring segments (was a squiggle with a stray inner stroke).
const f = n => Math.round(n * 100) / 100
export default function render() {
  const dx = 1.25, dy = -0.5
  const X = x => f(x + dx), Y = y => f(y + dy), P = (x, y) => `${X(x)} ${Y(y)}`
  const body = `M${P(1.25, 15.5)}V${Y(13)}A5.75 5.75 0 0 1 ${P(12.75, 13)}A1.75 1.75 0 0 0 ${P(16.25, 13)}V${Y(8.5)}` +
    `A2 2 0 0 1 ${P(20.25, 8.5)}V${Y(13)}A5.75 5.75 0 0 1 ${P(8.75, 13)}A1.75 1.75 0 0 0 ${P(5.25, 13)}V${Y(15.5)}A2 2 0 0 1 ${P(1.25, 15.5)}Z`
  const tick = (cx, cy, a) => {
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
    return `M${P(cx + c * 1.75, cy + s * 1.75)}L${P(cx + c * 5.75, cy + s * 5.75)}`
  }
  return [
    ['path', { d: body, class: 'wm-k' }],
    ['path', { d: tick(7, 13, -125) + tick(7, 13, -55) + tick(14.5, 13, 90) + `M${P(16.25, 11)}H${X(20.25)}`, class: 'wm-k' }],
    ['circle', { cx: X(18.25), cy: Y(8.25), r: 0.75, fill: 'currentColor', stroke: 'none' }],
  ]
}
