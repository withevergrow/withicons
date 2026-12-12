// forge/hand/pixel/beef.mjs — a raw steak: a rounded cut that tapers to a tail at the lower right, a pale fat band (tone) along its top and right edge inside the ink outline, shaded meat with two short white marbling streaks, and a small round marrow bone (ink ring, tone bone, dark marrow) in the wide end; replaces the grey oval that read as a rock.
// '#' ink  '+' tone (fat, bone)  '=' shade (meat)  'o' shine (marbling and highlight)
const SPAN = {
  3: [6, 13], 4: [4, 16], 5: [3, 18], 6: [2, 19], 7: [2, 20], 8: [1, 20], 9: [1, 21], 10: [1, 21], 11: [1, 21],
  12: [1, 21], 13: [2, 21], 14: [2, 21], 15: [3, 21], 16: [5, 21], 17: [8, 21], 18: [12, 20], 19: [16, 19],
}
const BONE = ['.###.', '#+++#', '#+#+#', '#+++#', '.###.'], BX = 5, BY = 8
const MARBLE = [[12, 10], [13, 10], [14, 11], [15, 14], [16, 14], [17, 15]]

function rows() {
  const on = (x, y) => SPAN[y] && x >= SPAN[y][0] && x <= SPAN[y][1]
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  const edge = (x, y) => on(x, y) && nb.some(([dx, dy]) => !on(x + dx, y + dy))
  // fat band: the cells within two of the outline along the top and the right
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (!on(x, y)) continue
    if (edge(x, y)) { g[y][x] = '#'; continue }
    g[y][x] = !on(x, y - 2) || !on(x + 2, y) || !on(x + 2, y - 2) ? '+' : '='
  }
  // the bone: ink ring, tone bone, ink marrow
  BONE.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') g[BY + j][BX + i] = c }))
  for (const [x, y] of MARBLE) g[y][x] = 'o'
  g[4][6] = 'o'; g[4][7] = 'o'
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
