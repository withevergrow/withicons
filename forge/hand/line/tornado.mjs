// forge/hand/line/tornado.mjs — a tornado funnel: five stacked arcs tapering steadily from a wide top to a narrow tip that
// drifts slightly, with one piece of debris flying beside it; replaces the loose wavy lines.
export default function render() {
  return [
    ['path', { d: 'M3 4Q12 6 21 4' }],
    ['path', { d: 'M5.5 8.25Q12.5 10 19.5 8.25', class: 'wm-a' }],
    ['path', { d: 'M8 12.5Q13 14 18 12.5', class: 'wm-a' }],
    ['path', { d: 'M9.5 16.75Q12.75 17.75 16 16.75', class: 'wm-a' }],
    ['path', { d: 'M10.25 21Q11.75 21.5 13.25 21', class: 'wm-a' }],
    ['circle', { cx: 19, cy: 19.5, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
