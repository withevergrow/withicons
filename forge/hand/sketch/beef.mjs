// forge/hand/sketch/beef.mjs: a steak cut in pencil: a smooth kidney-shaped slab with a notch on top, a fat cap
// inset along its left and top edge, a marrow-bone ring in the broad right end and one marbling squiggle.
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
export default function render() {
  return [
    ['path', { d: 'M9.6 19.1l2.2-1.9M12.4 19.2l2.6-2.2M17.6 17.2l1.6-1.4', ...HATCH, class: 'wm-k' }],
    // steak outline: notch on the top edge, broad rounded right end
    ['path', { d: 'M3.6 8.6Q5 4.6 9.4 4.4Q12.2 4.3 13.4 6.2Q14.6 7.8 17.2 7.6Q20.8 7.6 21.4 11.2Q21.9 15.4 18.2 18.4Q14.6 21 9.4 20.4Q4.2 19.6 2.9 15.2Q2.2 11.6 3.6 8.6', class: 'wm-k' }],
    // fat cap inset along the left and top edge
    ['path', { d: 'M5.2 15.6Q4.2 12 5.4 9.4Q6.6 6.6 9.6 6.4Q11 6.4 11.8 7.2', 'stroke-width': 1, class: 'wm-k' }],
    // marrow-bone ring
    ['path', { d: 'M15.4 10.9a2.5 2.4 0 1 0 0.01 0ZM15.4 12.3a1.1 1 0 1 0 0.01 0Z', class: 'wm-k' }],
    // marbling
    ['path', { d: 'M8 16.6Q8.6 15 9.8 15.2Q11 15.4 11.2 13.2', 'stroke-width': 0.9, class: 'wm-k' }],
  ]
}
