// forge/hand/pixel/cctv.mjs — a security camera in side view: a box body tilted nose-down to the left in clean 1:3 pixel steps, its top edge running on as a visor, a round lens ring at the front and an L-shaped bracket up and back to a wall plate; replaces the diagonal lump that read as a pipe.
// '#' ink  '+' tone  '=' shade  'o' shine; the body is built column by column, so the slope stays an even staircase.
const X0 = 4, X1 = 18 // front and back faces of the body
const top = x => 10 - Math.floor((x - X0) / 4) // the top edge rises one cell every four columns
const H = 8 // body height below the top edge

function rows() {
  const g = Array.from({ length: 24 }, () => Array(24).fill('.'))
  for (let x = 2; x <= X1; x++) {
    const t = top(Math.max(x, X0))
    g[t][x] = '#' // top edge, running past the front as the visor
    if (x < X0) continue
    for (let y = t + 1; y < t + H; y++) g[y][x] = x === X0 || x === X1 ? '#' : y === t + H - 1 || x === X1 - 1 ? '=' : '+'
    g[t + H][x] = '#'
  }
  // fill the stair notches under the visor/top edge and on the underside so both edges stay one cell thick
  for (let x = X0 + 1; x < X1; x++) {
    const t = top(x)
    if (top(x - 1) > t) g[t + 1][x - 1] = g[t + 1][x - 1] === '.' ? '#' : g[t + 1][x - 1]
  }
  g[top(8) + 1][8] = 'o'; g[top(9) + 1][9] = 'o'
  // lens: ink ring, shaded glass, dark pupil with one shine cell
  const L = [4, 14.5]
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    const r = Math.hypot(x + 0.5 - L[0], y + 0.5 - L[1])
    if (r <= 3) g[y][x] = r > 2 ? '#' : r > 1 ? '=' : '#'
  }
  g[13][3] = 'o'
  // arm from the back face to the wall plate, and the plate
  for (let y = 3; y <= 7; y++) { g[y][13] = '#'; g[y][14] = '#' }
  for (let x = 13; x <= 19; x++) { g[3][x] = '#'; g[4][x] = '#' }
  for (let y = 1; y <= 9; y++) for (let x = 20; x <= 22; x++) g[y][x] = y === 1 || y === 9 || x !== 21 ? '#' : y > 6 ? '=' : '+'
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
