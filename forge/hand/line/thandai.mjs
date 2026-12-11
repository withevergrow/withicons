// forge/hand/line/thandai.mjs — a glass of thandai: a tapered tumbler with the milk line, a bent straw, and an almond and
// a rose petal floating on top (was a cup with sausage dots that read as a jar).
export default function render() {
  return [
    ['path', { d: 'M5 6.5H19L17.5 20.1A1.5 1.5 0 0 1 16 21.5H8A1.5 1.5 0 0 1 6.5 20.1Z', class: 'wm-k' }],
    ['path', { d: 'M5.75 10.5H18.25' }],
    ['path', { d: 'M14 10.5L15.75 3.5L18.5 2.5' }],
    ['path', { d: 'M7.5 4.5C8.25 3.25 10 2.75 11.5 3.25C10.75 4.5 9 5 7.5 4.5Z', class: 'wm-a' }],
    ['path', { d: 'M8.5 15.5C8.5 14.5 9.25 13.75 10.25 13.75C10.25 14.75 9.5 15.5 8.5 15.5Z', class: 'wm-a' }],
  ]
}
