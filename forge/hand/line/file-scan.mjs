// forge/hand/line/file-scan.mjs — a full-size page with a clear folded corner framed by four scan brackets, a scan beam
// sweeping across it through gaps in the page sides; replaces the slim page glyph with the odd dog-ear.
export default function render() {
  return [
    ['path', { d: 'M2.5 6.5V4.5A2 2 0 0 1 4.5 2.5H6.5M17.5 2.5H19.5A2 2 0 0 1 21.5 4.5V6.5M21.5 17.5V19.5A2 2 0 0 1 19.5 21.5H17.5M6.5 21.5H4.5A2 2 0 0 1 2.5 19.5V17.5', class: 'wm-k' }],
    ['path', { d: 'M6.5 10.5V6.5A2 2 0 0 1 8.5 4.5H13.5L17.5 8.5V10.5M17.5 14.5V17.5A2 2 0 0 1 15.5 19.5H8.5A2 2 0 0 1 6.5 17.5V14.5', class: 'wm-a' }],
    ['path', { d: 'M13.5 4.5V7.25A1.25 1.25 0 0 0 14.75 8.5H17.5', class: 'wm-a' }],
    ['path', { d: 'M4.5 12.5H19.5', class: 'wm-a' }],
  ]
}
