// forge/hand/duo/chili.mjs: a chili pepper: a plump tinted body curving down to a tapering tip, a scalloped cap with a hooked stem, and an accent highlight along the body.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M3.75 9.5 C3.25 16 8.75 21.5 20.75 20.25 C14.75 18.25 11.75 14.75 10.75 9.5 Z'
const CAP = 'M3.75 9.5 C4 8.25 5.25 7.5 7.25 7.5 C9.25 7.5 10.5 8.25 10.75 9.5 C9.75 10.5 8.5 10 7.25 10.75 C6 10 4.75 10.5 3.75 9.5 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: CAP, ...TINT, class: 'wm-a' }],
    ['path', { d: CAP, class: 'wm-a' }],
    ['path', { d: 'M7.25 7.5 C7.25 5.25 8.25 3.5 10.5 2.75', class: 'wm-a' }],
    ['path', { d: 'M6.25 13 C7 15.5 8.75 17.25 11.5 18.25', stroke: ACC, class: 'wm-shine' }],
  ]
}
