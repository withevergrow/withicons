// forge/hand/duo/avatar-baby.mjs: a baby avatar in the avatar framing: a big tinted head with one curled tuft, dot eyes and a smile, over a shoulders plate dressed in a onesie with an accent collar and two snaps.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M5.5 21.75 C5.5 19.75 7 18.75 9.25 18.75 H14.75 C17 18.75 18.5 19.75 18.5 21.75 Z'
export default function render() {
  return [
    ['circle', { cx: 12, cy: 10.5, r: 6.5, ...TONE }],
    ['path', { d: BODY, ...TONE, class: 'wm-a' }],
    ['path', { d: 'M9.75 18.75 C9.75 20 10.75 20.75 12 20.75 C13.25 20.75 14.25 20 14.25 18.75', stroke: ACC, class: 'wm-a' }],
    ['circle', { cx: 12, cy: 10.5, r: 6.5 }],
    ['path', { d: 'M12 4 C11.75 2.75 12.5 1.75 13.75 1.75 C14.5 1.75 15 2.25 14.75 3' }],
    ['path', { d: 'M9.75 10 V10.75 M14.25 10 V10.75' }],
    ['path', { d: 'M10.25 13.25 C11.25 14.25 12.75 14.25 13.75 13.25' }],
    ['path', { d: BODY, class: 'wm-a' }],
  ]
}
