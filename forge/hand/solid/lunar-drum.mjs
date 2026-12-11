// forge/hand/solid/lunar-drum.mjs — solid festival drum: a clear elliptical drum head set apart from a barrel body ringed with two rows of stud holes, and a drumstick resting above, detached.
const r = n => Math.round(n * 100) / 100
const ring = (cx, cy, rr) => `M${r(cx - rr)} ${r(cy)}A${rr} ${rr} 0 1 0 ${r(cx + rr)} ${r(cy)}A${rr} ${rr} 0 1 0 ${r(cx - rr)} ${r(cy)}Z`
const ey = x => 2.75 * Math.sqrt(1 - ((x - 11) / 7.5) ** 2)
export default function render() {
  let studs = ''
  for (const x of [6, 8.5, 11, 13.5, 16]) studs += ring(x, 11.25 + ey(x) + 1.75, 0.7) + ring(x, 19 + ey(x) - 1.75, 0.7)
  return [
    ['ellipse', { cx: 11, cy: 10, rx: 7.5, ry: 2.75, class: 'wm-k' }],
    ['path', {
      d: 'M3.5 11.25C2.75 14 2.75 16.5 3.5 19A7.5 2.75 0 0 0 18.5 19C19.25 16.5 19.25 14 18.5 11.25A7.5 2.75 0 0 1 3.5 11.25Z' + studs,
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
    ['path', { d: 'M15.75 4.25L20.5 1.75', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['circle', { cx: 14.75, cy: 4.75, r: 1.4, class: 'wm-a' }],
  ]
}
