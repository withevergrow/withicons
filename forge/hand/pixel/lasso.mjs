// forge/hand/pixel/lasso.mjs: a bold two-pixel lasso loop whose rope tail curls down into a solid pointer cursor.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['o', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.28' }],
  ['s', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.55' }],
  ['#', {  }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........#######.........',
  '.....#############......',
  '....####.......####.....',
  '...###...........###....',
  '..####...........####...',
  '..###.............###...',
  '...###...........###....',
  '...####.........####....',
  '....######...######.....',
  '....#############.......',
  '....##..................',
  '....##......#...........',
  '....##......##..........',
  '.....########w#.........',
  '......#######oo#........',
  '............#ooo#.......',
  '............#oooo#......',
  '............#ooooo#.....',
  '............#oooo###....',
  '............#o##os#.....',
  '............##.#os#.....',
  '................##......',
  '........................',
]

export default function render() {
  const out = []
  for (const [ch, attrs] of LAYERS) {
    let d = ''
    MAP.forEach((row, y) => {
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
