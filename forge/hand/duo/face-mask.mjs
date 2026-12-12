// forge/hand/duo/face-mask.mjs: a surgical face mask: a wide tinted rounded body with a soft nose and chin curve, two horizontal pleats and two clear accent ear loops.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M7 6.75 Q12 5.5 17 6.75 A1.75 1.75 0 0 1 18.5 8.5 V15.25 A1.75 1.75 0 0 1 17.25 17 Q12 18.75 6.75 17 A1.75 1.75 0 0 1 5.5 15.25 V8.5 A1.75 1.75 0 0 1 7 6.75 Z'
const LOOPS = 'M5.5 8.75 C3 8.75 2 10 2 12 C2 14 3 15.25 5.5 15.25 M18.5 8.75 C21 8.75 22 10 22 12 C22 14 21 15.25 18.5 15.25'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: LOOPS, stroke: ACC }],
    ['path', { d: BODY }],
    ['path', { d: 'M8.5 10.25 H15.5 M8.5 13.75 H15.5' }],
  ]
}
