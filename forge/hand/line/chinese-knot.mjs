// forge/hand/line/chinese-knot.mjs — a lucky knot on its cord: an outlined diamond woven with two crossing cords,
// a loop at each side, and a light tassel of three strands under a cap bar instead of a solid black fill.
export default function render() {
  return [
    ['path', { d: 'M12 2V4.5' }],
    ['path', { d: 'M12 4.5L17 9.5L12 14.5L7 9.5Z' }],
    ['path', { d: 'M9.5 7L14.5 12' }],
    ['path', { d: 'M14.5 7L9.5 12' }],
    ['path', { d: 'M7 9.5C5 7.25 2.75 7.75 2.75 9.5C2.75 11.25 5 11.75 7 9.5' }],
    ['path', { d: 'M17 9.5C19 7.25 21.25 7.75 21.25 9.5C21.25 11.25 19 11.75 17 9.5' }],
    ['path', { d: 'M12 14.5V16.5M10.25 16.5H13.75', class: 'wm-a' }],
    ['path', { d: 'M10.75 16.5L9.5 21.5', class: 'wm-a' }],
    ['path', { d: 'M13.25 16.5L14.5 21.5', class: 'wm-a' }],
    ['path', { d: 'M12 18.75V21.5', class: 'wm-a' }],
  ]
}
