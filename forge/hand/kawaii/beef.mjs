// forge/hand/kawaii/beef.mjs: a steak: a rounded cut with a pale fat rim around strawberry meat, a round white bone near
// the rim and two pale marbling strokes; no face, so the bone never reads as an eye (replaces a brain/snail misread).
const FAT = 'var(--with-kawaii-fill-3, #FFD23A)'
const MEAT = 'var(--with-kawaii-fill-1, #FF6FA5)'
const BONE = 'var(--with-kawaii-shine, #FFFFFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

// the cut as cubic segments; the meat is the same outline pulled in toward its middle
const SEG = [[5.2, 6.2], [7.6, 4.2, 11.6, 3.6, 15.4, 4.4], [19.2, 5.2, 21.4, 8.2, 21, 11.8], [20.6, 15.8, 17.4, 19.6, 12.6, 19.8],
  [8.2, 20, 4.4, 18.2, 3.2, 14.6], [2.4, 11.8, 3, 8.2, 5.2, 6.2]]
function cut(k, cx = 12, cy = 12) {
  const m = (x, y) => `${r2(cx + (x - cx) * k)} ${r2(cy + (y - cy) * k)}`
  let d = `M${m(...SEG[0])}`
  for (let i = 1; i < SEG.length; i++) { const s = SEG[i]; d += `C${m(s[0], s[1])} ${m(s[2], s[3])} ${m(s[4], s[5])}` }
  return d + 'Z'
}
const OUTER = cut(1)
const INNER = cut(0.72, 12.2, 12)

export default function render() {
  return [
    ['path', { d: OUTER, fill: FAT, 'fill-opacity': 0.45, stroke: 'none' }],
    ['path', { d: INNER, fill: MEAT, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: OUTER, 'stroke-width': 2.2, class: 'wm-k' }],
    ['path', { d: disc(8.4, 9.6, 2.3), fill: BONE, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M10.2 15.6Q11.8 14.4 13.4 15.4Q14.6 16 15.6 15.2M13.4 9.6Q14.8 8.6 16.4 9.4Q17.2 9.8 17.6 11', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
