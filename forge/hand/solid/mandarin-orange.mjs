// forge/hand/solid/mandarin-orange.mjs — solid mandarin: a broad round fruit with a star-shaped navel dimple and a curved peel line knocked out, a short stem and two leaves above it.
const r = n => Math.round(n * 100) / 100
// the navel dimple: a small five-point calyx star knocked out where the stem sits
const star = (cx, cy) => 'M' + Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 0.55 : 1.35
  return `${r(cx + q * Math.cos(a))} ${r(cy + q * Math.sin(a))}`
}).join('L') + 'Z'
export default function render() {
  return [
    ['path', {
      d: 'M12 7C17.5 7 21.5 10 21.5 14.25C21.5 18.5 17.5 21.75 12 21.75C6.5 21.75 2.5 18.5 2.5 14.25C2.5 10 6.5 7 12 7Z' +
        star(12, 9.5) +
        'M5.5 13.5Q6 10.75 8.5 9.75Q9.2 9.5 9.35 10.1Q9.5 10.6 8.9 10.9Q7.2 11.6 6.85 13.7Q6.7 14.35 6.1 14.25Q5.4 14.1 5.5 13.5Z',
      'fill-rule': 'evenodd', class: 'wm-k',
    }],
    ['path', {
      d: 'M11.4 6.1Q11.4 4.6 12.4 3.5L13.4 4.3Q12.6 5.2 12.6 6.1Z' +
        'M12.9 4Q15 1.25 19.5 2Q17.75 6.25 12.9 4Z' +
        'M11.6 4.4Q9.5 2.25 6.5 3.25Q8.25 6.25 11.6 4.4Z',
      class: 'wm-a',
    }],
  ]
}
