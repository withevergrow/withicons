// forge/hand/pixel/tickets-plane.mjs — a boarding pass: a clean ticket with round notches in both sides and a dashed tear line before a shaded stub, carrying one bold solid plane flying right (wm-s).
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink, + ticket tone (.28), = stub shade (.55), A plane (wm-s), o shine.
const SPRITE = [
'........................', // 0
'........................', // 1
'........................', // 2
'........................', // 3
'........................', // 4
'..####################..', // 5
'.#+++++++++++++++#====#.', // 6
'.#+o++++++AA+++++=====#.', // 7
'.#+o++++++AA+++++#====#.', // 8
'.#+++A++++AAA++++=====#.', // 9
'..#++AA+++AAA++++#===#..', // 10
'...#+AAAAAAAAAAA+===#...', // 11
'...#+AAAAAAAAAAA+#==#...', // 12
'..#++AA+++AAA++++====#..', // 13
'.#+++A++++AAA++++#====#.', // 14
'.#++++++++AA+++++=====#.', // 15
'.#++++++++AA+++++#====#.', // 16
'.#+++++++++++++++=====#.', // 17
'..####################..', // 18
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
  ['A', {}, 'wm-s'],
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
