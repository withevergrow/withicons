// forge/hand/pixel/regex.mjs — the ".*" of a regular expression, scaled up: a bold six-armed asterisk (outlined tone arms, shaded rim, ink hub) at the upper right and a big round dot (part A) on the baseline at the lower left; replaces the tiny asterisk and stray dot.
// Arms are thick segments rasterised on the 24 grid around the hub; pure arithmetic, deterministic.
const HUB = [15, 9.5], R = 6.6, W = 1.75 // hub centre, arm length, half thickness
const ANG = [90, 30, 150]
const DOT = [6, 18], DR = 3.2

function rows() {
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  const seg = (px, py, a) => {
    const ux = Math.cos((a * Math.PI) / 180), uy = Math.sin((a * Math.PI) / 180)
    const dx = px - HUB[0], dy = py - HUB[1]
    const t = Math.max(-R, Math.min(R, dx * ux + dy * uy))
    return Math.hypot(dx - t * ux, dy - t * uy) <= W
  }
  const star = (x, y) => ANG.some(a => seg(x + 0.5, y + 0.5, a))
  const dot = (x, y) => Math.hypot(x + 0.5 - DOT[0], y + 0.5 - DOT[1]) <= DR
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  for (const [on, ink, tone, shade] of [[star, '#', '+', '='], [dot, 'A', 'a', 'X']]) {
    for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
      if (!on(x, y)) continue
      if (nb.some(([dx, dy]) => !on(x + dx, y + dy))) g[y][x] = ink
      else g[y][x] = !on(x + 2, y) || !on(x, y + 2) ? shade : tone
    }
  }
  return g.map(r => r.join(''))
}

export default function render() {
  return paint(rows())
}

// ---- cell map -> one merged row-run path per tone and part (the pixel style's construction) ----
const F = 'var(--with-pixel-fill, currentColor)'
const PAINT = [
  ['+', { fill: F, 'fill-opacity': '0.28' }],
  ['=', { fill: F, 'fill-opacity': '0.55' }],
  ['#', {}],
  ['a', { fill: F, 'fill-opacity': '0.28', class: 'wm-a' }],
  ['X', { fill: F, 'fill-opacity': '0.55', class: 'wm-a' }],
  ['A', { class: 'wm-a' }],
  ['s', { fill: F, 'fill-opacity': '0.28', class: 'wm-s' }],
  ['Z', { fill: F, 'fill-opacity': '0.55', class: 'wm-s' }],
  ['S', { class: 'wm-s' }],
  ['D', { class: 'wm-deco' }],
  ['o', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
function paint(rows) {
  const out = []
  for (const [ch, attrs] of PAINT) {
    let d = ''
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== ch) continue
        let n = 1
        while (row[x + n] === ch) n++
        d += `M${x} ${y}h${n}v1h-${n}z`
        x += n - 1
      }
    })
    if (d) out.push(['path', { d, ...attrs }])
  }
  return out
}
