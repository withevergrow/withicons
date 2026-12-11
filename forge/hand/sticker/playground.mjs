// forge/hand/sticker/playground.mjs — a die-cut playground slide: a blue ladder up to a yellow platform with a handrail, and a thick red slide chute joined to the platform sweeping down to the right, on a strip of green grass; replaces the generated drawing, where a tall ladder and a thin, unjoined slide curve read as a letter A and a hook.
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

const RAILS = 'M4.8 19.6V6.2M9.6 19.6V6.2'
const RUNGS = 'M4.8 16.6H9.6M4.8 13.2H9.6'
const DECK = 'M4 8.6H11.2V10.4H4Z'
const CHUTE = 'M10.6 8.6C13.4 8.6 14.6 10.6 15.8 13.6C16.8 16 17.8 17 20.6 17V19.8C16.6 19.8 14.8 18.2 13.4 15C12.4 12.6 11.8 11.4 10.6 11.4Z'
const LIP = 'M11.2 9.8C13 9.8 14 11.6 15 14.2C16 16.6 17.4 18.4 20.4 18.4'
const GRASS = 'M3.2 20.2H20.8'
export default function render() {
  return [
    ...paper(DECK + CHUTE, [[RAILS, 1.6], [GRASS, 1.6]]),
    ['path', { d: GRASS, stroke: INK, 'stroke-width': 3 }],
    ['path', { d: GRASS, stroke: C(4, '#3FDDA4'), 'stroke-width': 1.6 }],
    // ladder
    ['path', { d: RAILS + RUNGS, stroke: INK, 'stroke-width': 3 }],
    ['path', { d: RAILS + RUNGS, stroke: C(2, '#5BC6FF'), 'stroke-width': 1.5 }],
    // platform
    ['path', { d: DECK, fill: C(3, '#FFD43B'), stroke: INK, 'stroke-width': 1.3 }],
    // the slide
    ['path', { d: CHUTE, fill: C(1, '#FF5470'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: LIP, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: spark(18.6, 5.4, 1.7), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(14.6, 3, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
