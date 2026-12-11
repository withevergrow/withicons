// forge/hand/pixel/avatar-unicorn.mjs: a unicorn head in profile facing left: a white head, a distinct striped gold horn (part A), a pink mane down the neck, an ear and an eye.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['P', { fill: 'var(--with-pixel-c3, #F49AC4)' }],
  ['p', { fill: 'var(--with-pixel-c3, #F49AC4)', 'fill-opacity': '0.6' }],
  ['H', { fill: 'var(--with-pixel-fill, #FDF7FF)' }],
  ['h', { fill: 'var(--with-pixel-c4, #E9D3F0)' }],
  ['G', { fill: 'var(--with-pixel-c2, #F6C64A)', class: 'wm-a' }],
  ['#', {  }],
  ['A', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '......A.................',
  '......AA................',
  '......AGA...####........',
  '......AGGA..#PP##.......',
  '.......AGGA.#P#h##......',
  '.......AAGGA###h#p#.....',
  '........AGGGA####Pp#....',
  '........AGAAGPPh#Pp#....',
  '.......#HHHHHHPP#PPp#...',
  '......#HHHHHHHHP#PPp#...',
  '......#HwHH#HHHHh#Pp#...',
  '.....#HwHHH#HHHHh#PPp#..',
  '....#HHHHHHHHHHHh#PPp#..',
  '....#HHHHHHHHHHHh#pPp#..',
  '...#h#HHHHHHHHHHh##Pp#..',
  '....#h#hhHHHHHHHh##PPp#.',
  '.....####hHHHHHHHh#PPp#.',
  '.........#hHHHHHHh#PPp#.',
  '..........#HHHHHHh#PPp#.',
  '..........#hhhhhhh#pPp#.',
  '..........##########Pp#.',
  '...................#pp#.',
  '...................####.',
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
