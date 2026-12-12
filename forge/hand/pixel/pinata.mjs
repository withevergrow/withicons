// forge/hand/pixel/pinata.mjs — a donkey pinata hanging from a rope: boxy body, neck and head with tall ears and an eye, stubby legs, covered in zig-zag fringe stripes of three tones, with confetti pixels around.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + / = / w fringe stripes (tone .28, shade .55, light), R rope, c confetti (wm-deco); the donkey and rope sway together (wm-a).
const SPRITE = [
'........................', // 0
'.........RRR............', // 1
'..........R.....c...c...', // 2
'...##.##..R.............', // 3
'...##.##..R.......c.....', // 4
'...#=#=#..R.............', // 5
'..#=====#.R..........c..', // 6
'##+=+=+=#.R.............', // 7
'#+#+++++#.R.............', // 8
'###+w+w+#.R.............', // 9
'...#wwwww############...', // 10
'....#w=w=w=w=w=w=w=w=##.', // 11
'....#=================#.', // 12
'....#=+=+=+=+=+=+=+=+=#.', // 13
'..c.#++++++++++++++++#..', // 14
'....#+w+w+w+w+w+w+w+w#..', // 15
'....#wwwwwwwwwwwwwwww#c.', // 16
'.....#=w=#=w=w#w=w=##...', // 17
'.....#==#.####.#==#.....', // 18
'.....#+=#......#+=#.....', // 19
'.....####......####.....', // 20
'........................', // 21
'........................', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
  ['=', SHADE, 'wm-a'],
  ['+', TONE, 'wm-a'],
  ['w', SHINE, 'wm-a'],
  ['#R', {}, 'wm-a'],
  ['c', {}, 'wm-deco'],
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
