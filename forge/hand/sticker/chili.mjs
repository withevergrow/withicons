// forge/hand/sticker/chili.mjs — a die-cut chili pepper: a glossy red pod that curves from a green calyx at the top left down to a tip that flicks up at the bottom right, with a curly green stem; replaces the generated drawing, a yellow-and-pink crescent that read as a banana or a horn.
const f = v => +v.toFixed(2)
const INK = 'var(--with-sticker-ink, #1D1530)'
const EDGE = 'var(--with-sticker-edge, #FFFFFF)'
const SHINE = 'var(--with-sticker-shine, #FFFFFF)'
const SHADOW = 'var(--with-sticker-shadow, #1D1530)'
const C = (n, hex) => `var(--with-sticker-c${n}, ${hex})`
const ACC = hex => `var(--with-sticker-accent, ${hex})`

// translate an absolute path (M L H V C Q A Z)
function shift(d, dx, dy) {
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(f(v + dx)))
    else if (c === 'V') n.forEach(v => o.push(f(v + dy)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(n[i], n[i + 1], n[i + 2], n[i + 3], n[i + 4], f(n[i + 5] + dx), f(n[i + 6] + dy))
    else for (let i = 0; i < n.length; i += 2) o.push(f(n[i] + dx), f(n[i + 1] + dy))
    return c + o.join(' ')
  })
}
const spark = (cx, cy, r) => `M${f(cx)} ${f(cy - r)}Q${f(cx + r * 0.2)} ${f(cy - r * 0.2)} ${f(cx + r)} ${f(cy)}Q${f(cx + r * 0.2)} ${f(cy + r * 0.2)} ${f(cx)} ${f(cy + r)}Q${f(cx - r * 0.2)} ${f(cy + r * 0.2)} ${f(cx - r)} ${f(cy)}Q${f(cx - r * 0.2)} ${f(cy - r * 0.2)} ${f(cx)} ${f(cy - r)}Z`
const oval = (cx, cy, rx, ry) => { const k = 0.552; return `M${f(cx - rx)} ${f(cy)}C${f(cx - rx)} ${f(cy - ry * k)} ${f(cx - rx * k)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)}C${f(cx + rx * k)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - ry * k)} ${f(cx + rx)} ${f(cy)}C${f(cx + rx)} ${f(cy + ry * k)} ${f(cx + rx * k)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)}C${f(cx - rx * k)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + ry * k)} ${f(cx - rx)} ${f(cy)}Z` }
const circ = (cx, cy, r) => oval(cx, cy, r, r)
// rounded rectangle
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// the die-cut paper: soft offset shadow, hairline, white border; fills = closed silhouette, lines = [[d, width]]
function paper(fills, lines = []) {
  const out = []
  const lay = (dx, dy, paint, grow, extra) => {
    if (fills) out.push(['path', { d: shift(fills, dx, dy), fill: paint, stroke: paint, 'stroke-width': f(4.4 + grow), ...extra }])
    for (const [d, w] of lines) out.push(['path', { d: shift(d, dx, dy), stroke: paint, 'stroke-width': f(w + 4.4 + grow), ...extra }])
  }
  lay(0.5, 0.8, SHADOW, 0, { opacity: 0.22, class: 'wm-shadow' })
  lay(0, 0, 'currentColor', 0.64, { opacity: 0.3 })
  lay(0, 0, EDGE, 0, {})
  return out
}

const BODY = 'M5.2 9C4.8 13 6.6 17.2 10.6 19.3C13.6 20.9 17.6 20.7 20.1 18.9C20.6 18.5 20.3 17.8 19.7 17.9C16.9 18.3 14.4 17.2 12.8 14.9C11.4 12.8 10.9 10.6 10.7 8.8C10.5 7.2 9 6.4 7.7 6.5C6.3 6.6 5.3 7.6 5.2 9Z'
const CALYX = 'M4.6 9.4C4.7 7.2 6 5.8 7.9 5.8C9.7 5.8 11.1 6.9 11.2 9C10.3 8.3 9.6 9.1 8.6 8.4C7.6 9.3 6.8 8.5 6 9C5.4 9.4 5 9.2 4.6 9.4Z'
const STEM = 'M8 6Q7.6 3.6 10.2 2.8'
export default function render() {
  return [
    ...paper(BODY + CALYX, [[STEM, 1.6]]),
    ['path', { d: BODY, fill: C(1, '#FF4D4D') }],
    // darker belly
    ['path', { d: 'M10.6 15.2C11.9 17 14.4 18.4 17.4 18.3C15.2 19.9 12.6 19.9 10.6 19.3C8.6 18.2 7.2 16.6 6.4 14.8C7.6 15.6 9.2 15.8 10.6 15.2Z', fill: C(4, '#B8243A'), opacity: 0.45 }],
    ['path', { d: BODY, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M6.7 11.4Q7 14.4 9.3 16.6', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    // calyx and stem (motion parts.A wiggles them about the top)
    ['path', { d: STEM, stroke: INK, 'stroke-width': 3.1, class: 'wm-a' }],
    ['path', { d: STEM, stroke: C(2, '#3FDDA4'), 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: CALYX, fill: C(2, '#3FDDA4'), stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: spark(18.6, 5.6, 1.8), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(15.4, 10.2, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
