// forge/hand/pixel/signature.mjs: a bold two-pixel handwritten wave on a solid signing line, with a pen (part A) whose nib finishes the stroke.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['a', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.28', class: 'wm-a' }],
  ['b', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.55', class: 'wm-a' }],
  ['#', {  }],
  ['A', { class: 'wm-a' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-a' }],
]
const MAP = [
  '........................',
  '........................',
  '........................',
  '...................AAA..',
  '..................AbbbA.',
  '.................AwabA..',
  '................AwabA...',
  '...............AaabA....',
  '..............AaabA.....',
  '.............AabAA......',
  '.............AbA........',
  '.......##....AA.........',
  '......####...A..........',
  '.....##..##..#..........',
  '....##....##.##.........',
  '...##......###..........',
  '...#........#...........',
  '........................',
  '........................',
  '..####################..',
  '..####################..',
  '........................',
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
