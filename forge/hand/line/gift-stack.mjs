// forge/hand/line/gift-stack.mjs — two stacked presents: a wide box below, a smaller box centred on top, one ribbon
// running down through both, a ribbon band across the big box and a two-loop bow, replacing the blocky overlapping trio.
export default function render() {
  return [
    ['path', { d: 'M4.5 13H19.5A1.5 1.5 0 0 1 21 14.5V20A1.5 1.5 0 0 1 19.5 21.5H4.5A1.5 1.5 0 0 1 3 20V14.5A1.5 1.5 0 0 1 4.5 13Z' }],
    ['path', { d: 'M6.5 13V9A1.5 1.5 0 0 1 8 7.5H16A1.5 1.5 0 0 1 17.5 9V13' }],
    ['path', { d: 'M12 7.5V21.5', class: 'wm-a' }],
    ['path', { d: 'M3 17.25H21', class: 'wm-a' }],
    ['path', { d: 'M12 7.5C10.75 5 8 3.75 7.75 5.5C7.5 7 10 7.5 12 7.5C14 7.5 16.5 7 16.25 5.5C16 3.75 13.25 5 12 7.5Z', class: 'wm-a' }],
  ]
}
