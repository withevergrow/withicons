// forge/hand/line/hand-grab.mjs — a grabbing fist seen from the front: four curled fingers side by side, the thumb
// wrapped across them and a wrist cuff below (was a fist of fingertip bumps that read as a mitten or glove).
export default function render() {
  return [
    ['path', { d: 'M6 11.5V7.5A1.5 1.5 0 0 1 9 7.5A1.5 1.5 0 0 1 12 7.5A1.5 1.5 0 0 1 15 7.5A1.5 1.5 0 0 1 18 7.5V14C18 16.5 16.25 18 14 18H10C7.75 18 6 16.5 6 14V11.5H13.5C14.75 11.5 15.25 12.5 15 13.25C14.75 14 14.25 14.5 13.25 14.5H10.5', class: 'wm-k' }],
    ['path', { d: 'M9 7.5V9.5M12 7.5V9.5M15 7.5V11.5', class: 'wm-k' }],
    ['path', { d: 'M8 18V21H16V18', class: 'wm-k' }],
  ]
}
