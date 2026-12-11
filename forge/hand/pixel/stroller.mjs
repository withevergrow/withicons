// forge/hand/pixel/stroller.mjs: a pram: a navy hood (part A) over a solid light-blue bassinet, a bold push handle and two large spoked wheels.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['B', { fill: 'var(--with-pixel-c2, #9FB9DE)' }],
  ['b', { fill: 'var(--with-pixel-shadow, #5E7DAA)' }],
  ['H', { fill: 'var(--with-pixel-c4, #E8EEF7)' }],
  ['N', { fill: 'var(--with-pixel-fill, #2C4A7A)', class: 'wm-a' }],
  ['n', { fill: 'var(--with-pixel-shadow, #182943)', class: 'wm-a' }],
  ['#', {  }],
  ['A', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '........................',
  '........AAAA............',
  '......AANNnA............',
  '.....ANwNNnA............',
  '....ANwNNNnA.......####.',
  '....AwNNNNnA......#####.',
  '...ANNNANNnA......##....',
  '...ANNNNANnA......##....',
  '...AnnnnnAnA########....',
  '...AAAAAAAAABBBBBb#.....',
  '...#bBBBBBBBBBBBBb#.....',
  '....#wBBBBBBBBBBb#......',
  '....#bBBBBBBBBBBb#......',
  '.....#bbBBBBBBbb#.......',
  '.....###bbbbbb####......',
  '....#HHH#######HHH#.....',
  '...#HHHHH#...#HHHHH#....',
  '...#HH#HH#...#HH#HH#....',
  '...#HHHHH#...#HHHHH#....',
  '....#HHH#.....#HHH#.....',
  '.....###.......###......',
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
