// forge/hand/pixel/plane-landing.mjs — the pixel plane-takeoff aeroplane mirrored to descend nose-down to the right (same grey tone body, ink outline, shade rim, shine) over the same solid runway bar (part A); replaces the blue off-palette plane and dotted ground line.
// The plane cells are plane-takeoff's, flipped top to bottom; the shade rim and shine are re-lit from the top left.
const PLANE = [
  '..................###...',
  '................##++#...',
  '...............#++++#...',
  '..............#+++++#...',
  '.....#######.#+++++#....',
  '....#+++++++#++++++#....',
  '.....##+++++++++++#.....',
  '.......##++++++++#......',
  '.........#++++++#.......',
  '........#+++++++#.......',
  '.......#++++++++#.......',
  '....###+++++++++#.......',
  '...#++++++++#+++#.......',
  '....#+++++##.#++#.......',
  '.....#+++#....#++#......',
  '......#++#.....##.......',
  '.......#+#.....#........',
  '........##..............',
]
const RUNWAY = '.AAAAAAAAAAAAAAAAAAAAAA.'

function rows() {
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  // flip: plane-takeoff row y (1..18) lands on row 19 - y
  PLANE.forEach((r, i) => [...r].forEach((c, x) => { g[18 - i][x] = c }))
  // re-light: tone cells on the inner bottom-right rim become shade
  const solidInk = (x, y) => g[y] && (g[y][x] === '#' || g[y][x] === '.' || g[y][x] === undefined)
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++)
    if (g[y][x] === '+' && (solidInk(x + 1, y) || solidInk(x, y + 1))) g[y][x] = '='
  g[8][9] = 'o'; g[12][7] = 'o'; g[12][8] = 'o'
  for (const y of [21, 22]) g[y] = RUNWAY.split('')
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
