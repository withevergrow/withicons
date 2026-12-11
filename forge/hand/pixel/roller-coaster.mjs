// forge/hand/pixel/roller-coaster.mjs — a roller coaster: a heavy two-pixel rail rising over a hill and round a full loop, shaded support struts down to a ground beam, and a small cart riding the hill top.
// Hand-drawn 24x24 pixel sprite (1u cells). Legend: # ink rail and ground, = support struts (.55), S / s cart ink and tone (wm-s).
const SPRITE = [
'........................', // 0
'........................', // 1
'...S..S.................', // 2
'.SSSSSSSS...............', // 3
'.SsssssoS...............', // 4
'.SSSSSSSS...............', // 5
'...S..S........####.....', // 6
'...####.......######....', // 7
'..######.....###..###...', // 8
'.###..###...##......##..', // 9
'.##....##...##......##..', // 10
'.##.....##..##......##..', // 11
'##.=....##..##......##..', // 12
'##.=..=..##.##......##..', // 13
'#..=..=..##..###..###...', // 14
'#..=..=...##..######....', // 15
'#..=..=...##...####.....', // 16
'...=..=....#############', // 17
'...=..=....#############', // 18
'...=..=.....=......=....', // 19
'...=..=.....=......=....', // 20
'.######################.', // 21
'........................', // 22
'........................', // 23
]
const TONE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.28 }
const SHADE = { fill: 'var(--with-pixel-fill, currentColor)', 'fill-opacity': 0.55 }
const SHINE = { fill: 'var(--with-pixel-shine, #FFFFFF)' }
// [cells, attrs, class] in paint order
const PAINT = [
  ['=', SHADE, 'wm-k'],
  ['#', {}, 'wm-k'],
  ['s', TONE, 'wm-s'],
  ['S', {}, 'wm-s'],
  ['o', SHINE, 'wm-s'],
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
