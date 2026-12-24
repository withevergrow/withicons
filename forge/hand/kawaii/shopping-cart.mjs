// forge/hand/kawaii/shopping-cart.mjs: a smiling sky basket on a proper chassis with two wheels and a pink grip
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M7.2 14.2L6.3 17.6H19', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.55 20.3C6.55 19.22 7.42 18.35 8.5 18.35C9.58 18.35 10.45 19.22 10.45 20.3C10.45 21.38 9.58 22.25 8.5 22.25C7.42 22.25 6.55 21.38 6.55 20.3Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M15.15 20.3C15.15 19.22 16.02 18.35 17.1 18.35C18.18 18.35 19.05 19.22 19.05 20.3C19.05 21.38 18.18 22.25 17.1 22.25C16.02 22.25 15.15 21.38 15.15 20.3Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M4.95 4.27l.43 1.53', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.3 5.6H20.8Q22.2 5.6 21.8 7L20.1 13.2Q19.8 14.5 18.4 14.5H8.7Q7.4 14.5 7.1 13.2L5.1 7Q4.8 5.6 6.3 5.6Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M1.86 2.1c-.19 .03-.38 .06-.55 .17-.65 .42-.65 1.35-.05 1.8 .2 .14 .39 .23 .64 .23h2.6c1.08 0 1.51-1.42 .58-2.01-.17-.11-.37-.19-.58-.19h-2.64z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M7.2 7.6H9.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M8.55 10.9C8.55 10.57 8.98 10.31 9.5 10.31C10.02 10.31 10.45 10.57 10.45 10.9C10.45 11.23 10.02 11.49 9.5 11.49C8.98 11.49 8.55 11.23 8.55 10.9ZM16.55 10.9C16.55 10.57 16.98 10.31 17.5 10.31C18.02 10.31 18.45 10.57 18.45 10.9C18.45 11.23 18.02 11.49 17.5 11.49C16.98 11.49 16.55 11.23 16.55 10.9Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M12.88 10.43Q13.5 11.17 14.12 10.43', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M10.1 9.8C10.1 9.3 10.5 8.9 11 8.9C11.5 8.9 11.9 9.3 11.9 9.8C11.9 10.3 11.5 10.7 11 10.7C10.5 10.7 10.1 10.3 10.1 9.8ZM15.1 9.8C15.1 9.3 15.5 8.9 16 8.9C16.5 8.9 16.9 9.3 16.9 9.8C16.9 10.3 16.5 10.7 16 10.7C15.5 10.7 15.1 10.3 15.1 9.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M10.42 9.49C10.42 9.31 10.56 9.17 10.73 9.17C10.9 9.17 11.05 9.31 11.05 9.49C11.05 9.66 10.9 9.8 10.73 9.8C10.56 9.8 10.42 9.66 10.42 9.49ZM15.42 9.49C15.42 9.31 15.56 9.17 15.73 9.17C15.9 9.17 16.05 9.31 16.05 9.49C16.05 9.66 15.9 9.8 15.73 9.8C15.56 9.8 15.42 9.66 15.42 9.49Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
