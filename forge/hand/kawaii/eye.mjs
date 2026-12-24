// forge/hand/kawaii/eye.mjs: a big sparkling sky-blue eye with upper lashes
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M4.6 7.9L3 5.9M8.1 5.7L7.2 3.3M12 4.9V2.4M15.9 5.7L16.8 3.3M19.4 7.9L21 5.9', 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M1.9 13.2C4.3 8.4 7.9 5.6 12 5.6C16.1 5.6 19.7 8.4 22.1 13.2C19.7 17.7 16.1 20.2 12 20.2C7.9 20.2 4.3 17.7 1.9 13.2ZM7.1 12.9C7.1 10.19 9.29 8 12 8C14.71 8 16.9 10.19 16.9 12.9C16.9 15.61 14.71 17.8 12 17.8C9.29 17.8 7.1 15.61 7.1 12.9Z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M1.9 13.2C4.3 8.4 7.9 5.6 12 5.6C16.1 5.6 19.7 8.4 22.1 13.2C19.7 17.7 16.1 20.2 12 20.2C7.9 20.2 4.3 17.7 1.9 13.2Z', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M7.1 12.9C7.1 10.19 9.29 8 12 8C14.71 8 16.9 10.19 16.9 12.9C16.9 15.61 14.71 17.8 12 17.8C9.29 17.8 7.1 15.61 7.1 12.9Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M9.5 12.9C9.5 11.52 10.62 10.4 12 10.4C13.38 10.4 14.5 11.52 14.5 12.9C14.5 14.28 13.38 15.4 12 15.4C10.62 15.4 9.5 14.28 9.5 12.9Z', fill: 'currentColor', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M9.05 11.1C9.05 10.41 9.61 9.85 10.3 9.85C10.99 9.85 11.55 10.41 11.55 11.1C11.55 11.79 10.99 12.35 10.3 12.35C9.61 12.35 9.05 11.79 9.05 11.1ZM13.25 14.8C13.25 14.44 13.54 14.15 13.9 14.15C14.26 14.15 14.55 14.44 14.55 14.8C14.55 15.16 14.26 15.45 13.9 15.45C13.54 15.45 13.25 15.16 13.25 14.8Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.92, stroke: 'none', class: 'wm-a'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
