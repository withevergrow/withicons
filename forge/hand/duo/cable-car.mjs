// forge/hand/duo/cable-car.mjs: an aerial cable car: a diagonal cable running edge to edge, a grip wheel and a short hanger, and a tinted gondola cabin with a roof cap and a wide accent window in two panes.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const CABIN = 'M8.5 9.5 H15.5 A2.5 2.5 0 0 1 18 12 V18 A2.5 2.5 0 0 1 15.5 20.5 H8.5 A2.5 2.5 0 0 1 6 18 V12 A2.5 2.5 0 0 1 8.5 9.5 Z'
const WIN = 'M8.75 12 H15.25 A0.75 0.75 0 0 1 16 12.75 V14.75 A0.75 0.75 0 0 1 15.25 15.5 H8.75 A0.75 0.75 0 0 1 8 14.75 V12.75 A0.75 0.75 0 0 1 8.75 12 Z M12 12 V15.5'
export default function render() {
  return [
    ['path', { d: CABIN, ...TONE, class: 'wm-a' }],
    ['path', { d: WIN, stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M2 6.5 L22 2.5', class: 'wm-k' }],
    ['path', { d: 'M12 4.5 V7.5 M9.5 9.5 L10.25 7.5 H13.75 L14.5 9.5', class: 'wm-a' }],
    ['path', { d: CABIN, class: 'wm-a' }],
    ['path', { d: 'M6 17.75 H18', class: 'wm-a' }],
  ]
}
