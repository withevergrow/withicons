// forge/hand/kawaii/balloon.mjs: a shiny red balloon with a little knot, a curly ribbon and a smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M11.4 18.6c-.05 .15-.1 .11-.09 .28 .01 .23 .17 .47 .32 .63l.88 .95c.16 .18 .13 .35 .17 .54-.14 .2-.01 .23-.26 .37l-.91 .5c-.26 .15-.67 .52-.82 .78-.12 .23-.03 .12-.09 .35', 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M13.05 16.91c-.71 .09-1.39 .09-2.1 0l-.55 1.09c-.18 .35 .01 .6 .4 .6h2.55c.34-.01 .37-.37 .25-.6l-.55-1.09z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M13.07 16.93l.53 1.07c.1 .2 .12 .58-.21 .58h-2.64c-.25 .02-.11-.01-.32-.07l-.1-.17v-.19l.6-1.22', 'stroke-width': 1.25, class: 'wm-k'}],
  ['path', {d: 'M12 1.4C16.6 1.4 19.8 4.8 19.8 9C19.8 13.2 15.8 17 12 17C8.2 17 4.2 13.2 4.2 9C4.2 4.8 7.4 1.4 12 1.4Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.8 7.4Q7.4 4.9 9.7 4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 1.1, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M11.38 10.23Q12 10.97 12.62 10.23', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.25 9.6C8.25 9.08 8.68 8.65 9.2 8.65C9.72 8.65 10.15 9.08 10.15 9.6C10.15 10.12 9.72 10.55 9.2 10.55C8.68 10.55 8.25 10.12 8.25 9.6ZM13.85 9.6C13.85 9.08 14.28 8.65 14.8 8.65C15.32 8.65 15.75 9.08 15.75 9.6C15.75 10.12 15.32 10.55 14.8 10.55C14.28 10.55 13.85 10.12 13.85 9.6Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.58 9.27C8.58 9.08 8.73 8.94 8.91 8.94C9.1 8.94 9.25 9.08 9.25 9.27C9.25 9.45 9.1 9.6 8.91 9.6C8.73 9.6 8.58 9.45 8.58 9.27ZM14.18 9.27C14.18 9.08 14.33 8.94 14.52 8.94C14.7 8.94 14.85 9.08 14.85 9.27C14.85 9.45 14.7 9.6 14.52 9.6C14.33 9.6 14.18 9.45 14.18 9.27Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M6.7 11.1C6.7 10.76 7.15 10.48 7.7 10.48C8.25 10.48 8.7 10.76 8.7 11.1C8.7 11.44 8.25 11.72 7.7 11.72C7.15 11.72 6.7 11.44 6.7 11.1ZM15.3 11.1C15.3 10.76 15.75 10.48 16.3 10.48C16.85 10.48 17.3 10.76 17.3 11.1C17.3 11.44 16.85 11.72 16.3 11.72C15.75 11.72 15.3 11.44 15.3 11.1Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.36, stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
