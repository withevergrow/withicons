// forge/hand/line/snail.mjs — a snail facing right: a big spiral shell resting on a long soft foot that rises into a rounded
// head with two knobbed eyestalks (replaces the tiny shell, fork-like stalks and overlong flat foot).
export default function render() {
  return [
    ['path', { d: 'M7.21 19.5A6.5 6.5 0 1 1 10.79 19.5', class: 'wm-k' }],
    ['path', { d: 'M2.5 19.5H18.5A2.5 2.5 0 0 0 21 17V13.5A1.88 1.88 0 0 0 17.25 13.5V16.5C17.25 18.25 16.5 19.25 15 19.5', class: 'wm-k' }],
    ['path', { d: 'M9.25 13.25A1 1 0 0 0 7.25 13.25A2.5 2.5 0 0 0 12.25 13.25A3.75 3.75 0 0 0 4.75 13.25', class: 'wm-a' }],
    ['path', { d: 'M18 11.75L17.25 8.5M20.25 11.75L21 8.5', class: 'wm-a' }],
    ['circle', { cx: 17.1, cy: 7.75, r: 1.1, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['circle', { cx: 21.15, cy: 7.75, r: 1.1, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
