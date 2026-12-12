// forge/hand/pixel/dholak.mjs — a dholak in side view: a barrel body that bulges top and bottom, a shaded drum head at each end behind an ink rim, and the rope lacing (part A) as one clean zigzag across the body; replaces the cross-hatched ellipse.
// '#' ink  '+' tone  '=' shade  'o' shine | 'A' ink of the lacing (wm-a)
const SPAN = { 5: [7, 16], 6: [4, 19], 7: [2, 21], 8: [2, 21], 9: [1, 22], 10: [1, 22], 11: [1, 22], 12: [1, 22], 13: [1, 22], 14: [1, 22], 15: [2, 21], 16: [2, 21], 17: [4, 19], 18: [7, 16] }
const RIM_L = 5, RIM_R = 18 // ink rims between the heads and the body
// lacing zigzag: top points and bottom points it runs between, inside the body (rows 7..16)
const ZIG = [[6, 8], [17, 11], [6, 14], [17, 16]]

function rows() {
  const on = (x, y) => SPAN[y] && x >= SPAN[y][0] && x <= SPAN[y][1]
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (!on(x, y)) continue
    const edge = nb.some(([dx, dy]) => !on(x + dx, y + dy))
    if (edge || x === RIM_L || x === RIM_R) g[y][x] = '#'
    else if (x < RIM_L || x > RIM_R) g[y][x] = '=' // the two drum heads
    else g[y][x] = on(x, y + 1) && !nb.some(([dx, dy]) => !on(x + dx, y + 1 + dy)) ? '+' : '='
  }
  // shine on the left head and the body top
  g[9][2] = 'o'; g[7][7] = 'o'; g[7][8] = 'o'
  // lacing: a 1px stepped line between each pair of zigzag points
  for (let i = 0; i < ZIG.length - 1; i++) {
    const [x0, y0] = ZIG[i], [x1, y1] = ZIG[i + 1]
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    for (let k = 0; k <= n; k++) g[Math.round(y0 + ((y1 - y0) * k) / n)][Math.round(x0 + ((x1 - x0) * k) / n)] = 'A'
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
