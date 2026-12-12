// forge/hand/line/ice-cream-bowl.mjs — a sundae: two round scoops stacked over a bowl rim with a cherry on top (replaces
// the lumpy cloud that read as a cabbage or muffin).
export default function render() {
  return [
    ['path', { d: 'M3.5 13.5H20.5C20.5 16.75 16.75 18.75 12 18.75C7.25 18.75 3.5 16.75 3.5 13.5Z' }],
    ['path', { d: 'M12 18.75V21.25M8.5 21.25H15.5' }],
    ['path', { d: 'M6.92 13.5A3.25 3.25 0 1 1 12 9.75A3.25 3.25 0 1 1 17.08 13.5', class: 'wm-a' }],
    ['circle', { cx: 12, cy: 6.75, r: 1.5, class: 'wm-a' }],
    ['path', { d: 'M12 5.25C12 4 12.75 3 14 2.5', class: 'wm-a' }],
  ]
}
