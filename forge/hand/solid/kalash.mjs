// forge/hand/solid/kalash.mjs — solid kalash: a round-bellied pot with a band knocked out and a separate rim, a coconut sitting on the rim and four mango leaves fanned out behind it.
const r = n => Math.round(n * 100) / 100
// an almond leaf from base b to tip t, w wide
function leaf(b, t, w) {
  const mx = (b[0] + t[0]) / 2, my = (b[1] + t[1]) / 2, dx = t[0] - b[0], dy = t[1] - b[1], L = Math.hypot(dx, dy)
  const nx = -dy / L * w, ny = dx / L * w
  return `M${b[0]} ${b[1]}Q${r(mx + nx)} ${r(my + ny)} ${t[0]} ${t[1]}Q${r(mx - nx)} ${r(my - ny)} ${b[0]} ${b[1]}Z`
}
export default function render() {
  const leaves = leaf([9.25, 8.75], [2.25, 7.5], 2) + leaf([9, 8], [4.5, 3], 2) +
    leaf([14.75, 8.75], [21.75, 7.5], -2) + leaf([15, 8], [19.5, 3], -2)
  return [
    ['path', { d: leaves, class: 'wm-a' }],
    ['path', { d: 'M12 1.5C13.6 2.6 15.25 3.75 15.25 5.75C15.25 7.5 13.75 8.75 12 8.75C10.25 8.75 8.75 7.5 8.75 5.75C8.75 3.75 10.4 2.6 12 1.5Z', class: 'wm-k' }],
    ['path', { d: 'M8.5 9.75H15.5Q16.5 9.75 16.5 10.75Q16.5 11.75 15.5 11.75H8.5Q7.5 11.75 7.5 10.75Q7.5 9.75 8.5 9.75Z', class: 'wm-k' }],
    ['path', {
      d: 'M9 12.75H15C18 13.5 19.5 15.25 19.5 17.25C19.5 19.75 17.5 21.75 15 21.75H9C6.5 21.75 4.5 19.75 4.5 17.25C4.5 15.25 6 13.5 9 12.75Z' +
        'M7 15.75Q12 17.25 17 15.75Q17.6 15.6 17.6 16.2Q17.6 16.75 17 16.95Q12 18.5 7 16.95Q6.4 16.75 6.4 16.2Q6.4 15.6 7 15.75Z',
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
  ]
}
