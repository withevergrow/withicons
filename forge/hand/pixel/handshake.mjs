// forge/hand/pixel/handshake.mjs — a cuffed handshake: a pale hand from the left lays its thumb across the top, a mid-tone
// hand from the right folds three ink-separated fingers down over it, pale fingertips show below; shaded cuffs slant in.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, 'l' pale tone (.1), '+' tone (.28), '=' shade (.55), 'o' shine
const ROWS = [
  '........................', // 0
  '........................', // 1
  '........................', // 2
  '........................', // 3
  '........................', // 4
  '....##............##....', // 5
  '...#===#....#####===#...', // 6
  '...#===#####++++#===#...', // 7
  '..#===#lllll###++#===#..', // 8
  '..#===#lollllll#+#===#..', // 9
  '..#===#llllllll#+#===#..', // 10
  '.#===#lll######+++#===#.', // 11
  '.#===#####+++#++++#===#.', // 12
  '.#==##+++#+++#+++++#==#.', // 13
  '..####+++#+++#+++++###..', // 14
  '....#+++#+++#+++++#.....', // 15
  '....#+++#+++#+++##l#....', // 16
  '.....###+++#+++#lll#....', // 17
  '.......#+++#+++#ll#.....', // 18
  '........###+++####......', // 19
  '..........#+++#.........', // 20
  '...........###..........', // 21
  '........................', // 22
  '........................', // 23
]

const F = 'var(--with-pixel-fill, currentColor)'
const W = 'var(--with-pixel-shine, #FFFFFF)'
// one merged row-run path per character, painted back to front
const PAINT = [
  ['l', { fill: F, 'fill-opacity': '0.1' }],
  ['+', { fill: F, 'fill-opacity': '0.28' }],
  ['=', { fill: F, 'fill-opacity': '0.55' }],
  ['#', {}],
  ['o', { fill: W, class: 'wm-shine' }],
]

export default function render() {
  const out = []
  for (const [ch, attrs] of PAINT) {
    let d = ''
    ROWS.forEach((row, y) => {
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
