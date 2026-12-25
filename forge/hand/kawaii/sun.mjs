// forge/hand/kawaii/sun.mjs: a big friendly sun with plump golden ray tubes
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M20.6 10.85c-.23 .04-.46 .07-.66 .21-.9 .63-.44 2.09 .66 2.09h1.34c.14 0 .29-.05 .43-.1 .16-.06 .28-.19 .39-.32 .44-.51 .35-1.27-.21-1.66-.18-.12-.39-.22-.61-.22h-1.34z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M18.89 17.27c-.11-.08-.22-.19-.34-.24-1.15-.5-2.16 .99-1.28 1.86l.92 .92c.8 .8 2.13 .07 1.92-1.03-.03-.15-.07-.35-.19-.47l-1.03-1.04z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M13.14 20.45c-.06-.23-.14-.47-.31-.65-.49-.51-1.33-.42-1.73 .12-.13 .17-.25 .39-.25 .61v1.44c0 .18 .08 .34 .17 .48 .57 1.02 2.14 .62 2.13-.55v-1.45z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M4.19 18.19c-.11 .15-.22 .27-.28 .45-.37 1.11 1.07 2.02 1.9 1.17l1.03-1.04c.12-.12 .16-.32 .19-.47 .21-1.1-1.12-1.83-1.92-1.03l-.92 .92z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M2.1 10.85c-.23 .04-.46 .07-.66 .21-.9 .63-.44 2.09 .66 2.09h1.34c.14 0 .29-.05 .43-.1 .16-.06 .28-.19 .39-.32 .44-.51 .35-1.27-.21-1.66-.18-.12-.39-.22-.61-.22h-1.34z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M5.81 4.19c-.11-.08-.22-.19-.34-.24-1.15-.5-2.16 .99-1.28 1.86l.92 .92c.8 .8 2.13 .07 1.92-1.03-.03-.15-.07-.35-.19-.47l-1.03-1.04z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M13.14 1.95c-.06-.23-.14-.47-.31-.65-.49-.51-1.33-.42-1.73 .12-.13 .17-.25 .39-.25 .61v1.44c0 .18 .08 .34 .17 .48 .57 1.02 2.14 .62 2.13-.55v-1.45z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M17.27 5.11c-.11 .15-.22 .27-.28 .45-.37 1.11 1.07 2.02 1.9 1.17l1.03-1.04c.12-.12 .16-.32 .19-.47 .21-1.1-1.12-1.83-1.92-1.03l-.92 .92z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M6.5 12C6.5 8.96 8.96 6.5 12 6.5C15.04 6.5 17.5 8.96 17.5 12C17.5 15.04 15.04 17.5 12 17.5C8.96 17.5 6.5 15.04 6.5 12Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.55, class: 'wm-k'}],
  ['path', {d: 'M8.4 10.6Q9.1 8.8 10.8 8.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M7.4 13.3C7.4 12.97 7.83 12.71 8.35 12.71C8.87 12.71 9.3 12.97 9.3 13.3C9.3 13.63 8.87 13.89 8.35 13.89C7.83 13.89 7.4 13.63 7.4 13.3ZM14.7 13.3C14.7 12.97 15.13 12.71 15.65 12.71C16.17 12.71 16.6 12.97 16.6 13.3C16.6 13.63 16.17 13.89 15.65 13.89C15.13 13.89 14.7 13.63 14.7 13.3Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 12.83Q12 13.57 12.62 12.83', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.85 12.2C8.85 11.73 9.23 11.35 9.7 11.35C10.17 11.35 10.55 11.73 10.55 12.2C10.55 12.67 10.17 13.05 9.7 13.05C9.23 13.05 8.85 12.67 8.85 12.2ZM13.45 12.2C13.45 11.73 13.83 11.35 14.3 11.35C14.77 11.35 15.15 11.73 15.15 12.2C15.15 12.67 14.77 13.05 14.3 13.05C13.83 13.05 13.45 12.67 13.45 12.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.15 11.9C9.15 11.74 9.28 11.61 9.44 11.61C9.61 11.61 9.74 11.74 9.74 11.9C9.74 12.07 9.61 12.2 9.44 12.2C9.28 12.2 9.15 12.07 9.15 11.9ZM13.75 11.9C13.75 11.74 13.88 11.61 14.05 11.61C14.21 11.61 14.34 11.74 14.34 11.9C14.34 12.07 14.21 12.2 14.05 12.2C13.88 12.2 13.75 12.07 13.75 11.9Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
