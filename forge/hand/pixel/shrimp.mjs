// forge/hand/pixel/shrimp.mjs — a shrimp curled into a C: big head at the top right with an eye and a pointed rostrum, long antennae sweeping back over the body, four shell segments around the curl, little legs and a fanned tail tucked in at the bottom.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + shell tone (.28), = segment seams / shade (.55), e eye, o shine.
const SPRITE = [
'........................', // 0
'.........######.........', // 1
'........#......#.....##.', // 2
'.......#........#...#...', // 3
'...........######..#....', // 4
'........###++oo++##.....', // 5
'......##++=++++++++#....', // 6
'.....#++++=+++++e+++###.', // 7
'....#==+++=++++++++##...', // 8
'...#+++===#########.....', // 9
'...#+++++#..#..#........', // 10
'..#+++++#..#..#.........', // 11
'..#=====#...............', // 12
'..#+++++#...............', // 13
'..#++++++#....###.......', // 14
'...#===+++#..#+++#......', // 15
'...#+++====##++=++#.....', // 16
'....#+++++++#+++=++#....', // 17
'.....##+++++#++++=+#....', // 18
'.......#######++++#.....', // 19
'..............####......', // 20
'........................', // 21
'........................', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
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
