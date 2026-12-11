// forge/hand/pixel/squirrel.mjs — a squirrel sitting upright side-on, facing left: round head with a pointed ear, eye and nose, a light belly with a tucked paw, and a big bushy tail curling up behind its back with a clear gap from the body.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + fur tone (.28), = shade (.55), w light belly, e eye, o shine.
const SPRITE = [
'........................', // 0
'...............##.......', // 1
'....#.......###+=##.....', // 2
'...##......#++++++=##...', // 3
'...#=#.....#+++++++=#...', // 4
'..#+++##..#+++++++++=#..', // 5
'.#+o+++#..#+++++#+++=#..', // 6
'#++e++++#.#++++#.#+++=#.', // 7
'#+++++++#.#++++#.#+++=#.', // 8
'.##+++++#.#+++#..#+++=#.', // 9
'...#+++++#.####..#+++=#.', // 10
'...#+++++=#......#+++=#.', // 11
'..#ww++++=#......#+++=#.', // 12
'..#w##++++=#.....#+++=#.', // 13
'..#ww#++++=#....#+++=#..', // 14
'..#www++++=#....#+++=#..', // 15
'..#www++++=#...#+++=#...', // 16
'..#wwww++++=###++++=#...', // 17
'..#+www++++=#+++++=#....', // 18
'...#www++++=#++++=#.....', // 19
'...#+www++++=#+=##......', // 20
'....############........', // 21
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
