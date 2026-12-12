// forge/hand/pixel/bot-off.mjs — the pixel robot head (ball antenna, side ears, two tall eyes, mouth) crossed corner to corner by a clean 2px slash (part S) with a 1px paper gap on its upper side; eyes and antenna stay clear of the slash.
// '#' ink  '+' tone  '=' shade  'o' shine | 'S' ink of the slash (wm-s)
const BASE = [
  '........................', // 0
  '..........####..........', // 1
  '..........#o+#..........', // 2
  '..........####..........', // 3
  '...........##...........', // 4
  '...........##...........', // 5
  '...........##...........', // 6
  '.....##############.....', // 7
  '....#o++++++++++++=#....', // 8
  '....#+++++++++++++=#....', // 9
  '.##.#+++++++++++++=#.##.', // 10
  '.##.#++##++++++##+=#.##.', // 11
  '.##.#++##++++++##+=#.##.', // 12
  '.##.#++##++++++##+=#.##.', // 13
  '.##.#+++++++++++++=#.##.', // 14
  '.##.#++++######+++=#.##.', // 15
  '....#+++++++++++++=#....', // 16
  '....#==============#....', // 17
  '.....##############.....', // 18
  '........................', // 19
  '........................', // 20
  '........................', // 21
  '........................', // 22
  '........................', // 23
]
// slash: two cells per row from (1,2) to (21,21), then a 1px gap on its upper-right side
function rows() {
  const g = BASE.map(r => r.split(''))
  for (let j = 2; j <= 21; j++) {
    g[j][j - 1] = 'S'; g[j][j] = 'S'
    if (j + 1 < 24 && g[j][j + 1] !== '.') g[j][j + 1] = '.'
  }
  return g.map(r => r.join(''))
}

export default function render() {
  return paint(rows())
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
