// forge/hand/pixel/plumbob.mjs — a slim faceted green crystal floating point-down: taller upper pyramid, lit lime left facet and mid-green right facet split by a ridge, a deep-green lower half below the girdle, white glints and two twinkles.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink outline, L lime light facet (c2), M mid green (fill), D deep green shadow facet (c3), o glint, * twinkles (wm-deco).
const SPRITE = [
'...........##...........', // 0
'...........##...........', // 1
'..........#oM#..........', // 2
'..........#oM#.....*....', // 3
'..........#LM#....***...', // 4
'.........#LLLM#....*....', // 5
'.........#oLLM#.........', // 6
'........#LLLLMM#........', // 7
'........#LLLLMM#........', // 8
'........#oLLLMM#........', // 9
'.......#LLLLLMMM#.......', // 10
'.......#oLLLLMMM#.......', // 11
'......#LLLLLLMMMM#......', // 12
'......#MMMMMMDDDD#......', // 13
'.......#MMMMMDDD#.......', // 14
'.......#MMMMMDDD#.......', // 15
'........#MMMMDD#........', // 16
'....*...#MMMMDD#........', // 17
'.........#MMMD#.........', // 18
'.........#MMDD#.........', // 19
'..........#MD#..........', // 20
'..........#MD#..........', // 21
'...........##...........', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
  ['L', { fill: 'var(--with-pixel-c2, #B6F24A)' }, 'wm-k'],
  ['M', { fill: 'var(--with-pixel-fill, #2FB33A)' }, 'wm-k'],
  ['D', { fill: 'var(--with-pixel-c3, #0B6B1E)' }, 'wm-k'],
  ['#', {}, 'wm-k'],
  ['o', SHINE, 'wm-shine'],
  ['*', {}, 'wm-deco'],
]

function runsD(chs) {
  let d = ''
  SPRITE.forEach((row, j) => {
    let i = 0
    while (i < row.length) {
      if (!chs.includes(row[i])) { i++; continue }
      let k = i
      while (k < row.length && chs.includes(row[k])) k++
      d += `M${i} ${j}h${k - i}v1h${i - k}z`
      i = k
    }
  })
  return d
}

export default function render() {
  const out = []
  for (const [chs, attrs, cls] of PAINT) {
    const d = runsD(chs)
    if (d) out.push(['path', cls ? { d, ...attrs, class: cls } : { d, ...attrs }])
  }
  return out
}
