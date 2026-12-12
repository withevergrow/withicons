// forge/hand/kawaii/bamboo.mjs: two straight mint bamboo culms tapering upward, each split into segments by ringed
// nodes, with three pointed leaves fanning from the upper nodes; replaces the lumpy bone-like stalks.
const STALK = 'var(--with-kawaii-fill-4, #45D99A)'
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100

// tapering culm: bottom centre x, width at bottom/top, top y; nodes = ys
const culm = (cx, wb, wt, top, bot = 21.25) => {
  const r = wt / 2
  return `M${r2(cx - wb / 2)} ${bot}V${r2(top + r)}` +
    `Q${r2(cx - wt / 2)} ${top} ${cx} ${top}Q${r2(cx + wt / 2)} ${top} ${r2(cx + wb / 2)} ${r2(top + r)}V${bot}Z`
}
const nodes = (cx, wb, ys) => ys.map(y => `M${r2(cx - wb / 2 - 0.35)} ${y}H${r2(cx + wb / 2 + 0.35)}`).join('')
// pointed leaf from base (x, y) to tip (tx, ty), half-width w
const leaf = (x, y, tx, ty, w) => {
  const dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w
  const p = (t, s) => `${r2(x + dx * t + nx * s)} ${r2(y + dy * t + ny * s)}`
  return `M${x} ${y}C${p(0.3, 1.3)} ${p(0.75, 0.9)} ${tx} ${ty}C${p(0.75, -0.9)} ${p(0.3, -1.3)} ${x} ${y}Z`
}

const A = culm(7.25, 4.6, 4, 2.75)
const B = culm(14.5, 4.6, 4, 7)
const LEAVES = leaf(16.5, 10.5, 22.25, 4.5, 2.1) + leaf(16.75, 11.25, 22.5, 13.5, 1.8) + leaf(5.25, 8.25, 1.5, 3.25, 1.7)

export default function render() {
  return [
    ['path', { d: A + B, fill: STALK, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: LEAVES, fill: LEAF, 'fill-opacity': 0.85, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.25 5.5V6.75M6.25 10.25V12.75M13.5 9.75V10.25M13.5 13.75V15', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: LEAVES, 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: A + B, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: nodes(7.25, 4.6, [8.5, 14.5]) + nodes(14.5, 4.6, [12, 16.75]), 'stroke-width': 1.15, class: 'wm-k' }],
  ]
}
