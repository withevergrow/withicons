// forge/hand/pixel/cable.mjs — two chunky plugs (prongs part A) joined by a bold 2px cord that drops, loops up and drops again in a clean wave; replaces the thin wobbling cord.
// '#' ink  '+' tone  '=' shade  'o' shine | 'A' ink of the moving part (wm-a)
const ROWS = [
  '........................', // 0
  '....A..A................', // 1
  '....A..A................', // 2
  '...######...............', // 3
  '...#o+++#....####.......', // 4
  '...#++++#...######......', // 5
  '...#+++=#..###..###.....', // 6
  '...#====#..##....##.....', // 7
  '....#==#...##....##.....', // 8
  '.....##....##....##.....', // 9
  '.....##....##....##.....', // 10
  '.....##....##....##.....', // 11
  '.....##....##....##.....', // 12
  '.....##....##....##.....', // 13
  '.....##....##...#++#....', // 14
  '.....##....##..#o++=#...', // 15
  '.....###..###..#+++=#...', // 16
  '......######...#+++=#...', // 17
  '.......####....#====#...', // 18
  '...............######...', // 19
  '................A..A....', // 20
  '................A..A....', // 21
  '........................', // 22
  '........................', // 23
]

export default function render() {
  return paint(ROWS)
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
