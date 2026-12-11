// forge/hand/kawaii/kanban.mjs: a kanban board, inked rounded frame holding three pastel card columns of different
// heights (to do, doing, done), each split into stacked task cards; replaces the flat yellow box with bars.
const CARD = ['var(--with-kawaii-fill-1, #FF6FA5)', 'var(--with-kawaii-fill-3, #FFD23A)', 'var(--with-kawaii-fill-4, #45D99A)']
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BOARD = 'M5 2.75H19A2.25 2.25 0 0 1 21.25 5V19A2.25 2.25 0 0 1 19 21.25H5A2.25 2.25 0 0 1 2.75 19V5A2.25 2.25 0 0 1 5 2.75Z'
const r2 = n => Math.round(n * 100) / 100
const card = (x, y, w, h, r = 1) =>
  `M${r2(x + r)} ${y}H${r2(x + w - r)}Q${r2(x + w)} ${y} ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}Q${r2(x + w)} ${r2(y + h)} ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}Q${x} ${r2(y + h)} ${x} ${r2(y + h - r)}V${r2(y + r)}Q${x} ${y} ${r2(x + r)} ${y}Z`

// x, bottom, divider ys (one line per extra card)
const COLS = [[4.7, 18.6, [12.1]], [10.05, 11.4, []], [15.4, 15.4, []]]
const W = 3.9, TOP = 4.65

export default function render() {
  const out = [['path', { d: BOARD, fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.18, stroke: 'none' }]]
  let ink = '', div = '', shine = ''
  COLS.forEach(([x, b, ys], i) => {
    const d = card(x, TOP, W, r2(b - TOP))
    out.push(['path', { d, fill: CARD[i], 'fill-opacity': 0.85, stroke: 'none', class: 'wm-a' }])
    ink += d
    for (const y of ys) div += `M${x} ${y}H${r2(x + W)}`
    shine += `M${r2(x + 0.9)} ${r2(TOP + 2.2)}V${r2(TOP + 1.4)}Q${r2(x + 0.9)} ${r2(TOP + 0.9)} ${r2(x + 1.4)} ${r2(TOP + 0.9)}`
  })
  out.push(['path', { d: shine, stroke: SHINE, 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }])
  out.push(['path', { d: ink + div, 'stroke-width': 0.95, class: 'wm-a' }])
  out.push(['path', { d: BOARD, 'stroke-width': 1.7, class: 'wm-k' }])
  return out
}
