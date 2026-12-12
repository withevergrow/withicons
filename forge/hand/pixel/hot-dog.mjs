// forge/hand/pixel/hot-dog.mjs — a long hot dog side-on: a light bun (back lip and a rounded front half with a shaded base) holding a darker sausage whose rounded ends poke out past the bun, a white zig-zag of mustard along the top.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + bun tone (.28), = bun shade (.55), s / A sausage shade and ink (wm-a), m mustard (wm-a), o shine.
const SPRITE = [
'........................', // 0
'........................', // 1
'........................', // 2
'........................', // 3
'........................', // 4
'........................', // 5
'.......##########.......', // 6
'.....##+oo+++++++##.....', // 7
'..AAAAAAAAAAAAAAAAAAAA..', // 8
'.AssmmssmmssmmssmmssssA.', // 9
'.AssssmmssmmssmmssmmssA.', // 10
'.AssssssssssssssssssssA.', // 11
'.As##################sA.', // 12
'..A#+oo+++++++++++++#A..', // 13
'...#o+++++++++++++++#...', // 14
'...#=++++++++++++++=#...', // 15
'....##============##....', // 16
'......############......', // 17
'........................', // 18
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
  ['=', SHADE, 'wm-k'],
  ['+', TONE, 'wm-k'],
  ['#', {}, 'wm-k'],
  ['o', SHINE, 'wm-shine'],
  ['s', SHADE, 'wm-a'],
  ['A', {}, 'wm-a'],
  ['m', SHINE, 'wm-a'],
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
