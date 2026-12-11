// forge/hand/pixel/badge-percent.mjs: a clean eight-lobe pixel rosette (V notches between round lobes, shaded rim, shine arc) carrying a bold percent: two solid 3x3 dots and a three-pixel diagonal bar (wm-a, pulses).
// Cell-aligned pixel art on the 24 grid (one row of ART per pixel row, cell i spans [i, i + 1]).
const ART = [
  '........................', // 0
  '.......####..####.......', // 1
  '......#++++##++++#......', // 2
  '.....#+o++++++++++#.....', // 3
  '.....#o+++++++++++#.....', // 4
  '...###++++++++++++###...', // 5
  '..#+o+++++++++++++++=#..', // 6
  '.#+o+++@@@+++++@@++++=#.', // 7
  '.#+++++@@@++++@@@++++=#.', // 8
  '.#+++++@@@+++@@@+++++=#.', // 9
  '.#++++++++++@@@++++++=#.', // 10
  '..#++++++++@@@++++++=#..', // 11
  '..#+++++++@@@+++++++=#..', // 12
  '.#+++++++@@@+++++++++=#.', // 13
  '.#++++++@@@+++@@@++++=#.', // 14
  '.#+++++@@@++++@@@++++=#.', // 15
  '.#+++++@@+++++@@@++++=#.', // 16
  '..#+++++++++++++++===#..', // 17
  '...###+++++++++++=###...', // 18
  '.....#+++++++++++=#.....', // 19
  '.....#=++++==++++=#.....', // 20
  '......#====##====#......', // 21
  '.......####..####.......', // 22
  '........................', // 23
]
// legend: # ink, + tone, = shade, o shine, @ percent ink (wm-a)
const FILL = 'var(--with-pixel-fill, currentColor)'
const LAYERS = [
  ['+', { fill: FILL, 'fill-opacity': '0.28' }], ['=', { fill: FILL, 'fill-opacity': '0.55' }], ['#', {}],
  ['@', { class: 'wm-a' }],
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
