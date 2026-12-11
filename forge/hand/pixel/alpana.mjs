// forge/hand/pixel/alpana.mjs — a symmetric rangoli flower: four round tone petals pointing in to an ink-ringed shaded centre with a dark pip, and four plus-shaped dots (part A) on the diagonals; replaces the busy lattice of blobs.
// Built on the 24 grid with 4-fold symmetry about (12,12): one north petal rotated four times.
const PETAL = { 1: [10, 13], 2: [9, 14], 3: [8, 15], 4: [8, 15], 5: [9, 14], 6: [10, 13], 7: [11, 12] }
const DISK = { 8: [10, 13], 9: [9, 14], 10: [8, 15], 11: [8, 15], 12: [8, 15], 13: [8, 15], 14: [9, 14], 15: [10, 13] }
const DOTS = [[5, 5], [18, 5], [5, 18], [18, 18]]

function rows() {
  const inSpan = (m, x, y) => m[y] && x >= m[y][0] && x <= m[y][1]
  // rotate 90deg about the grid centre: (x, y) -> (y, 23 - x) and back
  const petal = (x, y) => inSpan(PETAL, x, y) || inSpan(PETAL, y, 23 - x) || inSpan(PETAL, 23 - x, 23 - y) || inSpan(PETAL, 23 - y, x)
  const disk = (x, y) => inSpan(DISK, x, y)
  const on = (x, y) => x >= 0 && y >= 0 && x < 24 && y < 24 && (petal(x, y) || disk(x, y))
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (!on(x, y)) continue
    const edge = nb.some(([dx, dy]) => !on(x + dx, y + dy))
    const ring = disk(x, y) && nb.some(([dx, dy]) => !disk(x + dx, y + dy))
    g[y][x] = edge || ring ? '#' : disk(x, y) ? '=' : '+'
  }
  // petal shade: the inner bottom-right rim of each petal
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++)
    if (g[y][x] === '+' && (g[y][x + 1] === '#' || g[y + 1][x] === '#')) g[y][x] = '='
  // centre pip and shine
  for (const [x, y] of [[11, 11], [12, 11], [11, 12], [12, 12]]) g[y][x] = '#'
  g[10][10] = 'o'; g[3][9] = 'o'
  for (const [cx, cy] of DOTS) for (const [dx, dy] of [[0, 0], ...nb]) g[cy + dy][cx + dx] = 'A'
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
