// forge/hand/sketch/bamboo.mjs: one clean bamboo culm in pencil, four segments split by three flared node bands,
// with two simple leaves springing from the nodes on alternate sides and hachure down the shaded side.
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
export default function render() {
  return [
    ['path', { d: 'M11.6 10.8l1.2-1.2M11.6 15.8l1.3-1.3M11.6 20.8l1.3-1.3M11.7 5.6l1-1', ...HATCH, class: 'wm-k' }],
    // culm segments
    ['path', { d: 'M9.6 2.5Q11.2 2.3 12.9 2.5L12.9 6.3M9.6 2.5L9.6 6.3M9.7 8L9.7 11.3M12.9 8L12.9 11.3M9.8 13L9.8 16.3M13 13L13 16.3M9.9 18L9.9 21.6M13.1 18L13.1 21.6', class: 'wm-k' }],
    // node bands
    ['path', { d: 'M8.8 7.1Q11.3 7.5 13.8 7.1M8.9 12.1Q11.4 12.5 13.9 12.1M9 17.1Q11.5 17.5 14 17.1', class: 'wm-k' }],
    // leaves
    ['path', { d: 'M13.8 7.1Q14.6 3.6 21 2.8Q19.6 7.8 13.8 7.1M8.9 12.1Q7.6 8.4 2.6 8.2Q4 13 8.9 12.1', class: 'wm-a' }],
  ]
}
