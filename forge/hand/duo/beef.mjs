// forge/hand/duo/beef.mjs: a bone-in steak, top view: a broad tinted slab with an accent fat rim along its curved edge, and a round marrow bone at the narrow end.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const STEAK = 'M2.5 12.5 C2.5 7.5 6.75 4 12.5 4 C18 4 21.5 7.25 21.5 11.75 C21.5 16.75 17.25 20 11.75 20 C9.75 20 8.5 19.25 7 18.5 C4.25 17.25 2.5 15.25 2.5 12.5 Z'
const BONE = 'M9.75 12.75 A2.25 2.25 0 1 1 5.25 12.75 A2.25 2.25 0 1 1 9.75 12.75 Z'
export default function render() {
  return [
    ['path', { d: STEAK, ...TINT, class: 'wm-k' }],
    ['path', { d: STEAK, class: 'wm-k' }],
    ['path', { d: 'M9.5 6.75 C10.5 6.4 11.5 6.25 12.5 6.25 C16.5 6.25 19.25 8.5 19.25 11.75 C19.25 13 18.9 14.1 18.25 15', stroke: ACC, class: 'wm-k' }],
    ['path', { d: BONE, fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none', class: 'wm-k' }],
    ['path', { d: BONE, class: 'wm-k' }],
  ]
}
