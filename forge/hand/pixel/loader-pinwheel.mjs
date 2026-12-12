// forge/hand/pixel/loader-pinwheel.mjs — a paper pinwheel seen face-on: four identical kite-shaped vanes swirling round a pinned hub with clear gaps between them, light and shaded vanes alternating, a glint on the light ones.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + light vane tone (.28), = shaded vane (.55), o shine.
const SPRITE = [
'........................', // 0
'............######......', // 1
'.....#......#oo+++#.....', // 2
'....#=#.....#o+++++#....', // 3
'...#==#.....#+++++++#...', // 4
'..#====#....#++++++++#..', // 5
'.#======#...#++++++##...', // 6
'.#=======#..#+++++#.....', // 7
'.#========#.#++++#......', // 8
'.#========#.#+++#.......', // 9
'.#=========##+##........', // 10
'.#############..........', // 11
'..........#############.', // 12
'........##+##=========#.', // 13
'.......#+++#.#========#.', // 14
'......#++++#.#========#.', // 15
'.....#+++++#..#=======#.', // 16
'...##++++++#...#======#.', // 17
'..#++++++++#....#====#..', // 18
'...#+++++++#.....#==#...', // 19
'....#+++++o#.....#=#....', // 20
'.....#+++oo#......#.....', // 21
'......######............', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
  ['=', SHADE, 'wm-k'],
  ['+', TONE, 'wm-k'],
  ['#', {}, 'wm-k'],
  ['o', SHINE, 'wm-shine'],
]

function runsD(chs) {
  let d = ''
  SPRITE.forEach((row, j) => {
    let i = 0
    while (i < row.length) {
      if (!chs.includes(row[i])) { i++; continue }
      let k = i
      while (k < row.length && chs.includes(row[k])) k++
      d += `M${i} ${j}h${k - i}v1h${i - k}z`
      i = k
    }
  })
  return d
}

export default function render() {
  const out = []
  for (const [chs, attrs, cls] of PAINT) {
    const d = runsD(chs)
    if (d) out.push(['path', cls ? { d, ...attrs, class: cls } : { d, ...attrs }])
  }
  return out
}
