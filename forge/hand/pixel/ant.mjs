// forge/hand/pixel/ant.mjs — an ant side-on facing right: a big oval abdomen, a small thorax and a round head joined in one solid chain, six bent legs from the thorax with feet, and two elbowed antennae (part A) reaching forward from the head.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine;
// part A: 'A' ink, 'a' tone, 'X' shade, 'O' shine; part S (badge): 'S' ink, 's' tone, 'Z' shade, 'Q' shine; 'D' deco.
const ROWS = [
  '........................', // 0
  '........................', // 1
  '........................', // 2
  '..................A...A.', // 3
  '.................A...A..', // 4
  '................A...A...', // 5
  '................A...A...', // 6
  '................####....', // 7
  '...#####.......#+o++#...', // 8
  '..#o++++#.....#+++#++#..', // 9
  '.#o+++++=#######+++++=#.', // 10
  '.#++++++=#++++#++++=#...', // 11
  '.#++++++=#+++=######....', // 12
  '.#+++++==#####..........', // 13
  '..#==+===##.##..........', // 14
  '...#####..#.#.#.........', // 15
  '.........#..#..#........', // 16
  '........#...#...#.......', // 17
  '.......#....#....#......', // 18
  '.....##....#.#...##.....', // 19
  '........................', // 20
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
  ['#', {}],
  ['a', { fill: F, 'fill-opacity': '0.28', class: 'wm-a' }],
  ['X', { fill: F, 'fill-opacity': '0.55', class: 'wm-a' }],
  ['A', { class: 'wm-a' }],
  ['O', { fill: W, class: 'wm-a' }],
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
