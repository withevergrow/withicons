// forge/hand/kawaii/pilcrow.mjs: a chunky lilac paragraph mark: one round bowl and two stems
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M19.8 20.4c-.04 .32-.09 .61-.29 .87-.27 .36-.73 .52-1.17 .52-.25 .01-.53 .03-.78-.05-.57-.19-.96-.74-.96-1.34v-14.8h-2.4v15.03c-.02 .16-.12 .36-.2 .49-.33 .58-.85 .67-1.47 .68-.59 0-1.14-.23-1.39-.8-.06-.13-.13-.3-.13-.45v-5.95h-1.73c-.27-.01-.6-.03-.86-.09l-.97-.21-.95-.36c-.31-.11-.67-.31-.92-.52l-.76-.6c-.59-.48-1.07-1.3-1.35-1.99-1.35-3.24 .27-6.77 3.54-7.97 .59-.22 1.4-.44 2.03-.44h11.39c.13 0 .29 .07 .4 .13 .58 .28 .75 .77 .76 1.38 .01 .31 .01 .62-.13 .91-.34 .7-.98 .76-1.66 .76v14.8z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M5.4 7.6Q6 5.6 8 5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.05 9.75C5.05 9.53 5.34 9.35 5.7 9.35C6.06 9.35 6.35 9.53 6.35 9.75C6.35 9.97 6.06 10.15 5.7 10.15C5.34 10.15 5.05 9.97 5.05 9.75ZM10.45 9.75C10.45 9.53 10.74 9.35 11.1 9.35C11.46 9.35 11.75 9.53 11.75 9.75C11.75 9.97 11.46 10.15 11.1 10.15C10.74 10.15 10.45 9.97 10.45 9.75Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M7.9 9.43Q8.4 10.05 8.9 9.43', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M6 8.8C6 8.41 6.31 8.1 6.7 8.1C7.09 8.1 7.4 8.41 7.4 8.8C7.4 9.19 7.09 9.5 6.7 9.5C6.31 9.5 6 9.19 6 8.8ZM9.4 8.8C9.4 8.41 9.71 8.1 10.1 8.1C10.49 8.1 10.8 8.41 10.8 8.8C10.8 9.19 10.49 9.5 10.1 9.5C9.71 9.5 9.4 9.19 9.4 8.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.25 8.56C6.25 8.42 6.35 8.31 6.49 8.31C6.63 8.31 6.74 8.42 6.74 8.56C6.74 8.69 6.63 8.8 6.49 8.8C6.35 8.8 6.25 8.69 6.25 8.56ZM9.65 8.56C9.65 8.42 9.75 8.31 9.89 8.31C10.03 8.31 10.13 8.42 10.13 8.56C10.13 8.69 10.03 8.8 9.89 8.8C9.75 8.8 9.65 8.69 9.65 8.56Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
