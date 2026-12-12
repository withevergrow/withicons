// forge/hand/sticker/helicopter.mjs — a die-cut helicopter in side view: a round candy cabin with a big windscreen, a slim tail boom and fin, a lemon rotor on a mast and two clear landing skids; replaces the generated drawing, whose tail and skids merged into a clumsy blob.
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

const CAB = 'M5 12.3C5 9.9 7.2 8.6 10.1 8.6C13.2 8.6 15.4 10.1 15.4 12.6C15.4 15 13.4 16.3 10.4 16.3C7.2 16.3 5 14.8 5 12.3Z'
const BOOM = 'M14.6 11.1L19.4 10.7L19.4 12.3L14.8 13.9Z'
const FIN = 'M18.4 12.3L19.4 8.2Q19.6 7.6 20.2 7.8L20.6 8Q21 8.2 21 8.8L20.6 12.3Z'
const BLADE = 'M4.6 5.2H15.6A0.8 0.8 0 0 1 15.6 6.8H4.6A0.8 0.8 0 0 1 4.6 5.2Z'
const MAST = 'M10.1 6.8V8.6'
const SKID = 'M8.1 16.2L7.6 18.6M12.6 16.2L13.1 18.6M4.6 18.6H15.4Q16.3 18.6 16.6 17.7'
export default function render() {
  return [
    ...paper(CAB + BOOM + FIN + BLADE, [[MAST, 1.5], [SKID, 1.5]]),
    ['path', { d: BOOM + FIN, fill: C(1, '#FF6FB5') }],
    ['path', { d: BOOM + FIN, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: CAB, fill: C(1, '#FF6FB5') }],
    // windscreen at the nose
    ['path', { d: 'M5.9 11.8C6.1 10.3 7.4 9.7 9.6 9.6V11.8Z', fill: C(2, '#5BC6FF') }],
    ['path', { d: 'M5.9 11.8C6.1 10.3 7.4 9.7 9.6 9.6V11.8Z', stroke: INK, 'stroke-width': 1 }],
    ['path', { d: CAB, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: MAST + SKID, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: BLADE, fill: C(3, '#FFD43B'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M12.6 14.6Q14 14.2 14.4 13', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: 'M6.6 11.1Q6.9 10.6 7.6 10.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(20.6, 3.4, 1.6), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(20.4, 18.6, 1), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
