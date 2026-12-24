// forge/hand/kawaii/battery-low.mjs: a nearly empty battery: a short red charge and a worried face
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M20.6 9.2H21.2C22.2 9.2 22.8 9.9 22.8 10.9V13.1C22.8 14.1 22.2 14.8 21.2 14.8H20.6Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M20.6 9.12c-.05-.51-.1-.99-.27-1.48-.48-1.32-1.89-2.23-3.29-2.23h-11.14v13.19h10.98c2.22 0 3.72-1.63 3.72-3.8v-5.68z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, stroke: 'none'}],
  ['path', {d: 'M5.9 5.4c-.65 .01-1.29 .02-1.92 .22-1.44 .48-2.38 1.92-2.38 3.42v6.08c.01 .18 .07 .39 .09 .56 .23 1.51 1.41 2.56 2.86 2.83 .13 .02 .25 .06 .37 .07h.98v-13.18z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M1.6 9.2C1.6 6.92 3.12 5.4 5.4 5.4L16.8 5.4C19.08 5.4 20.6 6.92 20.6 9.2L20.6 14.8C20.6 17.08 19.08 18.6 16.8 18.6L5.4 18.6C3.12 18.6 1.6 17.08 1.6 14.8Z', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M4.4 8H6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M7.95 12.9C7.95 12.57 8.38 12.31 8.9 12.31C9.42 12.31 9.85 12.57 9.85 12.9C9.85 13.23 9.42 13.49 8.9 13.49C8.38 13.49 7.95 13.23 7.95 12.9ZM15.35 12.9C15.35 12.57 15.78 12.31 16.3 12.31C16.82 12.31 17.25 12.57 17.25 12.9C17.25 13.23 16.82 13.49 16.3 13.49C15.78 13.49 15.35 13.23 15.35 12.9Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M9.45 11.8C9.45 11.33 9.83 10.95 10.3 10.95C10.77 10.95 11.15 11.33 11.15 11.8C11.15 12.27 10.77 12.65 10.3 12.65C9.83 12.65 9.45 12.27 9.45 11.8ZM14.05 11.8C14.05 11.33 14.43 10.95 14.9 10.95C15.37 10.95 15.75 11.33 15.75 11.8C15.75 12.27 15.37 12.65 14.9 12.65C14.43 12.65 14.05 12.27 14.05 11.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.75 11.5C9.75 11.34 9.88 11.21 10.05 11.21C10.21 11.21 10.34 11.34 10.34 11.5C10.34 11.67 10.21 11.8 10.05 11.8C9.88 11.8 9.75 11.67 9.75 11.5ZM14.35 11.5C14.35 11.34 14.48 11.21 14.64 11.21C14.81 11.21 14.94 11.34 14.94 11.5C14.94 11.67 14.81 11.8 14.64 11.8C14.48 11.8 14.35 11.67 14.35 11.5Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M11.9 13.3Q12.6 12.5 13.3 13.3', 'stroke-width': 0.6, class: 'wm-k'}],
  ['path', {d: 'M9.3 9.7L10.8 9.1M15.9 9.7L14.4 9.1', 'stroke-width': 0.6, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
