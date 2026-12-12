// forge/hand/pixel/bamboo.mjs: two green bamboo stalks (tall left, shorter right) banded by ink node rings, with four big lance leaves sprouting from the nodes, in colour like the pixel palm tree.
// Legend: T stalk (c2), t stalk shade (shadow), w stalk shine, N node ring (ink), G leaf (c4), H leaf midrib (shadow). Ink outline is added round every filled cell.
const ART = [
  '........................', // 0
  '...................GGG..', // 1
  '.GG....wTt.......GGGHG..', // 2
  '.GHGG..TTt.....GGGHHG...', // 3
  '..GHGG.TTt....GGHHGG....', // 4
  '..GGHG.TTt...GHHGGG.....', // 5
  '...GGHGTTt..GHGGG.......', // 6
  '.....GHNNN.GHGG.........', // 7
  '.......wTt..............', // 8
  '.......TTt......wTt.....', // 9
  '.......TTt......TTt.....', // 10
  '.......TTt......TTt.....', // 11
  '.......TTt......TTt.....', // 12
  '.......TTt.....NNNNN....', // 13
  '.......TTt......wTtG....', // 14
  '......NNNNN.....TTtHGG..', // 15
  '....GGGwTt......TTtGHGG.', // 16
  '..GGHHGTTt......TTt.GGH.', // 17
  '.GGHGG.TTt......TTt..G..', // 18
  '.GG....TTt......TTt.....', // 19
  '.......TTt......TTt.....', // 20
  '.......TTt......TTt.....', // 21
  '........................', // 22
  '........................', // 23
]
const g = ART.map(r => r.split(''))
const solid = (x, y) => x >= 0 && y >= 0 && x < 24 && y < 24 && g[y][x] !== '.' && g[y][x] !== '#'
const ink = []
for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
  if (g[y][x] === '.' && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) ink.push([x, y])
}
for (const [x, y] of ink) g[y][x] = '#'

const LAYERS = [
  ['T', { fill: 'var(--with-pixel-c2, #7CC04B)' }],
  ['t', { fill: 'var(--with-pixel-shadow, #2F7A35)' }],
  ['G', { fill: 'var(--with-pixel-c4, #3E9A3A)' }],
  ['H', { fill: 'var(--with-pixel-shadow, #2F7A35)' }],
  ['#', {}],
  ['N', {}],
  ['w', { fill: 'var(--with-pixel-shine, #FFFFFF)', class: 'wm-shine' }],
]

export default function render() {
  const out = []
  for (const [ch, attrs] of LAYERS) {
    let d = ''
    g.forEach((row, y) => {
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
