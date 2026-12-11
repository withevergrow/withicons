// forge/hand/line/toaster.mjs — a toaster: a rounded box with two wide slices of toast, each with a crusty crown, popping
// out of the top and a lever slot on the front (replaces the narrow humps that read as robot ears).
const slice = x => `M${x + 0.75} 11V8.25C${x - 0.25} 7.75 ${x - 0.25} 5 ${x + 2.25} 5H${x + 4.25}C${x + 6.75} 5 ${x + 6.75} 7.75 ${x + 5.75} 8.25V11`
export default function render() {
  return [
    ['rect', { x: 2.5, y: 11, width: 19, height: 9.5, rx: 3, class: 'wm-k' }],
    ['path', { d: slice(4) + slice(13.5), class: 'wm-a' }],
    ['path', { d: 'M6 15.75H10', class: 'wm-s' }],
    ['path', { d: 'M17.5 15.75H17.51', class: 'wm-s' }],
  ]
}
