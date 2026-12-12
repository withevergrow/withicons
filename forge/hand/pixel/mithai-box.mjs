// forge/hand/pixel/mithai-box.mjs: an open red mithai box: lid leaning back, three big round sweets (orange, white, gold) sitting in the tray as part A, and a gold band round the front.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['R', { fill: 'var(--with-pixel-fill, #C62828)' }],
  ['r', { fill: 'var(--with-pixel-shadow, #7E1A1A)' }],
  ['G', { fill: 'var(--with-pixel-c4, #FFC107)' }],
  ['O', { fill: 'var(--with-pixel-c2, #FF9800)', class: 'wm-a' }],
  ['o', { fill: 'var(--with-pixel-accent, #C96A00)', class: 'wm-a' }],
  ['M', { fill: 'var(--with-pixel-c3, #ECEFF1)', class: 'wm-a' }],
  ['m', { fill: 'var(--with-pixel-c3, #ECEFF1)', 'fill-opacity': '0.6', class: 'wm-a' }],
  ['Y', { fill: 'var(--with-pixel-c4, #FFC107)', class: 'wm-a' }],
  ['y', { fill: 'var(--with-pixel-accent, #D99A00)', class: 'wm-a' }],
  ['#', {  }],
  ['A', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
  ['W', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-a' }],
]
const MAP = [
  '........................',
  '......############......',
  '......#rrrrGGrrrR#......',
  '......#rrrrGGrrrR#......',
  '......#rrrrGGrrrR#......',
  '.....#rrrrrGGrrrrR#.....',
  '.....#RRRRRAARRRRR#.....',
  '.....AAA##AMmA##AAA.....',
  '....AOOoAAWWMmAAYYyA....',
  '...AOWWOoAWMMmAYWWYyA...',
  '...AOWOOoAmMMmAYWYYyA...',
  '...AoOOOoAAmmAAyYYYyA...',
  '...#AoooA##AA##AyyyA#...',
  '..####################..',
  '..#RwwRRRRRRRRRRRRRRr#..',
  '..#RwRRRRRRRRRRRRRRRr#..',
  '..#GGGGGGGGGGGGGGGGGG#..',
  '..#GGGGGGGGGGGGGGGGGG#..',
  '..#RRRRRRRRRRRRRRRRRr#..',
  '..#RRRRRRRRRRRRRRRRRr#..',
  '..#rrrrrrrrrrrrrrrrrr#..',
  '..####################..',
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
