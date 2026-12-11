// forge/hand/sketch/signal-zero.mjs — the signal-high layout with every bar emptied: faint pencil outlines of the three
// rising bars, only short inked stubs at their feet, and the same small end dot, so it reads as zero bars.
const PENCIL = { 'stroke-width': 0.5, 'stroke-opacity': 0.5 }
export default function render() {
  return [
    ['path', { d: 'M4.5 15.6Q4.55 17.4 4.5 18.6M9.4 10.8Q9.5 14.5 9.4 18.6M14.3 6.6Q14.4 12.5 14.3 18.6', ...PENCIL, class: 'wm-k' }],
    ['path', { d: 'M4.55 18.9Q4.5 19.6 4.6 20.1M9.4 18.9Q9.45 19.6 9.35 20.1M14.3 18.9Q14.35 19.6 14.25 20.1', class: 'wm-k' }],
    ['path', { d: 'M19.6 19.5Q19.6 19.6 19.4 19.6Q19.3 19.6 19.2 19.5Q19.2 19.3 19.4 19.2Q19.6 19.1 19.8 19.3Q19.9 19.5 19.7 19.7Q19.5 19.8 19.1 19.5', class: 'wm-a' }],
  ]
}
