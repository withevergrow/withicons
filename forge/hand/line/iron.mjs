// forge/hand/line/iron.mjs — a clothes iron in profile: pointed soleplate nose to the left, a flat sole, an open handle
// loop on top and two steam wisps rising ahead of the nose (replaces the lumpy slipper with dashes underneath).
export default function render() {
  return [
    ['path', { d: 'M2.5 18H20A1.5 1.5 0 0 0 21.5 16.5V12.5H11.5C7.25 12.5 3.75 14.5 2.5 18Z', class: 'wm-k' }],
    ['path', { d: 'M10.5 12.5L11.5 8.5C11.75 7.5 12.5 6.75 13.5 6.75H19.5A2 2 0 0 1 21.5 8.75V12.5', class: 'wm-k' }],
    ['path', { d: 'M4.5 11C3.5 10 3.5 9.25 4.5 8.5C5.5 7.75 5.5 7 4.5 6M8 9.5C7 8.5 7 7.75 8 7C9 6.25 9 5.5 8 4.5', class: 'wm-a' }],
  ]
}
