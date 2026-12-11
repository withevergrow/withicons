// forge/hand/pixel/sun-snow.mjs — a rayed sun in the upper left and a clean six-arm pixel snowflake (part A, spinning) in the lower right, kept apart by a clear gap.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine (body wm-k);
// part A: 'A' ink, 'a' tone, 'X' shade, 'P' shine; part S: 'S' ink, 's' tone, 'Z' shade, 'Q' shine; 'D' deco.
const ROWS = [
  '......##................', // 0
  '.##...##...##...........', // 1
  '.##........##...........', // 2
  '.....####...............', // 3
  '....#o+++#..............', // 4
  '...#o++++=#.............', // 5
  '##.#+++++=#.##..........', // 6
  '##.#+++++=#.##..........', // 7
  '...#++++==#.............', // 8
  '....#====#..............', // 9
  '.##..####...............', // 10
  '.##..............A......', // 11
  '......##....A...AAA...A.', // 12
  '......##....AA...A...AA.', // 13
  '.............AA..A..AA..', // 14
  '..............AA.A.AA...', // 15
  '...............AAAAA....', // 16
  '................APA.....', // 17
  '...............AAAAA....', // 18
  '..............AA.A.AA...', // 19
  '.............AA..A..AA..', // 20
  '............AA...A...AA.', // 21
  '............A...AAA...A.', // 22
  '.................A......', // 23
]

const F = 'var(--with-pixel-fill, currentColor)'
const W = 'var(--with-pixel-shine, #FFFFFF)'
// one merged row-run path per character, painted back to front
const PAINT = [
  ['+', { fill: F, 'fill-opacity': '0.28', class: 'wm-k' }],
  ['=', { fill: F, 'fill-opacity': '0.55', class: 'wm-k' }],
  ['#', { class: 'wm-k' }],
  ['a', { fill: F, 'fill-opacity': '0.28', class: 'wm-a' }],
  ['X', { fill: F, 'fill-opacity': '0.55', class: 'wm-a' }],
  ['A', { class: 'wm-a' }],
  ['P', { fill: W, class: 'wm-a' }],
  ['s', { fill: F, 'fill-opacity': '0.28', class: 'wm-s' }],
  ['Z', { fill: F, 'fill-opacity': '0.55', class: 'wm-s' }],
  ['S', { class: 'wm-s' }],
  ['Q', { fill: W, class: 'wm-s' }],
  ['o', { fill: W, class: 'wm-shine' }],
  ['D', { class: 'wm-deco' }],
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
