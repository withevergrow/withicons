// forge/hand/duo/toran.mjs: a doorway toran: a taut cord strung with accent marigold beads, hung with three broad tinted mango leaves (the centre one longest).
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// a mango leaf hanging from (cx, top): narrow stalk, widest a third of the way down, pointed tip
const leaf = (cx, top, len, w) => {
  const t = top + len
  return `M${f(cx)} ${f(top)} C${f(cx + w * 1.35)} ${f(top + len * 0.22)} ${f(cx + w * 1.1)} ${f(top + len * 0.7)} ${f(cx)} ${f(t)} ` +
    `C${f(cx - w * 1.1)} ${f(top + len * 0.7)} ${f(cx - w * 1.35)} ${f(top + len * 0.22)} ${f(cx)} ${f(top)} Z`
}
const SIDE = leaf(4.5, 5.5, 11, 1.9) + ' ' + leaf(19.5, 5.5, 11, 1.9)
const MID = leaf(12, 5.5, 15, 2.2)
export default function render() {
  return [
    ['path', { d: SIDE, ...TINT, class: 'wm-a' }],
    ['path', { d: MID, ...TINT }],
    ['path', { d: 'M2 4 H22 M4.5 4 V5.5 M12 4 V5.5 M19.5 4 V5.5' }],
    ['path', { d: SIDE, class: 'wm-a' }],
    ['path', { d: MID }],
    ['path', { d: 'M12 9 V15.5' }],
    ...[[8.25, 4], [15.75, 4]].map(([cx, cy]) => ['circle', { cx, cy, r: 1.75, fill: ACC, stroke: 'none', class: 'wm-deco' }]),
    ...[[2.25, 4], [21.75, 4]].map(([cx, cy]) => ['circle', { cx, cy, r: 1.25, fill: ACC, stroke: 'none', class: 'wm-deco' }]),
  ]
}
