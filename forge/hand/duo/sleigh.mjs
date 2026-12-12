// forge/hand/duo/sleigh.mjs: Santa's sleigh in profile: a closed tinted body with a high scrolled back and a curved front, on two struts over a flat accent runner that curls up at the front.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M3.5 14 V6.25 C3.5 5 4.5 4 5.75 4 C7 4 8 5 8 6.25 V10.25 H13.75 C15.5 10.25 16.5 7.75 19 7.75 C20.25 7.75 21 8.5 21 9.5 C21 10.5 20.25 11 19.25 11.25 C17.5 11.75 17.75 16 14 16 H5.5 C4.25 16 3.5 15.25 3.5 14 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: 'M2.5 19.75 H17.5 C19.75 19.75 21.25 18.5 21.25 16.75 C21.25 15.75 20.5 15.25 19.75 15.5', stroke: ACC, class: 'wm-a' }],
    ['path', { d: BODY }],
    ['path', { d: 'M7 16 V19.75 M14 16 V19.75', class: 'wm-a' }],
  ]
}
