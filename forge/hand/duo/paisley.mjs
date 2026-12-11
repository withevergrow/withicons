// forge/hand/duo/paisley.mjs: a paisley (mango) motif: a round-bottomed teardrop whose tip curls over, one inner accent teardrop and a centre dot, with wide gaps for 24px.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const OUTER = 'M11 21.5 C7.25 21.5 4.5 18.75 4.5 15 C4.5 10.25 8.25 8 11.75 6.75 C14.25 5.75 15.75 4.5 16.5 2.5 C19 4.5 19.5 7.25 18.25 9.75 C17.75 10.75 17.5 12.25 17.5 15 C17.5 18.75 14.75 21.5 11 21.5 Z'
const INNER = 'M11 18.5 C9.25 18.5 7.75 17 7.75 15.25 C7.75 13 9.5 11.5 12.5 10.75 C13.75 12 14.25 13.5 14.25 15.25 C14.25 17 12.75 18.5 11 18.5 Z'
export default function render() {
  return [
    ['path', { d: OUTER, ...TINT, class: 'wm-k' }],
    ['path', { d: OUTER, class: 'wm-k' }],
    ['path', { d: 'M16.5 2.5 C15.25 3.25 14.75 4.5 15.5 5.25', class: 'wm-k' }],
    ['path', { d: INNER, stroke: ACC, class: 'wm-a' }],
    ['circle', { cx: 11, cy: 15.25, r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
