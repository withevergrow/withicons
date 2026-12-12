// forge/hand/duo/egg-fried.mjs: a fried egg seen from above: a wavy, irregular tinted white with a round yolk set off-centre (up and left) and a small shine arc on the yolk.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const WHITE = 'M12.25 4.75 C13.25 4.75 14.5 4.25 15.5 4.75 C16.5 5 17.5 5.75 18.25 6.75 C19 7.5 19.25 8.5 19.75 9.5 C20.5 10.5 21.5 11.75 21.5 13 C21.5 14 20.75 15.5 20 16.25 C19.25 17.25 18 17.75 17 18.25 C16 19 15 20 14 20 C13 20.25 11.75 19.75 10.5 19.5 C9.5 19.25 9 18.5 8 17.75 C7 17.25 5.5 17 4.75 16.25 C4 15.5 3.5 14 3.5 13 C3.5 11.75 4 10.5 4.25 9.5 C4.75 8.25 4.75 6.75 5.5 6 C6.25 5.25 7.75 4.75 9 4.5 C10 4.5 11.25 4.75 12.25 4.75 Z'
const YOLK = 'M14.25 10.75 A3.75 3.75 0 1 1 6.75 10.75 A3.75 3.75 0 1 1 14.25 10.75 Z'
export default function render() {
  return [
    ['path', { d: WHITE, ...TONE, class: 'wm-k' }],
    ['path', { d: YOLK, ...TONE, class: 'wm-a' }],
    ['path', { d: WHITE, class: 'wm-k' }],
    ['path', { d: YOLK, stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M8.75 10.25 A1.75 1.75 0 0 1 10.25 8.75', stroke: ACC, class: 'wm-a' }],
  ]
}
