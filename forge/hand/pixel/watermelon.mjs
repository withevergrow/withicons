// forge/hand/pixel/watermelon.mjs — a half-moon watermelon slice: juicy red flesh with a white glint and three dark seeds, a pale inner rind and a deep green rind band around the curve.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink outline, r flesh (fill), p pale rind (c4), g green rind (c2), k seeds (c3, wm-s), o shine.
const SPRITE = [
'........................', // 0
'........................', // 1
'........................', // 2
'........................', // 3
'........................', // 4
'........................', // 5
'........................', // 6
'........................', // 7
'.######################.', // 8
'.#gpoorrrrrrrrrrrrrrpg#.', // 9
'.#gporrkrrrrrrrrkrrrpg#.', // 10
'.#gpprrkrrrrrrrrkrrppg#.', // 11
'..#gprrrrrrrrrrrrrrpg#..', // 12
'..#ggprrrrrrkrrrrrpgg#..', // 13
'...#gpprrrrrkrrrrppg#...', // 14
'....#ggpprrrrrrppgg#....', // 15
'.....#ggppppppppgg#.....', // 16
'......##gggggggg##......', // 17
'........########........', // 18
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
  ['r', { fill: 'var(--with-pixel-fill, #F2545B)' }, 'wm-k'],
  ['p', { fill: 'var(--with-pixel-c4, #D8F5C8)' }, 'wm-k'],
  ['g', { fill: 'var(--with-pixel-c2, #2F9E44)' }, 'wm-k'],
  ['#', {}, 'wm-k'],
  ['k', { fill: 'var(--with-pixel-c3, #1A1A1A)' }, 'wm-s'],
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
