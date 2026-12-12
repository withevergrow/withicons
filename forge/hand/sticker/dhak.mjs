// forge/hand/sticker/dhak.mjs — a die-cut dhak: a big barrel drum lying on its side, a tan skin head facing left and a rim at the right, red hoops, a few gold cross cords, and two drumsticks crossed above it; replaces the generated drawing, a dark ink-heavy barrel whose spiky top read as pineapple leaves.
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

// barrel: bulging top and bottom between the two heads
const BODY = 'M5.4 9.4C9 8.2 15 8.2 18.6 9.4C19.6 11.2 19.6 17.4 18.6 19.2C15 20.4 9 20.4 5.4 19.2Z'
const HEAD = oval(5.4, 14.3, 2.1, 4.9)
const RIM = 'M18.6 9.4C19.6 11.2 19.6 17.4 18.6 19.2'
const HOOPS = 'M8.4 8.9C7.6 11.2 7.6 17.4 8.4 19.7M15.8 8.9C16.6 11.2 16.6 17.4 15.8 19.7'
// cross cords between the hoops (motion parts.A pulses them)
const CORDS = 'M8.3 10.4L15.9 12.4L8.2 14.4L15.9 16.4L8.3 18.4'
const STICKS = 'M12.4 7.2L17.4 2.4M14.8 7.6L20.6 4.6'
export default function render() {
  return [
    ...paper(BODY + HEAD, [[STICKS, 1.6]]),
    // drumsticks behind the drum
    ['path', { d: STICKS, stroke: INK, 'stroke-width': 2.6 }],
    ['path', { d: STICKS, stroke: C(4, '#FFD43B'), 'stroke-width': 1.2 }],
    ['path', { d: 'M17.4 2.4h.01M20.6 4.6h.01', stroke: INK, 'stroke-width': 2.6 }],
    ['path', { d: BODY, fill: C(1, '#E07A3F') }],
    ['path', { d: 'M5.4 16.6C9 17.6 15 17.6 18.9 16.6C18.9 17.6 18.8 18.6 18.6 19.2C15 20.4 9 20.4 5.4 19.2Z', fill: SHADOW, opacity: 0.16 }],
    ['path', { d: HOOPS, stroke: INK, 'stroke-width': 2.4 }],
    ['path', { d: HOOPS, stroke: C(3, '#FF5470'), 'stroke-width': 1.3 }],
    ['path', { d: CORDS, stroke: INK, 'stroke-width': 1.8, 'stroke-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: CORDS, stroke: C(4, '#FFD43B'), 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: BODY, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: RIM, stroke: C(3, '#FF5470'), 'stroke-width': 0.9 }],
    ['path', { d: HEAD, fill: C(2, '#F5D9A8'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: oval(5.4, 14.3, 1.1, 2.9), stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.3 }],
    ['path', { d: 'M10.4 10.4Q12 10 13.8 10.4', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: spark(3.6, 4.4, 1.6), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
