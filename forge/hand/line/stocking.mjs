// forge/hand/line/stocking.mjs — a Christmas stocking: a rounded cuff with a hanging loop, a straight leg, a round
// heel and a full curved toe pointing right, heel and toe marked by clean arcs (was a lumpy foot with a flat patch).
export default function render() {
  return [
    ['path', { d: 'M8 6.5V15C8 18.5 10.25 21.5 13.5 21.5H17.25A3.25 3.25 0 0 0 17.25 15H16C14.75 15 14 14.25 14 13V6.5', class: 'wm-k' }],
    ['path', { d: 'M7.5 3H14.5A1.75 1.75 0 0 1 14.5 6.5H7.5A1.75 1.75 0 0 1 7.5 3Z', class: 'wm-k' }],
    ['path', { d: 'M8.05 17C10 17 11.5 18.75 11.75 21.4M16.75 15.05C15.75 16.75 15.75 19.75 16.75 21.45' }],
  ]
}
