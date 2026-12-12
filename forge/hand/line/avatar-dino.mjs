// forge/hand/line/avatar-dino.mjs — a friendly long-necked dino in profile: one smooth closed outline (neck rising from
// the bottom left into a rounded head facing right) with three soft back spikes, an eye and a smile, replacing the ragged scribble.
export default function render() {
  return [
    ['path', { d: 'M6 21.5V17.5L3.75 16.25L6.25 14.5C6.25 13.5 6.5 12.5 6.75 11.75L4.75 10L7.5 9.5C7.75 8.75 8.25 8 8.75 7.25L7.75 5L10.25 5.5C11.25 4.25 12.75 3.5 14.75 3.5C18 3.5 20.5 4.75 20.5 7.25C20.5 9.25 19 10.25 17 10.25H15.25C13.75 10.25 13 11.25 13 13V21.5' }],
    ['circle', { cx: 15, cy: 6.25, r: 1, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M17.5 8.25C18.25 8.5 19.25 8.5 20 8.25' }],
  ]
}
