// forge/hand/kawaii/timer-reset.mjs: a stopwatch face inside a sky reset arrow that sweeps back to the start.
export default function render() {
  return [
    ['path', { d: 'M10.4 1.4H13.600000000000001A1 1 0 0 1 14.600000000000001 2.4V2.8A1 1 0 0 1 13.600000000000001 3.8H10.4A1 1 0 0 1 9.4 2.8V2.4A1 1 0 0 1 10.4 1.4Z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M3.8 13.4a8.2 8.2 0 1 0 16.4 0a8.2 8.2 0 1 0 -16.4 0Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M10.4 1.4H13.600000000000001A1 1 0 0 1 14.600000000000001 2.4V2.8A1 1 0 0 1 13.600000000000001 3.8H10.4A1 1 0 0 1 9.4 2.8V2.4A1 1 0 0 1 10.4 1.4Z', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M12 3.8L12 5.15', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: 'M3.8 13.4a8.2 8.2 0 1 0 16.4 0a8.2 8.2 0 1 0 -16.4 0Z', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M8.6 10.6A4.5 4.5 0 1 1 7.6 14.4M8.2 8.4V11H10.8', 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M12 11.6V13.6L13.4 14.4', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M18.6 5.6L19.8 6.8', 'stroke-width': 1.7, class: 'wm-k' }],
  ]
}
