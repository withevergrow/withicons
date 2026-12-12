// forge/hand/pixel/rat.mjs — a rat side-on facing right, following the redesigned skeleton: an arched egg body that
// slopes down to a pointed snout with a nose pixel and a 1x2 eye, a round ear with a shaded inner ear, two feet and a
// long tail that leaves the rump and curls forward under the body (the generated sprite was a heavy lumpy block).
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine;
// part A: 'A' ink.
const ROWS = [
  '........................', // 0
  '........................', // 1
  '........................', // 2
  '........................', // 3
  '........................', // 4
  '............###.........', // 5
  '...........#=++#........', // 6
  '...........#=++#........', // 7
  '.......#####=++##.......', // 8
  '.....##o++++####+#......', // 9
  '....#oo+++++++++++#.....', // 10
  '...#o++++++++++++++#....', // 11
  '...#+++++++++++#++++#...', // 12
  '...#+++++++++++#+++++#..', // 13
  '...#+++++++++++++++++##.', // 14
  '...#=+++++++++++++++++#.', // 15
  '....#==+++++++++#####...', // 16
  '...A.############.......', // 17
  '..A.....##....##........', // 18
  '..A.....................', // 19
  '...AAAAAA...............', // 20
  '........................', // 21
  '........................', // 22
  '........................', // 23
]

const F = 'var(--with-pixel-fill, currentColor)'
const W = 'var(--with-pixel-shine, #FFFFFF)'
// one merged row-run path per character, painted back to front
const PAINT = [
  ['+', { fill: F, 'fill-opacity': '0.28' }],
  ['=', { fill: F, 'fill-opacity': '0.55' }],
  ['#', { class: 'wm-k' }],
  ['A', { class: 'wm-a' }],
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
