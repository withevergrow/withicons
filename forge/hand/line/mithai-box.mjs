// forge/hand/line/mithai-box.mjs — an open sweet box: the lid flap folded up behind and three round laddoos sitting
// snugly in the tray; replaces the circles-and-diamond row that read as a crown on a crate.
export default function render() {
  return [
    ['path', { d: 'M3 12.5L5 4.5H19L21 12.5', class: 'wm-k' }],
    ['path', { d: 'M3 12.5H21V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19Z', class: 'wm-k' }],
    ['path', { d: 'M5.1 12.5A2.4 2.4 0 1 1 9.4 12.5M9.85 12.5A2.4 2.4 0 1 1 14.15 12.5M14.6 12.5A2.4 2.4 0 1 1 18.9 12.5', class: 'wm-a' }],
  ]
}
