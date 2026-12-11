// forge/hand/line/shankh.mjs — a conch (shankh) standing upright: a pointed spiral spire on top with slanted whorl
// grooves, a round body, and a flared lip on the right opening down to the canal, replacing the bean-like outline.
export default function render() {
  return [
    ['path', { d: 'M9.5 2.5C11.75 3.5 13.75 5 15 6.5C17.5 8 19.75 10.5 20 13.5C20.25 16.5 16.5 19.5 13 21.5C9.5 19.75 6 17.25 5.5 13C5 9.5 6.5 5.25 9.5 2.5Z' }],
    ['path', { d: 'M15 6.5C12.25 10 11.75 16 13 21.5' }],
    ['path', { d: 'M7.25 6.5C9.5 7.75 12 7.25 13.5 5.5', class: 'wm-a' }],
    ['path', { d: 'M5.5 10.75C8.25 12.25 10.75 11.75 12.75 10', class: 'wm-a' }],
  ]
}
