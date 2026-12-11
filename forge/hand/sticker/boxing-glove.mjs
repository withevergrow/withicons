// forge/hand/sticker/boxing-glove.mjs — a die-cut boxing glove standing up: a big round red fist with a thumb bump wrapped across its front, a knuckle crease and a lemon cuff band with a lace; replaces the generated drawing, an orange blob with an odd notch that read as a boot.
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

const FIST = 'M8.4 15.6C6.8 14.2 6 12.2 6.2 9.8C6.4 5.8 9.2 3 13 3C16.9 3 19.4 5.8 19.4 9.6C19.4 12.4 18.4 14.4 17.2 15.6Z'
const THUMB = 'M11 14.4C9.4 15.4 6.2 15.2 5.2 13.2C4.4 11.4 5.4 9.2 7.6 9.2C9 9.2 10 10.2 10.6 11.4Z'
const CUFF = rr(7.6, 15, 10.4, 6, 1.6)
export default function render() {
  return [
    ...paper(FIST + THUMB + CUFF),
    ['path', { d: CUFF, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M7.6 17.4H18', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }],
    ['path', { d: 'M12.8 17.4V20.2', stroke: INK, 'stroke-width': 1.1 }],
    // the glove (motion parts.A pulses it)
    ['path', { d: FIST, fill: C(1, '#FF4D5E'), class: 'wm-a' }],
    ['path', { d: 'M17.2 15.6C18.4 14.4 19.4 12.4 19.4 9.6C19.4 8 19 6.6 18.2 5.5C18.4 9.6 16.8 13.4 12.2 15.6Z', fill: C(4, '#B8243A'), opacity: 0.4, class: 'wm-a' }],
    ['path', { d: FIST, stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M12.2 8.2Q15 7.2 17.6 8.8', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5, class: 'wm-a' }],
    ['path', { d: THUMB, fill: C(1, '#FF4D5E'), stroke: INK, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M9.2 5.8Q10.4 4.6 12 4.4', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(4, 4.4, 1.7), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(21, 18.6, 1), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
