// forge/hand/rangoli/snail.mjs — a snail creeping right: a large festive-glow shell with a bold cream spiral groove sits on
// a long, low violet body that rises at the front into a head with two eye stalks and tapers to a point behind (the
// generated drawing ran shell, body and stalks into one lump). Motion: the spiral and stalks are wm-a; the snail creeps.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'snail'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const shift = (d, dy) => {
  let c = '', i = 0, out = ''
  for (const k of d.match(/[A-Za-z]|-?\d*\.?\d+/g)) {
    if (/[A-Za-z]/.test(k)) { c = k; i = 0; out += k; continue }
    let v = +k
    if (('MLCQ'.includes(c) && i % 2 === 1) || c === 'V') v += dy
    i++; out += (/[A-Za-z]$/.test(out) ? '' : ' ') + r2(v)
  }
  return out
}
const BODY = 'M2.2 20Q2.2 19.2 3.2 19H15.4C16.6 19 17 18.2 17 17.2V13C17 11.2 18.2 10.2 19.4 10.2C20.8 10.2 21.8 11.2 21.8 12.8V17.6C21.8 19.4 20.6 20.6 18.8 20.6H3Q2.2 20.6 2.2 20Z'
const S = [9.2, 12.8], R = 6.3
const shell = (dy = 0) => { const [x, y] = S, k = 0.55 * R; return `M${r2(x - R)} ${r2(y + dy)}C${r2(x - R)} ${r2(y - k + dy)} ${r2(x - k)} ${r2(y - R + dy)} ${x} ${r2(y - R + dy)}C${r2(x + k)} ${r2(y - R + dy)} ${r2(x + R)} ${r2(y - k + dy)} ${r2(x + R)} ${r2(y + dy)}C${r2(x + R)} ${r2(y + k + dy)} ${r2(x + k)} ${r2(y + R + dy)} ${x} ${r2(y + R + dy)}C${r2(x - k)} ${r2(y + R + dy)} ${r2(x - R)} ${r2(y + k + dy)} ${r2(x - R)} ${r2(y + dy)}Z` }
function spiral() {
  const pts = [], turns = 2.1, n = 60
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = -Math.PI / 2 + t * turns * Math.PI * 2, r = 0.5 + 3.9 * t
    pts.push([r2(S[0] + 0.3 + r * Math.cos(a)), r2(S[1] + 0.2 + r * Math.sin(a))])
  }
  return 'M' + pts.map(p => p.join(' ')).join('L')
}
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6.5, cy: 8, r: 11, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 8, x2: 20, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M18.6 10.8L17.6 6.4M20.4 10.8L21.2 6.6', fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['circle', { cx: 17.5, cy: 5.9, r: 0.95, fill: url(1), class: 'wm-a' }],
    ['circle', { cx: 21.3, cy: 6.1, r: 0.95, fill: url(1), class: 'wm-a' }],
    ['path', { d: shift(BODY, 0.55) + shell(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 19.8, cy: 13.2, r: 0.65, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M19.4 15.6Q20.2 16.2 21 15.6', fill: 'none', stroke: col('tint'), 'stroke-opacity': 0.8, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: shell(), fill: url(0), class: 'wm-k' }],
    ['path', { d: spiral(), fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.9, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M4.2 10.6C4.8 8.8 6.2 7.4 8 7', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
