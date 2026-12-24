// forge/hand/kawaii/gem.mjs: a sparkling blue diamond in four tones of ice with a tiny smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M17.94 4.22c-.41-.35-.88-.62-1.44-.62h-9c-.5 0-1.11 .24-1.44 .62l-4.07 4.7c-.34 .39-.34 .97 0 1.36l9.42 10.84c.14 .16 .28 .19 .47 .3l-4.28-11.82h8.8l-4.28 11.82c.09-.04 .17-.07 .25-.11l4.03-11.71h5.87c-.05-.25-.09-.48-.26-.68l-4.07-4.7z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M7.6 9.6l4.26 11.81c.09 0 .19 0 .28 0l4.26-11.81h-8.8z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M16.4 9.6l-4.03 11.71c.08-.06 .16-.12 .22-.19l9.42-10.84c.17-.2 .22-.43 .26-.68h-5.87z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M9.42 3.6h5.16l1.82 6h-8.8l1.82-6z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.92, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M6.01 4.28C6.36 3.87 6.96 3.6 7.5 3.6L16.5 3.6C17.04 3.6 17.64 3.87 17.99 4.28L22.01 8.92C22.36 9.33 22.36 9.87 22.01 10.28L12.59 21.12C12.24 21.53 11.76 21.53 11.41 21.12L1.99 10.28C1.64 9.87 1.64 9.33 1.99 8.92Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M1.8 9.6H22.2M7.6 9.6L9.6 3.8M16.4 9.6L14.4 3.8', 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M7.6 9.6L12 21.4L16.4 9.6', 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M11.5 12.93Q12 13.55 12.5 12.93', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M9.87 12.4C9.87 12.02 10.17 11.72 10.55 11.72C10.93 11.72 11.23 12.02 11.23 12.4C11.23 12.78 10.93 13.08 10.55 13.08C10.17 13.08 9.87 12.78 9.87 12.4ZM12.77 12.4C12.77 12.02 13.07 11.72 13.45 11.72C13.83 11.72 14.13 12.02 14.13 12.4C14.13 12.78 13.83 13.08 13.45 13.08C13.07 13.08 12.77 12.78 12.77 12.4Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M10.11 12.16C10.11 12.03 10.21 11.92 10.35 11.92C10.48 11.92 10.58 12.03 10.58 12.16C10.58 12.29 10.48 12.4 10.35 12.4C10.21 12.4 10.11 12.29 10.11 12.16ZM13.01 12.16C13.01 12.03 13.11 11.92 13.25 11.92C13.38 11.92 13.48 12.03 13.48 12.16C13.48 12.29 13.38 12.4 13.25 12.4C13.11 12.4 13.01 12.29 13.01 12.16Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
