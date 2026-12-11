// forge/hand/blueprint/hand-metal.mjs — the drafted horns hand: index and pinky fingers raised, the middle and ring
// fingers folded into two knuckle bumps, and the thumb crossing over them (the generated drawing was a chunky glove
// with a notch that read as a mitten or a rabbit). Construction is a dimension line under the wrist and a control
// ring on the index tip.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M7.5 22.75H16.5M7.5 22.1V23.4M16.5 22.1V23.4', ...con(0.5) }],
    ['path', { d: 'M6.85 23.4L8.15 22.1M15.85 23.4L17.15 22.1', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    // outline: index up, two folded knuckles, pinky up, palm down to the wrist
    ['path', {
      d: 'M8.5 21V18.75C7 17.75 6 16.25 6 14V4.5A1.5 1.5 0 0 1 9 4.5V10.75'
        + 'A1.5 1.5 0 0 1 12 10.75A1.5 1.5 0 0 1 15 10.75V6A1.5 1.5 0 0 1 18 6V14C18 16.25 17 17.75 15.5 18.75V21',
      class: 'wm-k',
    }],
    // folded finger fronts and the thumb crossing over them
    ['path', { d: 'M6 14.75C7.75 13.5 10 13 13 13A1.5 1.5 0 0 1 13 16H9.75C8.5 16 7.5 16.5 6.75 17.25', class: 'wm-k' }],
    ['path', { d: 'M8.3 2.6A.8.8 0 1 0 6.7 2.6A.8.8 0 1 0 8.3 2.6', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}
