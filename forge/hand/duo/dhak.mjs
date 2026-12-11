// forge/hand/duo/dhak.mjs: a dhak: a big barrel drum lying on its side with a skin on the left end, one accent lacing zigzag around the body and two drumsticks crossed above it.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M5.5 10 C9.5 8.75 15.5 8.75 19.5 10 C21.5 12.5 21.5 18.5 19.5 21 C15.5 22.25 9.5 22.25 5.5 21 Z'
const SKIN = 'M5.5 10 A2.75 5.5 0 0 0 5.5 21 A2.75 5.5 0 0 0 5.5 10 Z'
const LACE = 'M8.5 9.5 L11 21.4 L13.5 9.1 L16 21.4 L18.5 9.75'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: SKIN, ...TONE }],
    ['path', { d: 'M5.5 10 C9.5 8.75 15.5 8.75 19.5 10 C21.5 12.5 21.5 18.5 19.5 21 C15.5 22.25 9.5 22.25 5.5 21' }],
    ['path', { d: SKIN }],
    ['path', { d: LACE, stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M8.5 2.5 L16.5 7 M17.5 2.5 L9.5 7' }],
  ]
}
