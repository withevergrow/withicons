// forge/hand/pixel/dhak.mjs — a dhak: a wide bulging wooden barrel drum (palette fill) with a pale skin head (palette c2) at each end and criss-cross rope lacing between the head rims, under two knobbed drumsticks crossed in an X (the sticks move).
import { useGrid, grid, ix } from '../../styles/_pixel-core.mjs'
import { finish } from '../../styles/_pixel-render.mjs'

const MAP = [
  '........................',
  '..AA................AA..',
  '..AAAA............AAAA..',
  '......AA........AA......',
  '........AA....AA........',
  '..........AAAA..........',
  '..........AAAA..........',
  '........AA....AA........',
  '......AA........AA......',
  '....AA............AA....',
  '........................',
  '.....##############.....',
  '...###o+++++++++++###...',
  '..#===###++++++###===#..',
  '..#===#++##++##++#===#..',
  '..#===#++++##++++#===#..',
  '..#===#++##++##++#===#..',
  '..#===###++++++###===#..',
  '..#===#++##++##++#===#..',
  '..#===#++++##++++#===#..',
  '...##=#++##++##++#=##...',
  '.....##############.....',
  '........................',
  '........................',
]

// legend: X body (ink on its edge, tone inside), # ink, + tone, = shade, o shine, w light tint;
// Y/A/a/b the moving part (auto, ink, tone, shade: wm-a), Z/S/s/t the badge part (auto, ink, tone, shade: wm-s);
// q/Q second colour (palette c2) at shade / full strength (r/R = same, wm-a; p/P = same, wm-s).
// With no hand-placed shade or shine, the style's own lighting (finish) places them, as on generated sprites.
const F = 'var(--with-pixel-fill, currentColor)', C2 = 'var(--with-pixel-c2, currentColor)'
const PAINT = [
  ['+', { fill: 'var(--with-pixel-fill, #C27A45)' }], ['=', { fill: 'var(--with-pixel-c2, #F1E3C6)' }],
  ['w', { fill: 'var(--with-pixel-tint, #FFFFFF)' }], ['q', { fill: C2, 'fill-opacity': 0.55 }], ['Q', { fill: C2 }], ['#', {}],
  ['a', { fill: F, 'fill-opacity': 0.28 }, 'wm-a'], ['b', { fill: F, 'fill-opacity': 0.55 }, 'wm-a'],
  ['r', { fill: C2, 'fill-opacity': 0.55 }, 'wm-a'], ['R', { fill: C2 }, 'wm-a'], ['A', {}, 'wm-a'],
  ['s', { fill: F, 'fill-opacity': 0.28 }, 'wm-s'], ['t', { fill: F, 'fill-opacity': 0.55 }, 'wm-s'],
  ['p', { fill: C2, 'fill-opacity': 0.55 }, 'wm-s'], ['P', { fill: C2 }, 'wm-s'], ['S', {}, 'wm-s'],
  ['o', { fill: 'var(--with-pixel-shine, #FFFFFF)' }, 'wm-shine'],
]
const AUTO = { X: ['#', '+'], Y: ['A', 'a'], Z: ['S', 's'] }
const SHADE = { '+': '=', a: 'b', s: 't' }

export default function render() {
  useGrid(24)
  const at = (i, j) => (MAP[j] || '')[i] || '.'
  const rows = MAP.map((row, j) => [...row].map((c, i) => {
    if (!AUTO[c]) return c
    const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => at(i + a, j + b) === '.')
    return AUTO[c][edge ? 0 : 1]
  }))
  if (!MAP.some(r => /[=bto]/.test(r))) {
    const ink = grid(), tone = grid()
    rows.forEach((row, j) => row.forEach((c, i) => {
      if ('#AS'.includes(c)) ink[ix(i, j)] = 1
      else if (c !== '.' && c !== 'w') tone[ix(i, j)] = 1
    }))
    const L = finish(ink, tone)
    rows.forEach((row, j) => row.forEach((c, i) => {
      if (L.shine[ix(i, j)] && SHADE[c]) row[i] = 'o'
      else if (L.shade[ix(i, j)] && SHADE[c]) row[i] = SHADE[c]
    }))
  }
  const out = []
  for (const [ch, attrs, cls] of PAINT) {
    let d = ''
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length;) {
        if (row[i] !== ch) { i++; continue }
        let k = i
        while (row[k] === ch) k++
        d += `M${i} ${j}h${k - i}v1h${i - k}z`
        i = k
      }
    })
    if (d) out.push(['path', cls ? { d, ...attrs, class: cls } : { d, ...attrs }])
  }
  return out
}
