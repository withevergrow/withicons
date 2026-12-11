// forge/hand/duo/drafting-compass.mjs: a drafting compass: a tinted hinge ring with a grip, a needle leg ending in a fine point, a pencil leg ending in a tinted lead cone and an accent bow between the legs.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const RING = 'M14.25 5.5 A2.25 2.25 0 1 1 9.75 5.5 A2.25 2.25 0 1 1 14.25 5.5 Z'
const LEAD = 'M17.86 14.77 L18.25 19.5 L15.6 15.83 Z'
export default function render() {
  return [
    ['path', { d: RING, ...TONE, class: 'wm-k' }],
    ['path', { d: LEAD, ...TONE, class: 'wm-k' }],
    ['path', { d: RING, class: 'wm-k' }],
    ['path', { d: 'M12 1.75 V3.25', class: 'wm-k' }],
    ['path', { d: 'M10.95 7.5 L7.4 15.25', class: 'wm-k' }],
    ['path', { d: 'M7.4 15.25 L5.75 19.5', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M13.05 7.5 L16.73 15.3 ' + LEAD, class: 'wm-k' }],
    ['path', { d: 'M8.75 12.75 C10.75 13.75 13.25 13.75 15.25 12.75', stroke: ACC, class: 'wm-k' }],
  ]
}
