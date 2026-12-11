// forge/hand/duo/weight.mjs: a kettlebell: a round tinted bell on a flat base with a thick arched handle (tinted band with an open grip hole) and an accent shine on the bell.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BELL = 'M8 21.5 H16 C17.75 20.25 18.5 18.25 18.5 16 A6.5 6.5 0 0 0 5.5 16 C5.5 18.25 6.25 20.25 8 21.5 Z'
const HANDLE_OUT = 'M6.75 12.75 C4.75 9 4.75 2.5 12 2.5 C19.25 2.5 19.25 9 17.25 12.75'
const HANDLE_IN = 'M9 10 C7.75 7 8.75 5 12 5 C15.25 5 16.25 7 15 10'
export default function render() {
  return [
    ['path', { d: `${HANDLE_OUT} Z ${HANDLE_IN} Z`, ...TINT, 'fill-rule': 'evenodd' }],
    ['path', { d: BELL, ...TINT }],
    ['path', { d: HANDLE_OUT }],
    ['path', { d: HANDLE_IN }],
    ['path', { d: BELL }],
    ['path', { d: 'M8.25 16.75 A4 4 0 0 1 10.25 13.25', stroke: ACC, class: 'wm-shine' }],
  ]
}
