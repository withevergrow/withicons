// forge/hand/pixel/droplet-off.mjs — a clear symmetric teardrop (tone, shaded right side and base, a glint) cut by a one-pixel diagonal slash (part S) that runs past it at both ends, with a one-pixel moat on both sides.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine;
// part A: 'A' ink, 'a' tone, 'X' shade, 'O' shine; part S (badge): 'S' ink, 's' tone, 'Z' shade, 'Q' shine; 'D' deco.
const ROWS = [
  '........................', // 0
  '........................', // 1
  '..S.....................', // 2
  '...S........#...........', // 3
  '....S......#+#..........', // 4
  '.....S.....#+#..........', // 5
  '......S...#+++#.........', // 6
  '.......S..#+++#.........', // 7
  '........S.+++==#........', // 8
  '.........S.+++==#.......', // 9
  '.......#+.S.+++==#......', // 10
  '.......#+o.S.++==#......', // 11
  '......#+o++.S.++==#.....', // 12
  '......#+o+++.S.+==#.....', // 13
  '......#++++++.S.==#.....', // 14
  '......#+++++++.S.=#.....', // 15
  '.......#+++++++.S.......', // 16
  '.......#++++++==.S......', // 17
  '........#++++===#.S.....', // 18
  '.........#=====#...S....', // 19
  '..........#####.....S...', // 20
  '.....................S..', // 21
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
