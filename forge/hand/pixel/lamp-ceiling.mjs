// forge/hand/pixel/lamp-ceiling.mjs — a pendant lamp: a ceiling canopy and a cord down to a shaded dome, with a glowing bulb and three rays (part A) beneath.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine (body wm-k);
// part A: 'A' ink, 'a' tone, 'X' shade, 'P' shine; part S: 'S' ink, 's' tone, 'Z' shade, 'Q' shine; 'D' deco.
const ROWS = [
  '........########........', // 0
  '.........#====#.........', // 1
  '...........##...........', // 2
  '...........##...........', // 3
  '...........##...........', // 4
  '...........##...........', // 5
  '...........##...........', // 6
  '..........####..........', // 7
  '........##o++=##........', // 8
  '.......#o++++++=#.......', // 9
  '......#o+++++++==#......', // 10
  '.....#+++++++++===#.....', // 11
  '....#+++++++++++===#....', // 12
  '...#++++++++++++++==#...', // 13
  '..####################..', // 14
  '.........APaaaA.........', // 15
  '.........AaaaaA.........', // 16
  '..........AAAA..........', // 17
  '......AA..........AA....', // 18
  '.....AA.....AA.....AA...', // 19
  '....AA......AA......AA..', // 20
  '............AA..........', // 21
  '........................', // 22
  '........................', // 23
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
