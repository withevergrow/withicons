// forge/hand/duo/tram-front.mjs: a tram seen from the front: an overhead wire touched by a diamond pantograph standing on the roof, a tall tinted body with a wide accent windshield, two headlights and two wheels.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M9 7.5 H15 A3 3 0 0 1 18 10.5 V17.5 A2 2 0 0 1 16 19.5 H8 A2 2 0 0 1 6 17.5 V10.5 A3 3 0 0 1 9 7.5 Z'
const SCREEN = 'M8.75 9.75 H15.25 A0.75 0.75 0 0 1 16 10.5 V12.75 A0.75 0.75 0 0 1 15.25 13.5 H8.75 A0.75 0.75 0 0 1 8 12.75 V10.5 A0.75 0.75 0 0 1 8.75 9.75 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE, class: 'wm-k' }],
    ['path', { d: SCREEN, stroke: ACC, class: 'wm-k' }],
    ['path', { d: 'M3 2.5 H21', class: 'wm-k' }],
    ['path', { d: 'M12 2.5 L10 5 L12 7.5 L14 5 Z', class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: 'M9 16.5 H9.5 M14.5 16.5 H15', class: 'wm-k' }],
    ['path', { d: 'M8.5 19.5 L7.25 21.5 M15.5 19.5 L16.75 21.5', class: 'wm-k' }],
  ]
}
