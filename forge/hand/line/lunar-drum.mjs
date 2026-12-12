// forge/hand/line/lunar-drum.mjs — a Chinese festival barrel drum: a bulging barrel under an oval drumhead, a row of
// tacks just under each rim and two drumsticks crossed above it (was a squat pot with a dotted band and one stick).
export default function render() {
  return [
    ['ellipse', { cx: 12, cy: 11.5, rx: 7, ry: 2, class: 'wm-k' }],
    ['path', { d: 'M5 11.5C3.75 14.25 3.75 17.25 5 20A7 2 0 0 0 19 20C20.25 17.25 20.25 14.25 19 11.5', class: 'wm-k' }],
    ['path', { d: 'M6.5 14.6V14.7M9.25 15.25V15.35M12 15.5V15.6M14.75 15.25V15.35M17.5 14.6V14.7M6.5 19.85V19.95M9.25 20.5V20.6M12 20.75V20.85M14.75 20.5V20.6M17.5 19.85V19.95', class: 'wm-s' }],
    ['path', { d: 'M5.5 2.5L15.5 9M18.5 2.5L8.5 9', class: 'wm-a' }],
  ]
}
