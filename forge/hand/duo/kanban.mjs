// forge/hand/duo/kanban.mjs: a kanban board: a tinted board with three columns of rounded accent cards of different heights (two, one and two cards).
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BOARD = 'M5 3 H19 A2 2 0 0 1 21 5 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V5 A2 2 0 0 1 5 3 Z'
const card = (x, y0, y1) => `M${x - 0.75} ${y0} H${x + 0.75} V${y1} H${x - 0.75} Z`
const CARDS = [card(7.25, 6.75, 10.25), card(7.25, 13.25, 17.25), card(12, 6.75, 12.25), card(16.75, 6.75, 9.25), card(16.75, 12.25, 14.75)].join(' ')
export default function render() {
  return [
    ['path', { d: BOARD, ...TONE }],
    ['path', { d: BOARD }],
    ['path', { d: CARDS, stroke: ACC, 'stroke-width': 2.25, class: 'wm-a' }],
  ]
}
