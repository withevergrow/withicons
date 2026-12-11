// forge/hand/sketch/align-top.mjs: a long pencilled top rule with a tall and a short block hanging flush from it
// (shared top edge, different heights): align-bottom mirrored.
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
export default function render() {
  return [
    ['path', { d: 'M6.2 16.4l2.8-2.2M6.4 18.6l2.6-2.1M15.6 11.7l2.6-2.1', ...HATCH }],
    ['path', { d: 'M1.9 2.75Q7 2.55 12.1 2.85Q17.2 3.05 22.1 2.8', 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: 'M2.2 3Q7.1 2.85 12 2.95Q17 3.05 21.8 2.9', class: 'wm-k' }],
    ['path', { d: 'M5.6 4.9Q7.6 4.75 9.6 4.9Q10.25 5 10.25 5.6Q10.35 12 10.2 18.4Q10.15 19.2 9.4 19.2Q7.6 19.3 5.6 19.15Q4.85 19.1 4.85 18.35Q4.75 12 4.9 5.5Q4.95 4.85 6.4 4.8', class: 'wm-a' }],
    ['path', { d: 'M14.3 4.9Q16.6 4.75 18.8 4.9Q19.45 5 19.45 5.6Q19.5 8.8 19.4 11.9Q19.35 12.65 18.6 12.7Q16.5 12.8 14.4 12.65Q13.7 12.6 13.7 11.85Q13.65 8.7 13.75 5.5Q13.8 4.85 15.2 4.8', class: 'wm-a' }],
  ]
}
