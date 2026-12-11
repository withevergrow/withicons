// forge/hand/pixel/kayak.mjs — a kayaker side-on: a slim pointed hull with a raised cockpit, a seated paddler, and a tilted double-blade paddle (part A) held across in front, both blades clear of the hull.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: '#' ink, '+' tone (.28), '=' shade (.55), 'o' shine (body wm-k);
// part A: 'A' ink, 'a' tone, 'X' shade, 'P' shine; part S: 'S' ink, 's' tone, 'Z' shade, 'Q' shine; 'D' deco.
const ROWS = [
  '........................', // 0
  '........................', // 1
  '........................', // 2
  '........................', // 3
  '........................', // 4
  '..........####..........', // 5
  '.AA......#o++=#.........', // 6
  'APaA.....#+++=#.........', // 7
  'AaaA......####.......AA.', // 8
  'AaaAAAAAA######.....AaaA', // 9
  'AaXAAAAAAAAAAAA.....AaaA', // 10
  '.AA......AAAAAAAAAAAAaXA', // 11
  '.........#+++=#AAAAAAXXA', // 12
  '.........#+===#......AA.', // 13
  '........########........', // 14
  '##......#======#......##', // 15
  '.######################.', // 16
  '...#o++++++++++++++=#...', // 17
  '......############......', // 18
  '........................', // 19
  '........................', // 20
  '........................', // 21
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
