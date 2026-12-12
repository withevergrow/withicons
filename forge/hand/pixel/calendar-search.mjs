// forge/hand/pixel/calendar-search.mjs: a calendar with a dark header, binder rings and a few day marks, and a bold magnifier (part S) set bottom-right behind a clear gap.
// One character per 1u cell on the 24 grid; each legend character is painted as one merged path (ink is currentColor).
const LAYERS = [
  ['o', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.28' }],
  ['s', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.55' }],
  ['#', {  }],
  ['x', { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': '0.28', class: 'wm-s' }],
  ['S', { class: 'wm-s' }],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
  ['W', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]
const MAP = [
  '........................',
  '........................',
  '......##.....##.........',
  '......##.....##.........',
  '..###############.......',
  '..####oo#####oo###......',
  '..################......',
  '..################......',
  '..#ooooooooooooos#......',
  '..#owooooooooooos#......',
  '..#owo#o#o#o#o#.........',
  '..#oooooooooo...........',
  '..#ooooooooo..SSSSS.....',
  '..#o#o#o#oo..SSSSSSS....',
  '..#oooooooo.SSSxxxSSS...',
  '..#ooooooo..SSxWWxxSS...',
  '..#o#o#ooo..SSxWxxxSS...',
  '..#sssssss..SSxxxxxSS...',
  '..#########.SSSxxxSSS...',
  '.............SSSSSSSS...',
  '..............SSSSSSSS..',
  '....................SSS.',
  '.....................SS.',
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
