// forge/hand/line/ant.mjs — an ant in side view walking right: abdomen, thorax and head as three ovals in a row, three
// jointed legs fanning out from the thorax and two curved antennae (was two circles with tangled legs and one feeler).
export default function render() {
  return [
    ['ellipse', { cx: 5.75, cy: 12, rx: 3.5, ry: 2.75, class: 'wm-k' }],
    ['ellipse', { cx: 12.25, cy: 11.75, rx: 1.75, ry: 1.25, class: 'wm-k' }],
    ['circle', { cx: 18, cy: 11, r: 2.25, class: 'wm-k' }],
    ['path', { d: 'M13.5 12.75L16.5 15.5L17.5 19M12.25 13V19M11 12.75L8 15.5L7 19', class: 'wm-k' }],
    ['path', { d: 'M17.25 8.75C17.25 6.5 18.25 4.75 20 4.25M19 8.75C19.75 7.25 21 6.5 22.25 6.75', class: 'wm-a' }],
  ]
}
