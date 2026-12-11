// forge/hand/line/motorcycle.mjs — a motorcycle in profile riding right: two big wheels, a domed fuel tank, a seat that
// sweeps down into the rear fender, an engine block on a swingarm, a raked front fork with handlebars and a headlight
// (was a thin scooter-like frame).
export default function render() {
  return [
    ['circle', { cx: 5.5, cy: 17, r: 3.5, class: 'wm-k' }],
    ['circle', { cx: 18.5, cy: 17, r: 3.5, class: 'wm-k' }],
    ['path', { d: 'M8.5 10.5C8.75 8.5 10.5 7.25 12.75 7.25C14.5 7.25 15.75 8.5 16 10.5Z', class: 'wm-k' }],
    ['rect', { x: 9, y: 12.75, width: 4.5, height: 3.5, rx: 1, class: 'wm-k' }],
    ['path', { d: 'M2 12.5C2 11.25 3 10.5 4.5 10.5H8.5M5.5 17L9 15', class: 'wm-k' }],
    ['path', { d: 'M18.5 17L15.5 7.25M13.75 6.5L15.5 7.25L17 6', class: 'wm-a' }],
  ]
}
