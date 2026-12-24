// forge/hand/kawaii/repeat-1.mjs: two pink candy arrows looping around a yellow number one
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M17.58 1.59c-.17-.11-.32-.22-.52-.26-.74-.16-1.44 .43-1.44 1.17 0 .25 .05 .56 .25 .75l.96 .95h-9.23c-2.12 0-3.89 1.03-4.75 2.98-.23 .51-.42 1.12-.43 1.68v1.54c-.04 1.13 1.41 1.6 2.1 .74 .17-.22 .28-.46 .28-.74v-1.12c0-1.33 .8-2.35 2.11-2.6 .12-.02 .23-.07 .35-.07h9.57l-.87 .83c-.13 .13-.19 .26-.26 .43-.46 1.2 1.03 2.17 1.93 1.29l3.06-2.95c.4-.39 .4-1.23 0-1.62l-3.11-3z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.25, class: 'wm-k'}],
  ['path', {d: 'M6.42 22.41C6.59 22.52 6.74 22.63 6.94 22.67C7.68 22.83 8.38 22.24 8.38 21.5C8.38 21.25 8.33 20.94 8.13 20.75L7.17 19.8L16.4 19.8C18.52 19.8 20.29 18.77 21.15 16.82C21.38 16.31 21.57 15.7 21.58 15.14L21.58 13.6C21.62 12.47 20.17 12 19.48 12.86C19.31 13.08 19.2 13.32 19.2 13.6L19.2 14.72C19.2 16.05 18.4 17.07 17.09 17.32C16.97 17.34 16.86 17.39 16.74 17.39L7.17 17.39L8.04 16.56C8.17 16.43 8.23 16.3 8.3 16.13C8.76 14.93 7.27 13.96 6.37 14.84L3.31 17.79C2.91 18.18 2.91 19.02 3.31 19.41L6.42 22.41Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.25, class: 'wm-k'}],
  ['path', {d: 'M4 8.4Q4.6 6.2 6.8 5.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.65, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M11.6 11.48c-.41 .25-.84 .45-1.3 .19-.45-.26-.61-.84-.39-1.3 .06-.12 .15-.28 .27-.35l1.92-1.19c.44-.27 1.04-.1 1.32 .31 .07 .11 .17 .28 .17 .41v4.9c0 .13-.1 .3-.17 .41-.39 .57-1.25 .57-1.64 0-.07-.11-.17-.28-.17-.41v-2.97z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.15, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
