// forge/hand/duo/dices.mjs: a pair of dice in light perspective: a front die showing five pips, partly hiding a second die behind it whose fourth pip is tucked out of view; side faces carry a second layer of tint.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const FRONT = 'M2.5 12.5 L4.5 10.5 H13.5 V19.5 L11.5 21.5 H2.5 Z'
const FRONT_SIDES = 'M2.5 12.5 L4.5 10.5 H13.5 V19.5 L11.5 21.5 V12.5 Z'
const BACK = 'M10.5 4.5 L12.5 2.5 H21.5 V11.5 L19.5 13.5 H13.5 V10.5 H10.5 Z'
const BACK_SIDES = 'M10.5 4.5 L12.5 2.5 H21.5 V11.5 L19.5 13.5 V4.5 Z'
const pip = (cx, cy) => ['circle', { cx, cy, r: 1, fill: ACC, stroke: 'none' }]
export default function render() {
  return [
    ['path', { d: BACK, ...TONE }],
    ['path', { d: BACK_SIDES, ...TONE }],
    ['path', { d: FRONT, ...TONE }],
    ['path', { d: FRONT_SIDES, ...TONE }],
    ['path', { d: 'M10.5 8.5 V4.5 L12.5 2.5 H21.5 V11.5 L19.5 13.5 H15.75 M10.5 4.5 H19.5 V13.5 M19.5 4.5 L21.5 2.5' }],
    ['path', { d: FRONT }],
    ['path', { d: 'M2.5 12.5 H11.5 V21.5 M11.5 12.5 L13.5 10.5' }],
    pip(13.25, 7), pip(17, 7), pip(17, 10.75),
    pip(4.75, 14.75), pip(9.25, 14.75), pip(7, 17), pip(4.75, 19.25), pip(9.25, 19.25),
  ]
}
