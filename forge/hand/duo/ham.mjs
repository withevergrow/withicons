// forge/hand/duo/ham.mjs: a roast ham leg: a large tinted teardrop of meat with an accent highlight curve and a bone sticking out of its narrow end, finished with a double-knob bone end.
import { circle, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets } from '../../kernel/bool.mjs'
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const MEAT = 'M15.25 8.75 C17 12 16 16.25 12.75 18.75 C9.5 21.25 5.25 21.5 3.5 19.75 C1.75 18 2.25 13.75 5.25 10.75 C8.25 7.75 12.25 6.75 15.25 8.75 Z'
// bone: a shaft on the 45deg diagonal from the meat tip, ending in two round knobs
const s = Math.SQRT1_2
const shaft = [[15.25 - s, 8.75 - s], [15.25 + s, 8.75 + s], [18.25 + s, 5.75 + s], [18.25 - s, 5.75 - s]]
const BONE = setD(unionSets([normalize(shaft), normalize(circle(17.5, 4.5, 1.5, 0.3)), normalize(circle(19.5, 6.5, 1.5, 0.3))]), 0.05)
export default function render() {
  return [
    ['path', { d: BONE, ...TINT, class: 'wm-a' }],
    ['path', { d: BONE, class: 'wm-a' }],
    ['path', { d: MEAT, ...TINT, class: 'wm-k' }],
    ['path', { d: MEAT, class: 'wm-k' }],
    ['path', { d: 'M6 16.75 C5.25 14.75 6 12.25 8.25 10.5', stroke: ACC, class: 'wm-shine' }],
  ]
}
