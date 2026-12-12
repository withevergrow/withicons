// forge/hand/pixel/hand-coins.mjs — a stack of coins (part A: ellipse top face, two banded edges) floating a clear gap above an open palm-up hand: sleeve cuff, raised thumb and three stepped fingers.
// '#' ink  '+' tone  '=' shade  'o' shine | 'A' / 'a' / 'X' ink / tone / shade of the coins (wm-a)
const ROWS = [
  '........................', // 0
  '.............AAAAAAA....', // 1
  '...........AAoaaaaaaAA..', // 2
  '...........AaaaaaaaaaA..', // 3
  '...........AAaaaaaaaAA..', // 4
  '...........AXAAAAAAAXA..', // 5
  '...........AXXXXXXXXXA..', // 6
  '...........AXAAAAAAAXA..', // 7
  '...........AXXXXXXXXXA..', // 8
  '...........AAXXXXXXXAA..', // 9
  '.......##....AAAAAAA....', // 10
  '......#o+#..............', // 11
  '......#++#..............', // 12
  '.###..#++#..............', // 13
  '.#=####++############...', // 14
  '.#=#++++++++++++++++=#..', // 15
  '.#=#+++++++###########..', // 16
  '.#=#+++++++++++++++=#...', // 17
  '.#=#+++++++##########...', // 18
  '.#=#++++++++++++++=#....', // 19
  '.#=#=============###....', // 20
  '.#################......', // 21
  '........................', // 22
  '........................', // 23
]

export default function render() {
  return paint(ROWS)
}

// ---- cell map -> one merged row-run path per tone and part (the pixel style's construction) ----
const F = 'var(--with-pixel-fill, currentColor)'
const PAINT = [
  ['+', { fill: F, 'fill-opacity': '0.28' }],
  ['=', { fill: F, 'fill-opacity': '0.55' }],
  ['#', {}],
  ['a', { fill: F, 'fill-opacity': '0.28', class: 'wm-a' }],
  ['X', { fill: F, 'fill-opacity': '0.55', class: 'wm-a' }],
  ['A', { class: 'wm-a' }],
  ['s', { fill: F, 'fill-opacity': '0.28', class: 'wm-s' }],
  ['Z', { fill: F, 'fill-opacity': '0.55', class: 'wm-s' }],
  ['S', { class: 'wm-s' }],
  ['D', { class: 'wm-deco' }],
  ['o', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
function paint(rows) {
  const out = []
  for (const [ch, attrs] of PAINT) {
    let d = ''
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== ch) continue
        let n = 1
        while (row[x + n] === ch) n++
        d += `M${x} ${y}h${n}v1h-${n}z`
        x += n - 1
      }
    })
    if (d) out.push(['path', { d, ...attrs }])
  }
  return out
}
