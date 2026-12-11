// forge/hand/pixel/squirrel.mjs — a squirrel sitting upright side-on, facing left: small round head with a pointed ear and eye, a light belly with tucked paws, and a big S-curled tail standing apart behind its back.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + fur tone (.28), = shade (.55), w light belly, e eye, o shine.
const SPRITE = [
'........................', // 0
'......#.......######....', // 1
'.....#+#.....#++++++#...', // 2
'....#+=+#...#++====++#..', // 3
'...#++++##..#+#....#=+#.', // 4
'..#+++++++#.##......#=+#', // 5
'.#+e++++++#.........#=+#', // 6
'.#+o+++++#.........#=+#.', // 7
'#+++++++#..........#=+#.', // 8
'.###+++#..........#=++#.', // 9
'...#+++##........#=++#..', // 10
'...#w+++=#......#=++#...', // 11
'..#wwww++=#....#=++#....', // 12
'..#w##w++=#...#=++#.....', // 13
'..#wwww+++=#.#=++#......', // 14
'..#wwww+++=#.#=++#......', // 15
'..#wwww++++=#.#=+#......', // 16
'..#wwww++++==#=+#.......', // 17
'...#ww##++++=##.........', // 18
'...####.#######.........', // 19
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
