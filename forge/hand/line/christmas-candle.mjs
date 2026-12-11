// forge/hand/line/christmas-candle.mjs — a Christmas candle: a plain pillar with wick and teardrop flame, and a small
// clean holly sprig (two pointed leaves and a berry) standing clear beside its base instead of a lumpy wreath over it.
export default function render() {
  return [
    ['path', { d: 'M8 9.5H12A1 1 0 0 1 13 10.5V21H7V10.5A1 1 0 0 1 8 9.5Z' }],
    ['path', { d: 'M10 7.5V9.5', class: 'wm-a' }],
    ['path', { d: 'M10 2C11.5 3.5 12.25 4.5 12.25 5.25A2.25 2.25 0 0 1 7.75 5.25C7.75 4.5 8.5 3.5 10 2Z', class: 'wm-a' }],
    ['path', { d: 'M17.5 21C15.5 20.5 15 18.25 15.75 15.75C17.75 16.5 18.25 18.75 17.5 21Z', class: 'wm-s' }],
    ['path', { d: 'M17.5 21C17.75 18.5 19.25 16.75 21.75 16.75C21.5 19 19.75 20.75 17.5 21Z', class: 'wm-s' }],
    ['circle', { cx: 18.75, cy: 13.25, r: 1.25, class: 'wm-s' }],
  ]
}
