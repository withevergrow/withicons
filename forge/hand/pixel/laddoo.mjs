// forge/hand/pixel/laddoo.mjs: three separate orange laddoo spheres in a pyramid, each with its own outline, a speckled dot texture and a shine, on an oval grey plate.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['P', { fill: 'var(--with-pixel-c2, #C9CED6)' }],
  ['p', { fill: 'var(--with-pixel-c2, #C9CED6)', 'fill-opacity': '0.6' }],
  ['L', { fill: 'var(--with-pixel-fill, #F39A2B)' }],
  ['l', { fill: 'var(--with-pixel-shadow, #B5601A)' }],
  ['#', {  }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '........................',
  '........................',
  '..........####..........',
  '.........#LLLl#.........',
  '........#LwwLLl#........',
  '........#LwLLll#........',
  '........#LLLLLl#........',
  '........#LLlLLl#........',
  '......###llllll###......',
  '.....#LLl###l##LLl#.....',
  '....#wwLLl#..#wwLLl#....',
  '...#LwLLlLl##LwLLlLl#...',
  '...#LLLLLLl##LLLLLLl#...',
  '...#lLlLLll##lLlLLll#...',
  '....#lLLLl#..#lLLLl#....',
  '....##lll######lll##....',
  '..#######PPPPPP#######..',
  '..#ppPPPPPPPPPPPPPPpp#..',
  '..###pppppppppppppp###..',
  '.....##############.....',
  '........................',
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
