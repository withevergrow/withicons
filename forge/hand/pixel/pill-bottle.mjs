// forge/hand/pixel/pill-bottle.mjs: a wide amber pill bottle with a ridged white cap, a white label band carrying a red-and-white capsule, and a shine.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['B', { fill: 'var(--with-pixel-fill, #E08E1B)' }],
  ['b', { fill: 'var(--with-pixel-shadow, #9A5A0C)' }],
  ['C', { fill: 'var(--with-pixel-c2, #FFFFFF)' }],
  ['c', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.28' }],
  ['W', { fill: 'var(--with-pixel-c3, #F4F4F4)' }],
  ['X', { fill: 'var(--with-pixel-accent, #E53935)' }],
  ['Y', { fill: 'var(--with-pixel-c2, #FFFFFF)' }],
  ['#', {  }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '.....##############.....',
  '.....#CCCCCCCCCCCc#.....',
  '.....#CcCCcCCcCCcc#.....',
  '.....#CcCCcCCcCCcc#.....',
  '.....#cccccccccccc#.....',
  '.....##############.....',
  '....###############.....',
  '....#BwwBBBBBBBBBBb#....',
  '....#BwBBBBBBBBBBBb#....',
  '....################....',
  '....#WWW########WWW#....',
  '....#W##XXXXYYYY##W#....',
  '....#W#XwwXXYYYYY#W#....',
  '....#W#XXXXXYYYYY#W#....',
  '....#W##XXXXYYYY##W#....',
  '....#WWW########WWW#....',
  '....################....',
  '....#BBBBBBBBBBBBBb#....',
  '....#bwbbbbbbbbbbbb#....',
  '....###############.....',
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
