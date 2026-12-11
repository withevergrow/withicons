// forge/hand/duo/mandarin-orange.mjs: a mandarin: a round tinted fruit with a dimple at the top, a short stem, an accent leaf attached to it and one highlight curve.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// fruit: a slightly squat ellipse c(12,14.25) rx8.5 ry7.25 with a dimple between x=10 and x=14 (y = 7.2)
const FRUIT = 'M10 7.2 Q12 8.4 14 7.2 A8.5 7.25 0 1 1 10 7.2 Z'
const STEM = 'M12 7.8 C12 6 12.25 4.75 13 4'
const LEAF = 'M13 4 C14.5 2.25 17.75 2 19.75 3.25 C18.25 5.5 15.25 5.75 13 4 Z'
export default function render() {
  return [
    ['path', { d: FRUIT, ...TONE }],
    ['path', { d: FRUIT }],
    ['path', { d: 'M6.25 13.75 A6 5 0 0 1 8.75 10', class: 'wm-shine' }],
    ['path', { d: LEAF, ...TONE, class: 'wm-a' }],
    ['path', { d: STEM, class: 'wm-a' }],
    ['path', { d: LEAF, stroke: ACC, class: 'wm-a' }],
  ]
}
