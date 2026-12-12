// forge/hand/line/lasso.mjs — a cowboy lasso mid-spin: a wide rope loop seen flat in perspective, closed by a small
// honda eye, and the rope running down from the eye in a long S twist to a frayed end (was a selection loop with a cursor).
export default function render() {
  return [
    ['path', { d: 'M9.5 10.25C5.5 9.75 3 8.25 3 6.5C3 4.25 7 2.5 12 2.5C17 2.5 21 4.25 21 6.5C21 8.75 17 10.5 12 10.5', class: 'wm-k' }],
    ['circle', { cx: 10.75, cy: 10.5, r: 1.25, class: 'wm-k' }],
    ['path', { d: 'M10.25 11.75C9.5 14 13 14.75 12.25 17.25C11.75 19 9 18.75 7.5 20.25L6.5 21.25', class: 'wm-a' }],
    ['path', { d: 'M6.5 21.25L5 20.75M6.5 21.25L6.25 22.75', class: 'wm-a' }],
  ]
}
