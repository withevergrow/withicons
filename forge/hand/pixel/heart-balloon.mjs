// forge/hand/pixel/heart-balloon.mjs: a solid red heart balloon with a shine, a short knotted tie and a curling string.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['R', { fill: 'var(--with-pixel-fill, #E5243F)' }],
  ['r', { fill: 'var(--with-pixel-shadow, #97142B)' }],
  ['T', { fill: 'var(--with-pixel-c4, #8A1028)' }],
  ['#', {  }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '........................',
  '......####....####......',
  '.....#RRRr####RRRr#.....',
  '....#RwwRRRRRRRRRRr#....',
  '....#RwRRRRRRRRRRRr#....',
  '....#RwRRRRRRRRRRRr#....',
  '....#RRRRRRRRRRRRRr#....',
  '....#rRRRRRRRRRRRRr#....',
  '.....#rrRRRRRRRRrr#.....',
  '......##rRRRRRRr##......',
  '........#rRRRRr#........',
  '.........#RRRr#.........',
  '.........#rRRr#.........',
  '..........#rr#..........',
  '...........##...........',
  '..........#TTT#.........',
  '..........##T##.........',
  '............#...........',
  '...........#............',
  '...........#............',
  '............##..........',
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
