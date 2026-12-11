// forge/hand/line/vacuum.mjs — a canister vacuum cleaner: a low rounded body on two wheels, a hose arcing up to a straight
// wand with a grip, and a wide floor head (replaces the dome-and-stick that read as a lamp or a shoe).
export default function render() {
  return [
    ['rect', { x: 2.5, y: 11, width: 10, height: 6.5, rx: 3, class: 'wm-k' }],
    ['circle', { cx: 5, cy: 20, r: 1.25, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['circle', { cx: 10, cy: 20, r: 1.25, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M10.5 11.25C10.75 7 12.25 4.75 15.25 5', class: 'wm-a' }],
    ['path', { d: 'M14.5 3.5H16.25L18.75 17.75', class: 'wm-k' }],
    ['rect', { x: 14.5, y: 17.75, width: 7.25, height: 2.75, rx: 1.375, class: 'wm-k' }],
  ]
}
