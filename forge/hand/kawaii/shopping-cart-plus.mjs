// forge/hand/kawaii/shopping-cart-plus.mjs: the cart with a cream plus disc on the basket
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M7.2 14.2L6.3 17.6H19', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.55 20.3C6.55 19.22 7.42 18.35 8.5 18.35C9.58 18.35 10.45 19.22 10.45 20.3C10.45 21.38 9.58 22.25 8.5 22.25C7.42 22.25 6.55 21.38 6.55 20.3Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M15.15 20.3C15.15 19.22 16.02 18.35 17.1 18.35C18.18 18.35 19.05 19.22 19.05 20.3C19.05 21.38 18.18 22.25 17.1 22.25C16.02 22.25 15.15 21.38 15.15 20.3Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M4.95 4.27l.43 1.53', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M6.3 5.6H20.8Q22.2 5.6 21.8 7L20.1 13.2Q19.8 14.5 18.4 14.5H8.7Q7.4 14.5 7.1 13.2L5.1 7Q4.8 5.6 6.3 5.6Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M1.86 2.1c-.19 .03-.38 .06-.55 .17-.65 .42-.65 1.35-.05 1.8 .2 .14 .39 .23 .64 .23h2.6c1.08 0 1.51-1.42 .58-2.01-.17-.11-.37-.19-.58-.19h-2.64z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M7.2 7.6H8.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M13.5 7.7V12.4M11.15 10.05H15.85', 'stroke-width': 1.6, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
