// forge/hand/duo/bauble.mjs: a Christmas bauble: a big tinted ball under a collar cap with a hanging loop, one accent zigzag band and a curved shine.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const CAP = 'M10 4.5 H14 A0.75 0.75 0 0 1 14.75 5.25 V7.25 H9.25 V5.25 A0.75 0.75 0 0 1 10 4.5 Z'
export default function render() {
  return [
    ['circle', { cx: 12, cy: 14.25, r: 7.25, ...TONE }],
    ['path', { d: CAP, ...TONE }],
    ['path', { d: 'M4.9 15.75 L7.25 13.25 L9.6 15.75 L12 13.25 L14.4 15.75 L16.75 13.25 L19.1 15.75', stroke: ACC, class: 'wm-deco' }],
    ['path', { d: 'M9.75 7.35 A7.25 7.25 0 1 0 14.25 7.35' }],
    ['path', { d: CAP }],
    ['path', { d: 'M10.75 4.5 V3.25 A1.25 1.25 0 0 1 13.25 3.25 V4.5' }],
    ['path', { d: 'M7.75 11 A5 5 0 0 1 10 8.9', class: 'wm-shine' }],
  ]
}
