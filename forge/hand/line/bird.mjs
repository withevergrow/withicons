// forge/hand/line/bird.mjs — a plump songbird facing right: one closed round body and head, rounded tail, short beak,
// eye dot, a wing arc and two legs; replaces the lopsided body with spiky beak and tail.
export default function render() {
  return [
    ['path', { d: 'M18.75 8.75C18.75 14.75 15.5 18.75 11 18.75C8 18.75 5.75 17.25 4.75 15C3.5 13.75 2.75 12 2.75 10.25C4.5 10.25 6.25 11 7.5 12.25C9 11.25 10.5 10.75 11.75 10.25C11.5 6.75 13.25 4.5 15.25 4.5C17.25 4.5 18.75 6.25 18.75 8.75Z' }],
    ['path', { d: 'M18.75 7.25L21.25 8.25L18.75 9.5', class: 'wm-a' }],
    ['circle', { cx: 15.5, cy: 7.75, r: 1, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M8.25 14C9.75 15.75 12.5 16 14.5 14.25', class: 'wm-a' }],
    ['path', { d: 'M10 18.75V21.25M13.25 18.25V21.25', class: 'wm-a' }],
  ]
}
