// forge/hand/duo/person-dancing.mjs: a dancer in a balanced pose: round head, a tinted torso, one arm flung up and one hand on the hip, standing on one leg with the other knee lifted, and an accent spark by the raised hand.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const TORSO = 'M10.5 7.75 H14.75 L13.5 13.75 H10.75 Z'
export default function render() {
  return [
    ['circle', { cx: 13, cy: 4.25, r: 2, ...TONE, class: 'wm-k' }],
    ['path', { d: TORSO, ...TONE, class: 'wm-k' }],
    ['path', { d: 'M20.5 2.5 V3 M21.5 6 H21', stroke: ACC, class: 'wm-deco' }],
    ['circle', { cx: 13, cy: 4.25, r: 2, class: 'wm-k' }],
    ['path', { d: TORSO, class: 'wm-k' }],
    ['path', { d: 'M14.75 7.75 L17.25 6.25 L18.25 2.75', class: 'wm-k' }],
    ['path', { d: 'M10.5 7.75 L7.25 10.25 L10.7 12.75', class: 'wm-k' }],
    ['path', { d: 'M11.5 13.75 L10.25 21', class: 'wm-k' }],
    ['path', { d: 'M13 13.75 L16.5 16 L15.5 20.25', class: 'wm-k' }],
  ]
}
