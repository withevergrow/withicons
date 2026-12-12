// forge/hand/pixel/heart-pair.mjs — two separate hearts offset on the diagonal: a smaller shaded heart behind at the upper left and a larger tone heart (part A) in front at the lower right, cut from the back one by a 1px paper gap; replaces the merged grey lump.
// '#' ink  '+' tone  '=' shade  'o' shine | 'A' / 'a' / 'X' / 'o' ink, tone, shade, shine of the front heart (wm-a)
const BACK = [
  '.###.###.',
  '#===#===#',
  '#=======#',
  '#=======#',
  '.#=====#.',
  '..#===#..',
  '...#=#...',
  '....#....',
]
const FRONT = [
  '..####.####..',
  '.#aaaa#aaaa#.',
  'Aaoaaaaaaaaa#',
  'Aaoaaaaaaaaa#',
  'Aaaaaaaaaaaa#',
  'AaaaaaaaaaaX#',
  '.AaaaaaaaaX#.',
  '..AaaaaaaX#..',
  '...AaaaaX#...',
  '....AaaX#....',
  '.....AX#.....',
  '......A......',
]
const BX = 4, BY = 4, FX = 9, FY = 9

function rows() {
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  BACK.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') g[BY + y][BX + x] = c }))
  // paper gap round the front heart
  const front = (x, y) => FRONT[y - FY] && FRONT[y - FY][x - FX] && FRONT[y - FY][x - FX] !== '.'
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (front(x + dx, y + dy)) g[y][x] = '.'
  }
  FRONT.forEach((r, y) => [...r].forEach((c, x) => {
    if (c === '.') return
    g[FY + y][FX + x] = c === '#' ? 'A' : c
  }))
  g[BY + 1][BX + 1] = 'o'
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
