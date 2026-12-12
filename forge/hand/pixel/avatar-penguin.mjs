// forge/hand/pixel/avatar-penguin.mjs: a penguin: dark back and flippers, a white face mask and belly, an orange beak and feet; the eyes blink as part A.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['K', { fill: 'var(--with-pixel-fill, #3A3D47)' }],
  ['k', { fill: 'var(--with-pixel-shadow, #1D1F24)' }],
  ['W', { fill: 'var(--with-pixel-c2, #FFFFFF)' }],
  ['O', { fill: 'var(--with-pixel-c3, #F4B23E)' }],
  ['o', { fill: 'var(--with-pixel-accent, #D98A1A)' }],
  ['#', {  }],
  ['E', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '........................',
  '..........####..........',
  '........wwKKKk##........',
  '.......#wKKKKKKk#.......',
  '......#KWWWKKWWWk#......',
  '......#KWWEWWEWWk#......',
  '.....#KWWWEWWEWWWk#.....',
  '....##KKWWWWWWWWKk##....',
  '...#K#KKKWWOOWWKKk#K#...',
  '...#K#KKWWWOoWWWKk#K#...',
  '...#K#KKWWWWWWWWKk#K#...',
  '...#K#KWWWWWWWWWWk#K#...',
  '...#K#KWWWWWWWWWWk#K#...',
  '...#K#kWWWWWWWWWWk#K#...',
  '...#K##WWWWWWWWWW##K#...',
  '....##.#WWWWWWWW#.##....',
  '.......##WWWWWW##.......',
  '.....######WW######.....',
  '.....#OOOo####OOOo#.....',
  '.....#oooo#..#oooo#.....',
  '.....######..######.....',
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
