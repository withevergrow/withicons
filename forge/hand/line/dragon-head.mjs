// forge/hand/line/dragon-head.mjs — a dragon head in profile facing right: a long snout with a nostril, open jaws with
// one fang, one eye, a horn swept back off the skull and a row of spikes down the back of the neck; each part stands
// clear, replacing the front-on head whose horns, teeth, whiskers and beard clumped into a dark knot.
export default function render() {
  return [
    ['path', { d: 'M7.5 21.5C6.25 18.25 5 14.75 5.25 11.5C5.5 8.25 7.75 6.5 10.75 6.5C13 6.5 14.5 7.5 16.5 8L19.5 8.75C20.75 9.05 21.5 10 21.5 11C21.5 12 20.75 12.5 19.5 12.5H13.5L19.75 15.5C20.25 16.75 19.5 17.75 18 17.75C15.5 17.75 13.5 17.5 12 18.25C11.5 19.25 11.5 20.25 12 21.5' }],
    ['path', { d: 'M9.5 6.6C7.75 4.5 5.25 3.25 2.5 3.25C4.5 4.25 5.75 5.75 6.5 7.4', class: 'wm-a' }],
    ['path', { d: 'M5.3 13L2.5 13.75L5.6 15.25L3 16.5L6.4 17.75' }],
    ['path', { d: 'M12.25 9.5V10', class: 'wm-a' }],
    ['path', { d: 'M19.5 10.4V10.65' }],
    ['path', { d: 'M17.5 12.5L17 14.25' }],
  ]
}
