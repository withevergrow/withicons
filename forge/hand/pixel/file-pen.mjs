// forge/hand/pixel/file-pen.mjs — a whole page with a folded dog-ear (fold shaded) and a pencil (part S: eraser, ink ferrule, shaded barrel, wood cone, lead tip) lying across its lower-right corner with a 1px paper gap; replaces the chewed page.
// '#' ink  '+' tone  '=' shade  'o' shine | 'S' / 's' / 'Z' ink / tone / shade of the pencil (wm-s)
const PAGE = [
  '........................', // 0
  '..#########.............', // 1
  '..#o++++++#=#...........', // 2
  '..#+++++++#==#..........', // 3
  '..#+++++++#===#.........', // 4
  '..#+++++++#####.........', // 5
  '..#++++++++++=#.........', // 6
  '..#++++++++++=#.........', // 7
  '..#++++++++++=#.........', // 8
  '..#++++++++++=#.........', // 9
  '..#++++++++++=#.........', // 10
  '..#++++++++++=#.........', // 11
  '..#++++++++++=#.........', // 12
  '..#++++++++++=#.........', // 13
  '..#++++++++++=#.........', // 14
  '..#++++++++++=#.........', // 15
  '..#++++++++++=#.........', // 16
  '..#++++++++++=#.........', // 17
  '..#++++++++++=#.........', // 18
  '..#++++++++++=#.........', // 19
  '..#==========##.........', // 20
  '..#############.........', // 21
  '........................', // 22
  '........................', // 23
]
// pencil, one diagonal row-run per line: [y, x, cells] — eraser (s), ferrule (S), barrel (Z), wood (s), lead (S)
const PENCIL = [
  [6, 20, 'SS'],
  [7, 19, 'SssS'],
  [8, 18, 'SssS'],
  [9, 17, 'SSSS'],
  [10, 16, 'SZZS'],
  [11, 15, 'SZZS'],
  [12, 14, 'SZZS'],
  [13, 13, 'SZZS'],
  [14, 12, 'SZZS'],
  [15, 11, 'SssS'],
  [16, 10, 'SsS'],
  [17, 10, 'SS'],
  [18, 10, 'S'],
]

function rows() {
  const g = PAGE.map(r => r.split(''))
  const pen = new Set()
  for (const [y, x, cells] of PENCIL) [...cells].forEach((c, i) => { g[y][x + i] = c; pen.add(`${x + i},${y}`) })
  // a one-cell paper gap round the pencil
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (pen.has(`${x},${y}`) || g[y][x] === '.') continue
    let near = false
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (pen.has(`${x + dx},${y + dy}`)) near = true
    if (near) g[y][x] = '.'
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
