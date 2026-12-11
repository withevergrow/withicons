// forge/hand/duo/black-cat.mjs: a Halloween black cat sitting upright: pointed ears, a tinted body rounding down to its haunches, two slit eyes and a big accent tail curl on the left.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M9.5 3.25 L11.75 5.75 H15.25 L17.5 3.25 C18.25 4.75 18.75 6.25 18.5 8 C18.25 9.75 17.5 10.75 16.75 11.25 C18.25 12.75 19.5 15.25 19.5 18.25 C19.5 20.25 18.5 21.25 17 21.25 H10 C8.5 21.25 7.5 20.25 7.5 18.25 C7.5 15.25 8.75 12.75 10.25 11.25 C9.5 10.75 8.75 9.75 8.5 8 C8.25 6.25 8.75 4.75 9.5 3.25 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: 'M8 20.5 C4.25 20.5 3 18 3 15.5 C3 13 4.5 11.75 6 12.25', stroke: ACC, class: 'wm-a' }],
    ['path', { d: BODY }],
    ['path', { d: 'M11 8.25 L12.25 8.75 M16 8.25 L14.75 8.75' }],
    ['path', { d: 'M13.5 16.5 V21.25' }],
  ]
}
