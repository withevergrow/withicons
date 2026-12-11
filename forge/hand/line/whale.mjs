// forge/hand/line/whale.mjs — a whale facing left: a smooth round head and body narrowing into a raised two-lobed tail,
// a small eye, a belly line and a clean spout above the head (replaces the lumpy body with spout and tail crammed together).
export default function render() {
  return [
    ['path', { d: 'M3 13.5C3 10.25 6 8.5 9.75 8.5C13.5 8.5 15.5 10.5 17.25 12.5C17.25 11 17.75 9.75 18.75 9C19.25 10 19.75 10.75 20.25 11.25C20.75 10.5 21.25 10 22 9.75C21.75 12.25 20.25 14.25 18.5 15C16.5 17.75 13.75 19.25 10 19.25C6 19.25 3 16.75 3 13.5Z', class: 'wm-k' }],
    ['path', { d: 'M7 12.25V12.5', class: 'wm-k' }],
    ['path', { d: 'M5.25 16.25C7.5 17.75 11 17.75 14.25 16.75', class: 'wm-k' }],
    ['path', { d: 'M9 6.5V4.5M9 4.5C8.25 3.25 7.25 3 6.25 3.25M9 4.5C9.75 3.25 10.75 3 11.75 3.25', class: 'wm-s' }],
  ]
}
