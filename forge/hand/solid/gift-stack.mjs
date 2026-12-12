// forge/hand/solid/gift-stack.mjs — solid gift pile: a big box with a smaller box stacked on it and a third box beside it, clear gaps between all three, each split by its ribbon, and a two-loop bow on top.
// rounded rect with per-corner radii [tl, tr, br, bl]
const rr = (x0, y0, x1, y1, [a, b, c, e]) =>
  `M${x0 + a} ${y0}H${x1 - b}${b ? `Q${x1} ${y0} ${x1} ${y0 + b}` : ''}V${y1 - c}${c ? `Q${x1} ${y1} ${x1 - c} ${y1}` : ''}H${x0 + e}${e ? `Q${x0} ${y1} ${x0} ${y1 - e}` : ''}V${y0 + a}${a ? `Q${x0} ${y0} ${x0 + a} ${y0}` : ''}Z`
export default function render() {
  const box = [
    // big box, lid + body, ribbon at x 8.25..9.75
    rr(2, 12, 8.25, 14.25, [1, 0, 0, 1]), rr(9.75, 12, 16, 14.25, [0, 1, 1, 0]),
    rr(3, 15.25, 8.25, 21.5, [0, 0, 0, 1.25]), rr(9.75, 15.25, 15, 21.5, [0, 0, 1.25, 0]),
    // side box, ribbon across at y 17.5..18.75
    rr(16.25, 15.25, 21.5, 17.5, [1, 1, 0, 0]), rr(16.25, 18.75, 21.5, 21.5, [0, 0, 1.25, 1.25]),
    // top box, ribbon at x 8.25..9.75
    rr(5, 6.5, 8.25, 11, [1, 0, 0, 1]), rr(9.75, 6.5, 13, 11, [0, 1, 1, 0]),
  ].join('')
  // box sits 1 off the lid edge so the side box keeps its 1.25 gap
  const bow = 'M9 5.5C7.75 5.5 5 5.25 5 3.6C5 2.3 6.6 2.1 7.8 3.25C8.6 4 9 4.85 9 5.5Z' +
    'M9 5.5C10.25 5.5 13 5.25 13 3.6C13 2.3 11.4 2.1 10.2 3.25C9.4 4 9 4.85 9 5.5Z'
  return [
    ['path', { d: box, class: 'wm-k' }],
    ['path', { d: bow, class: 'wm-a' }],
  ]
}
