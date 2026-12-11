// forge/hand/duo/dragon-head.mjs: a festival dragon head in profile facing right: a tinted head with a long snout and open jaw, a spiked mane down the neck, one swept-back antler horn, a brow over a solid eye and a curling accent whisker.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const HEAD = 'M6 21.25 L4.5 18.75 H6.25 L4 16 H5.75 L3.75 13.25 H5.5 C5.25 10 7 7.5 10 7 C11.5 6.75 13 7.25 14.25 8.25 C15.75 8.75 17.25 8.75 18.75 9 C20.25 9.25 21.25 10 21.25 11.25 C21.25 12.25 20.5 12.75 19.5 12.75 H14.25 L18.75 14.75 C19.5 15.25 19.25 16.5 18.25 16.5 C15.75 16.5 13.5 16 12 17 C11 17.75 10.75 19.75 11 21.25 Z'
export default function render() {
  return [
    ['path', { d: HEAD, ...TONE }],
    ['path', { d: 'M19.5 9.25 C20.75 8 21 6.25 19.75 5.5 C19 5 18 5.5 18.25 6.5', stroke: ACC, class: 'wm-s' }],
    ['path', { d: HEAD }],
    ['path', { d: 'M8.75 7.5 C7.25 5.25 5.25 3.75 2.75 3.5 M5.75 4.25 C6 3.25 6.5 2.5 7.25 2', class: 'wm-a' }],
    ['path', { d: 'M10.25 9.25 C11.25 8.75 12.25 9 13 9.75', class: 'wm-a' }],
    ['circle', { cx: 11.75, cy: 11.25, r: 1, fill: 'currentColor', stroke: 'none' }],
  ]
}
