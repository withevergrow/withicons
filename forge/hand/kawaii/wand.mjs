// forge/hand/kawaii/wand.mjs: a magic wand with cream tips and a trail of gold and pink sparkles from its end
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M10.14 11.33l-7.22 7.21 2.54 2.54 7.22-7.21-2.54-2.54z', fill: 'var(--with-kawaii-fill-6, #8A55E8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M2.92 18.54l2.54 2.54-1.27 1.27c-.45 .45-1.14 .59-1.69 .24-.22-.15-.39-.35-.58-.53-.18-.18-.37-.35-.51-.56-.33-.52-.25-1.2 .19-1.63l1.32-1.33zM12.68 13.87l-2.54-2.54 1.72-1.71c.1-.1 .24-.16 .37-.21 .71-.32 1.29 .21 1.75 .67 .43 .43 .8 .86 .66 1.5-.04 .18-.12 .42-.26 .56l-1.7 1.73z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M1.65 21.79C1.05 21.19 1.05 20.4 1.65 19.81L11.69 9.77C12.28 9.17 13.07 9.17 13.67 9.77L14.23 10.33C14.83 10.93 14.83 11.72 14.23 12.31L4.19 22.35C3.6 22.95 2.81 22.95 2.21 22.35Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M10.2 11.39L12.61 13.8M2.99 18.61L5.39 21.01', 'stroke-width': 1.1, class: 'wm-k'}],
  ['path', {d: 'M5.54 17.76L7.52 15.78', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M18.09 1.47C18.28 1.07 18.52 1.07 18.71 1.47L19.55 3.27C19.74 3.67 20.13 4.06 20.53 4.25L22.33 5.09C22.73 5.28 22.73 5.52 22.33 5.71L20.53 6.55C20.13 6.74 19.74 7.13 19.55 7.53L18.71 9.33C18.52 9.73 18.28 9.73 18.09 9.33L17.25 7.53C17.06 7.13 16.67 6.74 16.27 6.55L14.47 5.71C14.07 5.52 14.07 5.28 14.47 5.09L16.27 4.25C16.67 4.06 17.06 3.67 17.25 3.27Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.3, class: 'wm-a'}],
  ['path', {d: 'M8.57 2.06C8.71 1.78 8.89 1.78 9.03 2.06L9.64 3.27C9.78 3.54 10.06 3.82 10.33 3.96L11.54 4.57C11.82 4.71 11.82 4.89 11.54 5.03L10.33 5.64C10.06 5.78 9.78 6.06 9.64 6.33L9.03 7.54C8.89 7.82 8.71 7.82 8.57 7.54L7.96 6.33C7.82 6.06 7.54 5.78 7.27 5.64L6.06 5.03C5.78 4.89 5.78 4.71 6.06 4.57L7.27 3.96C7.54 3.82 7.82 3.54 7.96 3.27Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.2, class: 'wm-a'}],
  ['path', {d: 'M19.99 12.11C20.12 11.87 20.28 11.87 20.41 12.11L20.96 13.21C21.09 13.46 21.34 13.71 21.59 13.84L22.69 14.39C22.93 14.52 22.93 14.68 22.69 14.81L21.59 15.36C21.34 15.49 21.09 15.74 20.96 15.99L20.41 17.09C20.28 17.33 20.12 17.33 19.99 17.09L19.44 15.99C19.31 15.74 19.06 15.49 18.81 15.36L17.71 14.81C17.47 14.68 17.47 14.52 17.71 14.39L18.81 13.84C19.06 13.71 19.31 13.46 19.44 13.21Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.2, class: 'wm-a'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
