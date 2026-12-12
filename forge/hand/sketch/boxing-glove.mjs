// forge/hand/sketch/boxing-glove.mjs — one bulbous glove with the thumb drawn as an attached curl on its left, a cuff
// band below with a lace line, all one continuous outline instead of a floating thumb pill and a separate box.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
const GLOVE = 'M8 15.5C5.4 15 4.3 12.5 4.8 10.4C5.2 8.7 6.6 8.1 7.8 8.9' +
  'C7.9 4.9 10.3 2.5 13.7 2.5C17.4 2.5 19.6 5 19.5 8.6L19.4 12.6C19.3 14.6 18.1 15.6 16.6 15.6'
const CUFF = 'M7.7 15.6Q12.2 15.4 16.8 15.6Q17.1 18.4 16.9 20.6Q16.8 21.5 15.6 21.5Q12.2 21.65 8.8 21.5Q7.6 21.45 7.6 20.5Q7.5 18.2 7.7 15.6' +
  'M7.75 17.6Q12.2 17.45 16.9 17.6'
const LACE = 'M11.6 19L12.8 20.1M12.8 19L11.6 20.1'
const THUMB = 'M7.8 8.9C9.7 9.9 11 11.7 10.8 13.3C10.7 14.3 10.1 14.9 9.2 15.1'
const BODY = GLOVE + CUFF
export default function render() {
  return [
    ['path', { d: 'M15.9 10.4L18 8.3M15.8 13.1L18.3 10.6', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY + LACE, class: 'wm-k' }],
    ['path', { d: THUMB, class: 'wm-a' }],
  ]
}
