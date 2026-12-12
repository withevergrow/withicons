// forge/hand/duo/shankh.mjs: a conch (shankh) lying on the diagonal: pointed spire up-right with two whorl ridges, a swelling body whorl, an accent flared opening and a short siphonal tip down-left.
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// drawn upright on the grid, then rotated 42 degrees clockwise about the centre (baked, no transform attribute)
const A = (42 * Math.PI) / 180, S = 0.94
const rot = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => {
  const dx = (x - 12) * S, dy = (y - 12) * S
  return `${f(12 + dx * Math.cos(A) - dy * Math.sin(A))} ${f(12 + dx * Math.sin(A) + dy * Math.cos(A))}`
})
const SHELL = rot('M12 1.5 L14.25 5 C15.75 5.25 16.5 6.25 16.25 7.75 C18.75 8.25 20.25 10.5 20 13 C19.75 16.25 17.5 18.5 14.25 19.5 L12.25 22.5 L10.5 19.5 C7 18.75 4.5 16 4.25 12.75 C4 10.25 5.5 8.25 7.75 7.75 C7.5 6.25 8.25 5.25 9.75 5 Z')
const RIDGES = rot('M9.75 5 C11.25 5.65 12.75 5.65 14.25 5 M7.75 7.75 C10.5 8.75 13.5 8.75 16.25 7.75')
const MOUTH = rot('M14 10 C18.25 11 19 15 14.25 18.75 C12.25 16 12 12.75 14 10 Z')
export default function render() {
  return [
    ['path', { d: SHELL, ...TINT, class: 'wm-k' }],
    ['path', { d: SHELL, class: 'wm-k' }],
    ['path', { d: RIDGES, class: 'wm-k' }],
    ['path', { d: MOUTH, ...TINT, class: 'wm-a' }],
    ['path', { d: MOUTH, stroke: ACC, class: 'wm-a' }],
  ]
}
