// forge/hand/duo/octopus.mjs: an octopus: a round tinted mantle with two eyes, over four evenly spaced tentacles that splay out and curl up at the tips.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const HEAD = 'M7.75 13.25 C6 12 5.5 10.5 5.5 9 C5.5 5.25 8.5 2.5 12 2.5 C15.5 2.5 18.5 5.25 18.5 9 C18.5 10.5 18 12 16.25 13.25 Z'
const ARMS = 'M7.75 13.25 C6.25 15.25 3.5 14.75 3 17.25 C2.75 19 4.75 19.75 5.75 18.5 M10.25 13.25 C9.75 16 7.75 17.25 8.25 19.75 C8.5 21 10.25 21.25 10.75 20 M13.75 13.25 C14.25 16 16.25 17.25 15.75 19.75 C15.5 21 13.75 21.25 13.25 20 M16.25 13.25 C17.75 15.25 20.5 14.75 21 17.25 C21.25 19 19.25 19.75 18.25 18.5'
export default function render() {
  return [
    ['path', { d: HEAD, ...TONE, class: 'wm-k' }],
    ['path', { d: 'M9.75 8.5 V9.25 M14.25 8.5 V9.25', stroke: ACC, class: 'wm-k' }],
    ['path', { d: HEAD, class: 'wm-k' }],
    ['path', { d: ARMS, class: 'wm-a' }],
  ]
}
