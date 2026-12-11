// forge/hand/solid/nutcracker.mjs — solid nutcracker soldier figure: a tall bearskin hat, a square face with two eyes over a wide jaw slot, a jacket with two buttons over split legs, and both arms hanging free at the sides.
const r = n => Math.round(n * 100) / 100
const ring = (cx, cy, rr) => `M${r(cx - rr)} ${r(cy)}A${rr} ${rr} 0 1 0 ${r(cx + rr)} ${r(cy)}A${rr} ${rr} 0 1 0 ${r(cx - rr)} ${r(cy)}Z`
export default function render() {
  return [
    ['path', { d: 'M8.5 6.75V3.5Q8.5 1.5 10.5 1.5H13.5Q15.5 1.5 15.5 3.5V6.75Q15.5 7.25 15 7.25H9Q8.5 7.25 8.5 6.75Z', class: 'wm-k' }],
    ['path', {
      d: 'M10 8.25H14Q15 8.25 15 9.25V12Q15 13 14 13H10Q9 13 9 12V9.25Q9 8.25 10 8.25Z' +
        ring(10.75, 9.85, 0.75) + ring(13.25, 9.85, 0.75) +
        'M10.25 11H13.75Q14 11 14 11.25V11.75Q14 12 13.75 12H10.25Q10 12 10 11.75V11.25Q10 11 10.25 11Z',
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
    ['path', {
      d: 'M10 14H14Q15.25 14 15.25 15.25V22H12.6V19.5H11.4V22H8.75V15.25Q8.75 14 10 14Z' + ring(12, 15.85, 0.65) + ring(12, 17.85, 0.65),
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
    ['path', { d: 'M6.6 14.25H7.75V18.5Q7.75 19.25 7 19.25Q6.25 19.25 6.25 18.5V14.6Q6.25 14.25 6.6 14.25Z' +
      'M17.4 14.25H16.25V18.5Q16.25 19.25 17 19.25Q17.75 19.25 17.75 18.5V14.6Q17.75 14.25 17.4 14.25Z', class: 'wm-k' }],
  ]
}
