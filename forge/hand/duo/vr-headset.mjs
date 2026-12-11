// forge/hand/duo/vr-headset.mjs: a VR headset seen front-on: a deep visor body with a nose notch, a head strap arching over the top and side strap tabs, and an accent tinted lens panel.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M6 7.5 H18 A3 3 0 0 1 21 10.5 V15.5 A3 3 0 0 1 18 18.5 H15 C14.5 16.75 13.5 16 12 16 C10.5 16 9.5 16.75 9 18.5 H6 A3 3 0 0 1 3 15.5 V10.5 A3 3 0 0 1 6 7.5 Z'
const LENS = 'M7 10.25 H17 A1 1 0 0 1 18 11.25 V12.75 A1 1 0 0 1 17 13.75 H7 A1 1 0 0 1 6 12.75 V11.25 A1 1 0 0 1 7 10.25 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TINT }],
    ['path', { d: 'M6.5 7.5 C7.5 4.25 16.5 4.25 17.5 7.5' }],
    ['path', { d: 'M3 11.5 H1.75 V14.5 H3 M21 11.5 H22.25 V14.5 H21' }],
    ['path', { d: BODY }],
    ['path', { d: LENS, ...TINT, class: 'wm-a' }],
    ['path', { d: LENS, stroke: ACC, class: 'wm-a' }],
  ]
}
