// forge/hand/duo/hockey.mjs: an ice hockey stick and puck: a bold tinted stick with a hooked blade at the bottom, a tape band, and a tinted puck sitting in front of the blade.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const STICK = 'M12.5 2.5 H15 L7.75 17.5 H10.75 A1.5 1.5 0 0 1 10.75 20.5 H6.5 C4.75 20.5 4 19.25 4.75 17.75 Z'
const PUCK = 'M14.75 17.25 V19 A2.75 1.25 0 0 0 20.25 19 V17.25 A2.75 1.25 0 0 0 14.75 17.25 Z'
export default function render() {
  return [
    ['path', { d: STICK, ...TINT, class: 'wm-k' }],
    ['path', { d: PUCK, ...TINT, class: 'wm-a' }],
    ['path', { d: STICK, class: 'wm-k' }],
    ['path', { d: 'M7.25 17.5 V20.5', stroke: ACC, class: 'wm-k' }],
    ['path', { d: PUCK + ' M14.75 17.25 A2.75 1.25 0 0 0 20.25 17.25', class: 'wm-a' }],
  ]
}
