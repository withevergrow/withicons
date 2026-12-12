// forge/hand/pixel/tornado.mjs: a twisting tornado funnel: six coiled bands tapering and swaying down to a thin tip, lit on top and shaded below; the lower funnel sways as part A.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['T', { fill: 'var(--with-pixel-fill, #A7B4C4)' }],
  ['t', { fill: 'var(--with-pixel-shadow, #5E6A7C)' }],
  ['a', { fill: 'var(--with-pixel-fill, #A7B4C4)', class: 'wm-a' }],
  ['b', { fill: 'var(--with-pixel-shadow, #5E6A7C)', class: 'wm-a' }],
  ['#', {  }],
  ['A', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '.....##############.....',
  '...#wwwTTTTTTTTTTTT##...',
  '..#TTTTTTTTTTTTTTTTTT#..',
  '...###tttttttttttt###...',
  '......#tttttttttt#......',
  '.....###############....',
  '.....#TTTTTTTTTTTTTT#...',
  '......###tttttttt###....',
  '.........#tttttt#.......',
  '........###########.....',
  '........#TTTTTTTTT##....',
  '.........#ttttttt#......',
  '.........AAAAAAAA.......',
  '.........AaaaaaaA.......',
  '.........AbbbbAAA.......',
  '.........AAAbA..........',
  '.........AaaAAA.........',
  '.........AbbAA..........',
  '.........AAA............',
  '.........AaaA...........',
  '.........AAA............',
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
