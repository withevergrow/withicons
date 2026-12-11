// forge/hand/line/cauldron.mjs — a witch's cauldron: a rolled rim, a round pot belly on three short legs, and two
// bubbles rising from the brew, replacing the squat pot with floating dots that read as a stew pot.
export default function render() {
  return [
    ['path', { d: 'M5 9H19A1.25 1.25 0 0 1 19 11.5H5A1.25 1.25 0 0 1 5 9Z' }],
    ['path', { d: 'M5.25 11.5C3 14 3.75 18.5 7.5 20H16.5C20.25 18.5 21 14 18.75 11.5' }],
    ['path', { d: 'M7.5 20L6.5 21.5M16.5 20L17.5 21.5M12 20V21.5' }],
    ['circle', { cx: 10.5, cy: 5.25, r: 1.5, class: 'wm-s' }],
    ['circle', { cx: 14.5, cy: 2.75, r: 1.25, class: 'wm-s' }],
  ]
}
