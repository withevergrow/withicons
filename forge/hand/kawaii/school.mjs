// forge/hand/kawaii/school.mjs: a red schoolhouse: clock in the gable, flag on top, cream wings with windows and a blue door
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M12 5.29c0-.28 0-.56 0-.84', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M12 1.4L16.6 2.4Q17.4 2.7 16.6 3.1L12 4.4Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M5.9 14.7c-.09-.29-.1-.5-.5-.5h-1.47c-.27 0-.43 .27-.43 .5v2.2c0 .23 .17 .5 .43 .5h1.54c.26 0 .43-.27 .43-.5v-2.2zM6.6 11.4h-3.68c-.65 0-1.31 .56-1.31 1.24v7.36c-.01 .52 .24 1.01 .71 1.24 .13 .06 .3 .14 .44 .14h4.14c-.16-.05-.3-.02-.3-.28v-9.7zM20.5 14.7c-.09-.29-.1-.5-.5-.5h-1.47c-.27 0-.43 .27-.43 .5v2.2c0 .23 .17 .5 .43 .5h1.54c.26 0 .43-.27 .43-.5v-2.2zM17.1 21.4c.16-.1 .3-.06 .3-.3v-9.7h3.84c.64 .02 1.16 .72 1.16 1.32v7.36c0 .77-.66 1.32-1.4 1.32h-3.9z', fill: 'var(--with-kawaii-fill-3, #FFE2A8)', 'fill-opacity': 0.6, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.5 14.7C3.5 14.4 3.7 14.2 4 14.2L5.4 14.2C5.7 14.2 5.9 14.4 5.9 14.7L5.9 16.9C5.9 17.2 5.7 17.4 5.4 17.4L4 17.4C3.7 17.4 3.5 17.2 3.5 16.9ZM18.1 14.7C18.1 14.4 18.3 14.2 18.6 14.2L20 14.2C20.3 14.2 20.5 14.4 20.5 14.7L20.5 16.9C20.5 17.2 20.3 17.4 20 17.4L18.6 17.4C18.3 17.4 18.1 17.2 18.1 16.9Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none'}],
  ['path', {d: 'M17.4 11.4h3.6c.76 0 1.4 .57 1.4 1.35v7.4c-.01 .12-.04 .24-.08 .36-.18 .57-.74 .89-1.32 .89h-18c-.73 0-1.4-.54-1.4-1.3v-7.35c0-.78 .64-1.35 1.4-1.35h3.54', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M11.31 5.58C11.73 5.23 12.27 5.23 12.69 5.58L16.71 9.02C17.13 9.37 17.4 9.96 17.4 10.5L17.4 21.1C17.4 21.28 17.28 21.4 17.1 21.4L6.9 21.4C6.72 21.4 6.6 21.28 6.6 21.1L6.6 10.5C6.6 9.96 6.87 9.37 7.29 9.02ZM9.7 11C9.7 9.73 10.73 8.7 12 8.7C13.27 8.7 14.3 9.73 14.3 11C14.3 12.27 13.27 13.3 12 13.3C10.73 13.3 9.7 12.27 9.7 11ZM9.7 21.4V18C9.7 16.6 10.6 15.7 12 15.7C13.4 15.7 14.3 16.6 14.3 18V21.4Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M11.31 5.58C11.73 5.23 12.27 5.23 12.69 5.58L16.71 9.02C17.13 9.37 17.4 9.96 17.4 10.5L17.4 21.1C17.4 21.28 17.28 21.4 17.1 21.4L6.9 21.4C6.72 21.4 6.6 21.28 6.6 21.1L6.6 10.5C6.6 9.96 6.87 9.37 7.29 9.02Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M9.7 11C9.7 9.73 10.73 8.7 12 8.7C13.27 8.7 14.3 9.73 14.3 11C14.3 12.27 13.27 13.3 12 13.3C10.73 13.3 9.7 12.27 9.7 11Z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M12 9.9V11.1L12.8 11.6', 'stroke-width': 0.8, class: 'wm-k'}],
  ['path', {d: 'M9.7 21.4V18C9.7 16.6 10.6 15.7 12 15.7C13.4 15.7 14.3 16.6 14.3 18V21.4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.3, class: 'wm-a'}],
  ['path', {d: 'M1.4 21.4H22.6', 'stroke-width': 1.55, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
