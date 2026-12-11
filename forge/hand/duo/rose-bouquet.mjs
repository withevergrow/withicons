// forge/hand/duo/rose-bouquet.mjs: a single-rose bouquet: one large tinted rose head with a spiral heart, two leaves and a folded cone wrapper.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const WRAP = 'M4.5 11.5 L12 15 L19.5 11.5 L13 21.75 H11 Z'
const LEAVES = 'M8 13.75 C5.25 14 3.25 12.75 2.5 10.25 C5.25 9.75 7.25 11 8 13.75 Z M16 13.75 C18.75 14 20.75 12.75 21.5 10.25 C18.75 9.75 16.75 11 16 13.75 Z'
export default function render() {
  return [
    ['path', { d: WRAP, ...TONE }],
    ['path', { d: LEAVES, ...TONE, class: 'wm-a' }],
    ['circle', { cx: 12, cy: 6.75, r: 4.75, ...TONE, class: 'wm-a' }],
    ['path', { d: 'M12 11.5 V13.25', stroke: ACC }],
    ['path', { d: WRAP }],
    ['path', { d: LEAVES, class: 'wm-a' }],
    ['circle', { cx: 12, cy: 6.75, r: 4.75, class: 'wm-a' }],
    ['path', { d: 'M12 6.75 A1.25 1.25 0 0 1 14.5 6.75 A2.5 2.5 0 0 1 9.5 6.75 C9.5 5.5 10 4.5 11 4', class: 'wm-a' }],
  ]
}
