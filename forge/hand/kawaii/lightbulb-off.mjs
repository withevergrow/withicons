// forge/hand/kawaii/lightbulb-off.mjs: the bulb of lightbulb, glass unlit and pale, with its screw base, under a red slash
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M15.4 17.4h-6.8v2.44c.01 .94 .58 1.86 1.39 2.31 1.29 .71 3.6 .63 4.65-.48 .53-.55 .76-1.31 .76-2.07v-2.2z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M15.4 17.43v2.22c0 .8-.31 1.66-.93 2.19-1.22 1.03-3.72 1.03-4.94 0-.62-.53-.93-1.39-.93-2.19v-2.22', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M8.8 19.8H15.2', 'stroke-width': 1.1, class: 'wm-k'}],
  ['path', {d: 'M7.94 16.36c-.19-.49-.44-1.01-.81-1.4l-1.19-1.26-.66-.83c-.21-.27-.43-.62-.56-.94l-.38-.91c-.11-.25-.16-.56-.21-.82-.24-1.39-.11-2.64 .33-3.97l11.18 11.17h-7.44l-.26-1.04zM16.8 15.04l-11.01-11.01c.56-.59 1.16-1.11 1.86-1.52 2.68-1.54 6.32-1.49 8.94 .15 2.88 1.8 4.18 5.45 2.97 8.65-.37 .96-.99 1.85-1.69 2.59l-1.07 1.14z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.2 3.6Q14.8 3.8 16.4 5.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 1, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.79 4.02c.58-.58 1.18-1.12 1.9-1.53 2.45-1.38 5.71-1.47 8.23-.21 2.41 1.21 3.9 3.45 4.06 6.14 .06 .97-.08 1.95-.42 2.86-.27 .72-.75 1.58-1.27 2.14l-1.46 1.58M15.62 17.4h-7.42l-.27-1.07c-.1-.39-.52-1.08-.8-1.37l-1.14-1.21-.66-.82-.58-.93-.39-.92c-.13-.29-.18-.64-.24-.95-.26-1.32-.08-2.61 .33-3.88', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M3.94 2.18c-.25-.16-.49-.32-.8-.33-1.09-.03-1.71 1.34-.94 2.12l17.82 17.81c.85 .86 2.3 .09 2.09-1.1-.05-.26-.13-.47-.33-.66l-17.84-17.84z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.25, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
