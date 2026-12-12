// forge/hand/pixel/avatar-teen.mjs: a teen bust: a light face under a side-swept hair block, headphones on (band and pink cups), a grey hoodie with drawstrings.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['D', { fill: 'var(--with-pixel-c2, #8A8F98)' }],
  ['d', { fill: 'var(--with-pixel-c3, #63676D)' }],
  ['S', { fill: 'var(--with-pixel-c4, #FFE3A3)' }],
  ['s', { fill: 'var(--with-pixel-tint, #E8C48A)' }],
  ['B', { fill: 'var(--with-pixel-fill, #B5793F)' }],
  ['b', { fill: 'var(--with-pixel-shadow, #7A4A22)' }],
  ['X', { fill: 'var(--with-pixel-accent, #FF8FA3)' }],
  ['#', {  }],
  ['M', { fill: 'var(--with-pixel-shadow, #7A4A22)' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '..........####..........',
  '........##....##........',
  '......##.ww####.##......',
  '......#.wBBBBBb#.#......',
  '.....#.#BBBBbbbb#.#.....',
  '.....#.#Bbbb#####.#.....',
  '....#.#Bb###SSSs##.#....',
  '...####b#SSSSSSs#####...',
  '...#XX##S#SSSS#s##XX#...',
  '...#XX##S#SSSS#s##XX#...',
  '...#XX##sSSSSSSs##XX#...',
  '...####.#SMSSMs#.####...',
  '........#ssMMss#........',
  '.........######.........',
  '......#####SS#####......',
  '.....#DDDD#DD#DDDd#.....',
  '...##DDDDD#DD#DDDDd#....',
  '...#DDDDDD#DD#DDDDDd#...',
  '...#DDDDDDDDDDDDDDDd#...',
  '...#dddddddddddddddd#...',
  '...##################...',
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
