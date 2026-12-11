// forge/hand/duo/clover.mjs: a four-leaf clover: four tinted heart lobes on the diagonals, one short vein each, and a short curved accent stem; no specks.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const CX = 12, CY = 10.75
const r2 = v => Math.round(v * 100) / 100
// one heart lobe pointing at the centre, drawn along -y, baked at angle a
const HEART = [['M', [0, -1.75]], ['C', [-1.75, -2.5], [-4.25, -4], [-4.25, -6.25]], ['C', [-4.25, -7.75], [-3, -8.75], [-1.9, -8.75]], ['C', [-1, -8.75], [-0.25, -8.25], [0, -7.5]],
  ['C', [0.25, -8.25], [1, -8.75], [1.9, -8.75]], ['C', [3, -8.75], [4.25, -7.75], [4.25, -6.25]], ['C', [4.25, -4], [1.75, -2.5], [0, -1.75]], ['Z']]
const bake = (segs, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  return segs.map(([k, ...p]) => k + (p.length ? ' ' + p.map(([x, y]) => `${r2(CX + x * c - y * s)} ${r2(CY + x * s + y * c)}`).join(' ') : '')).join(' ')
}
const ANG = [-45, 45, 135, 225]
const LOBES = ANG.map(a => bake(HEART, a)).join(' ')
const VEINS = ANG.map(a => bake([['M', [0, -4]], ['L', [0, -6]]], a)).join(' ')
export default function render() {
  return [
    ['path', { d: LOBES, ...TONE }],
    ['path', { d: `M${CX} ${CY + 1.5} C${CX} ${CY + 5} ${CX + 0.75} ${CY + 8.25} ${CX + 2.5} ${CY + 10.75}`, stroke: ACC, class: 'wm-a' }],
    ['path', { d: LOBES }],
    ['path', { d: VEINS }],
  ]
}
