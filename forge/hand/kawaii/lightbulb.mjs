// forge/hand/kawaii/lightbulb.mjs: a happy glowing bulb with a looped filament and a ribbed screw base
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M15.4 17.4h-6.8v2.41c.01 .33 .13 .71 .28 1 .15 .28 .33 .55 .57 .77 .64 .57 1.53 .79 2.37 .8 .47 .01 .93-.01 1.39-.12 1.27-.3 2.19-1.34 2.19-2.66v-2.2z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M15.4 17.43v2.21c0 .38-.09 .79-.26 1.12-.06 .12-.11 .24-.18 .36-.64 1-2 1.32-3.11 1.27-.7-.02-1.4-.15-2-.51-.76-.47-1.25-1.34-1.25-2.24v-2.21', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M8.8 19.7H15.2', 'stroke-width': 1.1, class: 'wm-k'}],
  ['path', {d: 'M12 1.4C16.6 1.4 20 4.6 20 8.8C20 11.6 18.6 13.2 17.2 14.6C16.2 15.6 16 16.4 15.8 17.4H8.2C8 16.4 7.8 15.6 6.8 14.6C5.4 13.2 4 11.6 4 8.8C4 4.6 7.4 1.4 12 1.4Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M10.4 17.2V14.6C8.8 14.2 9.2 12.6 10.6 13.2L12 14.4L13.4 13.2C14.8 12.6 15.2 14.2 13.6 14.6V17.2', 'stroke-width': 0.95, class: 'wm-a'}],
  ['path', {d: 'M6.7 7.8Q7.2 5 9.8 4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 1, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M6.85 9.7C6.85 9.37 7.28 9.11 7.8 9.11C8.32 9.11 8.75 9.37 8.75 9.7C8.75 10.03 8.32 10.29 7.8 10.29C7.28 10.29 6.85 10.03 6.85 9.7ZM15.25 9.7C15.25 9.37 15.68 9.11 16.2 9.11C16.72 9.11 17.15 9.37 17.15 9.7C17.15 10.03 16.72 10.29 16.2 10.29C15.68 10.29 15.25 10.03 15.25 9.7Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 9.23Q12 9.97 12.62 9.23', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.38 8.6C8.38 8.09 8.79 7.68 9.3 7.68C9.81 7.68 10.22 8.09 10.22 8.6C10.22 9.11 9.81 9.52 9.3 9.52C8.79 9.52 8.38 9.11 8.38 8.6ZM13.78 8.6C13.78 8.09 14.19 7.68 14.7 7.68C15.21 7.68 15.62 8.09 15.62 8.6C15.62 9.11 15.21 9.52 14.7 9.52C14.19 9.52 13.78 9.11 13.78 8.6Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.7 8.28C8.7 8.1 8.85 7.96 9.02 7.96C9.2 7.96 9.35 8.1 9.35 8.28C9.35 8.46 9.2 8.6 9.02 8.6C8.85 8.6 8.7 8.46 8.7 8.28ZM14.1 8.28C14.1 8.1 14.25 7.96 14.42 7.96C14.6 7.96 14.75 8.1 14.75 8.28C14.75 8.46 14.6 8.6 14.42 8.6C14.25 8.6 14.1 8.46 14.1 8.28Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
