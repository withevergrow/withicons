// forge/hand/kawaii/sun-dim.mjs: a drowsy pale sun with short round rays
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M22.32 12c0-1.04-1.34-1.47-1.97-.67-.13 .17-.23 .37-.25 .6-.07 1.11 1.39 1.58 2.01 .68 .12-.18 .21-.39 .21-.61z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M19.62 18.52c0-1.04-1.32-1.48-1.96-.68-.13 .17-.23 .37-.25 .6-.01 .22 .06 .43 .17 .62 .57 .97 2.04 .56 2.04-.54z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M13.1 21.22c.01-.24-.08-.44-.21-.63-.6-.87-1.99-.45-1.99 .61 0 .21 .07 .39 .17 .57 .57 .96 1.97 .54 2.03-.55z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M6.59 18.51c0-1.1-1.47-1.51-2.04-.54-.11 .19-.18 .4-.17 .62 .02 .23 .12 .43 .25 .6 .64 .8 1.96 .36 1.96-.68z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M3.9 12c0-1.04-1.34-1.47-1.97-.67-.13 .17-.23 .37-.25 .6-.07 1.11 1.39 1.58 2.01 .68 .12-.18 .21-.39 .21-.61z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M6.59 5.49c0-1.04-1.32-1.48-1.96-.68-.13 .17-.23 .37-.25 .6-.01 .22 .06 .43 .17 .62 .57 .97 2.04 .56 2.04-.54z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M13.1 2.8c.01-.24-.08-.44-.21-.63-.6-.87-1.99-.45-1.99 .61 0 .21 .07 .39 .17 .57 .57 .96 1.97 .54 2.03-.55z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M19.62 5.48c0-1.1-1.47-1.51-2.04-.54-.11 .19-.18 .4-.17 .62 .02 .23 .12 .43 .25 .6 .64 .8 1.96 .36 1.96-.68z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M6.5 12C6.5 8.96 8.96 6.5 12 6.5C15.04 6.5 17.5 8.96 17.5 12C17.5 15.04 15.04 17.5 12 17.5C8.96 17.5 6.5 15.04 6.5 12Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M8.3 10.6Q9 8.9 10.7 8.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M7.55 13.3C7.55 12.97 7.98 12.71 8.5 12.71C9.02 12.71 9.45 12.97 9.45 13.3C9.45 13.63 9.02 13.89 8.5 13.89C7.98 13.89 7.55 13.63 7.55 13.3ZM14.55 13.3C14.55 12.97 14.98 12.71 15.5 12.71C16.02 12.71 16.45 12.97 16.45 13.3C16.45 13.63 16.02 13.89 15.5 13.89C14.98 13.89 14.55 13.63 14.55 13.3Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M9 12.04Q9.8 13 10.6 12.04M13.4 12.04Q14.2 13 15 12.04M11.5 12.83Q12 13.45 12.5 12.83', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
