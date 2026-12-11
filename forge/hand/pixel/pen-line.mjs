// forge/hand/pixel/pen-line.mjs: a chunky pen sprite on the diagonal (cap band, shaded barrel, ferrule ring, tapered nib) whose tip writes straight onto a bold two-pixel line (wm-a) right under it.
// Cell-aligned pixel art on the 24 grid (one row of ART per pixel row, cell i spans [i, i + 1]).
const ART = [
  '........................', // 0
  '...................#....', // 1
  '..................#+#...', // 2
  '.................#+++#..', // 3
  '................#+++==#.', // 4
  '...............##++==#..', // 5
  '..............#+##==#...', // 6
  '.............#+o+###....', // 7
  '............#+o+==#.....', // 8
  '...........#+o+==#......', // 9
  '..........#+o+==#.......', // 10
  '.........#+o+==#........', // 11
  '........#+o+==#.........', // 12
  '.......#+++==#..........', // 13
  '......###+==#...........', // 14
  '.....#++##=#............', // 15
  '.....#++=##.............', // 16
  '.....#+==#..............', // 17
  '....#+=##...............', // 18
  '....##..................', // 19
  '...AAAAAAAAAAAAAAAAAAA..', // 20
  '...AAAAAAAAAAAAAAAAAAA..', // 21
  '........................', // 22
  '........................', // 23
]
// legend: # ink, + tone, = shade, o shine, A the written line (ink, wm-a)
const FILL = 'var(--with-pixel-fill, currentColor)'
const LAYERS = [
  ['+', { fill: FILL, 'fill-opacity': '0.28' }], ['=', { fill: FILL, 'fill-opacity': '0.55' }], ['#', {}],
  ['A', { class: 'wm-a' }],
  ['o', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
function cells(ch) {
  let d = ''
  ART.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== ch) continue
      let n = 1
      while (row[x + n] === ch) n++
      d += `M${x} ${y}h${n}v1h-${n}z`
      x += n - 1
    }
  })
  return d
}
export default function render() {
  const out = []
  for (const [ch, attrs] of LAYERS) { const d = cells(ch); if (d) out.push(['path', { d, ...attrs }]) }
  return out
}
