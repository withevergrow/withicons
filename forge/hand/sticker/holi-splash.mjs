// forge/hand/sticker/holi-splash.mjs — a die-cut Holi burst: four bold powder splashes in pink, yellow, blue and green fanning out from their meeting point, with loose colour drops between them; replaces the generated drawing, a dark spiky blot that read as a sun or a splat.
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

// one splash, pointing up from the centre, in its own frame
const SPL = [[0, -1.4], [1.7, -2.4], [3, -5.3], [2.9, -6.9], [3.6, -7.4], [3.9, -8.4], [3.1, -9], [2.4, -9.6], [1.5, -9.1], [1.3, -8.5], [0.5, -9.4], [-1.1, -9.4], [-1.6, -8.6], [-2.6, -9.2], [-3.8, -8.2], [-3.2, -7], [-3.4, -5.2], [-1.8, -2.4], [0, -1.4]]
function splash(a, s) {
  const c = Math.cos(a), n = Math.sin(a)
  const p = SPL.map(([x, y]) => `${f(12 + (x * c - y * n) * s)} ${f(12 + (x * n + y * c) * s)}`)
  let d = `M${p[0]}`
  for (let i = 1; i < p.length; i += 3) d += `C${p[i]} ${p[i + 1]} ${p[i + 2]}`
  return d + 'Z'
}
const R = Math.PI / 180
const SPLASHES = [[-45, C(1, '#FF6FB5')], [45, C(2, '#FFD43B')], [135, C(3, '#5BC6FF')], [225, C(4, '#3FDDA4')]].map(([a, fill]) => [splash(a * R, 1), fill])
const DROPS = [[12.6, 3.6, 1.1], [20.2, 12.8, 0.95], [11.4, 20.4, 1.1], [3.8, 11.2, 0.95]]
const PUFF = circ(12, 12, 2.2)
export default function render() {
  const all = SPLASHES.map(s => s[0]).join('')
  const drops = DROPS.map(([x, y, r]) => circ(x, y, r))
  const dropFill = [C(2, '#FFD43B'), C(3, '#5BC6FF'), C(4, '#3FDDA4'), C(1, '#FF6FB5')]
  const out = [...paper(all + PUFF + drops.join(''))]
  // the splashes (motion parts.A spins them slowly)
  for (const [d, fill] of SPLASHES) out.push(['path', { d, fill, class: 'wm-a' }])
  out.push(['path', { d: all, stroke: INK, 'stroke-width': 1.2, class: 'wm-a' }])
  // loose drops (motion parts.S twinkles them)
  drops.forEach((d, i) => out.push(['path', { d, fill: dropFill[i], stroke: INK, 'stroke-width': 1, class: 'wm-s' }]))
  out.push(['path', { d: 'M8.4 7.1Q8.4 6.2 9.2 5.8M15.6 7.1Q15.6 6.2 14.8 5.8', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }])
  out.push(['path', { d: spark(20.6, 3.4, 1.5), fill: ACC('#A98BFF'), class: 'wm-deco' }])
  out.push(['path', { d: spark(3.4, 20.6, 1), fill: ACC('#A98BFF'), class: 'wm-deco' }])
  return out
}
