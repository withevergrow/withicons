// forge/hand/pixel/chili.mjs — a plump red chili: a thick J-curved pod (shade body, tone highlight band, shine pixels) with a cupped green cap (c2) and a crooked stem (the wiggling A part); replaces the thin sliver.
const MAP = [
  '........................', // 0
  '..........AA............', // 1
  '.........A..............', // 2
  '........................', // 3
  '......ggggg.............', // 4
  '.....ggggggg............', // 5
  '........................', // 6
  '.....+=====.............', // 7
  '....=o=====.............', // 8
  '....=o=====.............', // 9
  '....=+=====.............', // 10
  '....=+======............', // 11
  '.....=+=====............', // 12
  '.....=+======...........', // 13
  '......=+=====.......=...', // 14
  '.......=+=====.....==...', // 15
  '........=++=========....', // 16
  '..........=========.....', // 17
  '.............====.......', // 18
  '........................', // 19
  '........................', // 20
  '........................', // 21
  '........................', // 22
  '........................', // 23
]
export default function render() { return paint(MAP) }

// ---- sprite map -> one merged row-run path per tone and part (the pixel style's construction) ----
// Every '.' cell that touches a filled cell (4-neighbour) becomes ink: body ink, or the A part's ink when it only
// touches A-part cells. Legend: '#' ink, 'A' ink (A part), '+' tone, '=' shade, 'o' shine,
// 'a' tone (A part), 'X' shade (A part), 'g' cap tone (A part, c2 role).
const F = 'var(--with-pixel-fill, currentColor)'
const APART = 'aXgA'
const FILLED = '+=oaXg'
const PAINT = [
  ['+', { fill: F, 'fill-opacity': '0.28' }],
  ['=', { fill: F, 'fill-opacity': '0.55' }],
  ['a', { fill: F, 'fill-opacity': '0.28', class: 'wm-a' }],
  ['X', { fill: F, 'fill-opacity': '0.55', class: 'wm-a' }],
  ['g', { fill: 'var(--with-pixel-c2, currentColor)', 'fill-opacity': '0.4', class: 'wm-a' }],
  ['#', {}],
  ['A', { class: 'wm-a' }],
  ['o', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
function outline(map) {
  if (map.length !== 24 || map.some(r => r.length !== 24)) throw new Error('map must be 24x24')
  const at = (x, y) => (x < 0 || y < 0 || x > 23 || y > 23) ? '.' : map[y][x]
  return map.map((row, y) => [...row].map((c, x) => {
    if (c !== '.') return c
    const nb = [at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)].filter(n => FILLED.includes(n))
    if (!nb.length) return '.'
    return nb.every(n => APART.includes(n)) ? 'A' : '#'
  }).join(''))
}
function paint(map) {
  const rows = outline(map), out = []
  for (const [ch, attrs] of PAINT) {
    let d = ''
    rows.forEach((row, y) => {
      for (let x = 0; x < 24; x++) {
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
