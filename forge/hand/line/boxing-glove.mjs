// forge/hand/line/boxing-glove.mjs — an upright boxing glove: a rounded fist with a thumb bulge hugging its front, over a
// separate cuff band with a lace line (replaces the lumpy boxes that read as a mug or boot).
export default function render() {
  return [
    ['path', { d: 'M8 15.5C6 15.5 4.5 14 4.5 12C4.5 10.25 5.5 9 7 8.75C7.5 5 10 2.5 13.5 2.5C17.25 2.5 19.5 5.25 19.5 9V12C19.5 14 18.5 15.5 16.5 15.5Z' }],
    ['path', { d: 'M7 8.75C7 10.75 8.25 12.25 10.5 12.75', class: 'wm-a' }],
    ['rect', { x: 7.5, y: 17.5, width: 10.5, height: 4, rx: 1.5 }],
  ]
}
