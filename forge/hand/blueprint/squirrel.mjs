// forge/hand/blueprint/squirrel.mjs — the drafted squirrel sitting up in profile: a big bushy tail curving up behind,
// a pear-shaped body, a round head with a pointed ear and an eye, and front paws holding a nut (the generated drawing
// was a huge curl with the body, head and ear crowded into a corner among stray control rings).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M2 22.75H22M2 22.1V23.4M22 22.1V23.4', ...con(0.5) }],
    ['path', { d: 'M1.35 23.4L2.65 22.1M21.35 23.4L22.65 22.1', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    // tail: a closed plume from the rump up to a curled tip
    ['path', { d: 'M10 20.5C5 20.5 2.5 17 2.5 13C2.5 9 4.5 6.5 3.5 3.5C7 3.5 9.75 6 9.75 10C9.75 12.5 8.5 14 8.5 16', class: 'wm-k' }],
    // body, head, ear
    ['path', {
      d: 'M10 20.5C8.5 19.5 8 17.5 8.5 15.5C9 13 10.75 11.5 12.75 11'
        + 'M14.25 11.5C13 10.75 12.5 9.5 12.5 8.25C12.5 6.5 13.5 5.25 15 5L15.5 3L17 5.25C18.75 5.75 19.75 7 19.75 8.5C19.75 10.25 18.5 11.5 16.75 11.75'
        + 'C16.5 13.5 17 15.5 17 17.5C17 19.25 16 20.5 14 20.5H10',
      class: 'wm-k',
    }],
    // haunch, paws and nut
    ['path', { d: 'M11.5 20.5C11.5 18 13 16.75 15 17', class: 'wm-k' }],
    ['path', { d: 'M15.5 13.5L18 14', class: 'wm-k' }],
    ['circle', { cx: 19.25, cy: 14.25, r: 1.25, class: 'wm-k' }],
    ['circle', { cx: 17.5, cy: 8, r: 0.55, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
