// forge/hand/pixel/dolphin.mjs — a dolphin mid-leap, arched like a smile: rounded melon forehead and short beak at the left, eye, a dorsal fin on the back, a light belly, a small flipper and the tail curling up to forked flukes at the top right.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + body tone (.28), = fin, flukes and flipper shade (.55), w light belly, e eye, o shine.
const SPRITE = [
'........................', // 0
'........................', // 1
'........................', // 2
'.................##..##.', // 3
'.................#=##=#.', // 4
'..........#.......#==#..', // 5
'..........##.......#=#..', // 6
'....####..#=#......#+#..', // 7
'...#++++##===#....#++#..', // 8
'..#+o+++++++++##.#+++#..', // 9
'..#++e++++++++++#++++#..', // 10
'##+++++++++++++++++++#..', // 11
'#+++++++++++++++++++#...', // 12
'###+++++++++++++++++#...', // 13
'..##wwwwwwwwwwwwwww#....', // 14
'....##wwwwwwwwwww##.....', // 15
'......##===######.......', // 16
'........#=#.............', // 17
'........##..............', // 18
'........................', // 19
'........................', // 20
'........................', // 21
'........................', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
  ['w', SHINE, 'wm-k'],
  ['=', SHADE, 'wm-k'],
  ['+', TONE, 'wm-k'],
  ['#e', {}, 'wm-k'],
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
