// forge/hand/line/strikethrough.mjs — one clean continuous S letterform with a horizontal strike bar through its exact
// middle; replaces the S broken into two halves that looked like a misprint.
export default function render() {
  return [
    ['path', { d: 'M16.5 6.5C15.75 5 14.25 4 12 4C9.25 4 7.5 5.5 7.5 7.75C7.5 10.25 9.75 11.25 12 12C14.25 12.75 16.75 13.75 16.75 16.25C16.75 18.5 14.75 20 12 20C9.5 20 7.75 19 7.25 17.5' }],
    ['path', { d: 'M4 12H20', class: 'wm-a' }],
  ]
}
