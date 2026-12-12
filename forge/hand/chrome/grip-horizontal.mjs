// forge/hand/chrome/grip-horizontal.mjs — six large solid chrome grip dots in two rows of three filling the keyline, each a
// polished disc with a dark rim, a sky-to-ground reflection and one small highlight: drag-handle turned on its side. The
// generated dots were tiny rings, barely visible at 24px.
import { col, K } from '../../styles/_chrome-core.mjs'

const r2 = v => Math.round(v * 100) / 100
// the style's placement: scaled about the centre, lifted for the shadow
const f = (v, axis) => r2((v - 12) * K.SCALE + 12 + (axis ? K.TY : K.TX))

export default function render(icon) {
  const name = (icon && icon.name) || 'grip-horizontal'
  const g = 'wg-chrome-' + name + '-0'
  const out = [['defs', {}, [['linearGradient', { id: g, x1: '0', y1: '0', x2: '0', y2: '1' }, [
    ['stop', { offset: '0', 'stop-color': col('shine') }], ['stop', { offset: '0.4', 'stop-color': col('tint') }],
    ['stop', { offset: '0.55', 'stop-color': col('c2') }], ['stop', { offset: '0.85', 'stop-color': col('c3') }], ['stop', { offset: '1', 'stop-color': col('c4') }]]]]]]
  const P = []
  for (const y of [8.75, 15.25]) for (const x of [5.5, 12, 18.5]) P.push([x, y])
  for (const [x, y] of P) out.push(['circle', { cx: f(x + 0.25, 0), cy: f(y + 0.45, 1), r: r2(2.6 * K.SCALE), fill: col('shadow'), 'fill-opacity': '0.25', class: 'wm-shadow' }])
  for (const [x, y] of P) out.push(['circle', { cx: f(x, 0), cy: f(y, 1), r: r2(2.5 * K.SCALE), fill: col('shadow'), class: 'wm-k' }], ['circle', { cx: f(x, 0), cy: f(y, 1), r: r2(2.2 * K.SCALE), fill: 'url(#' + g + ')', class: 'wm-k' }])
  for (const [x, y] of P) out.push(['ellipse', { cx: f(x - 0.7, 0), cy: f(y - 1, 1), rx: r2(0.85 * K.SCALE), ry: r2(0.5 * K.SCALE), fill: col('shine'), 'fill-opacity': '0.9', class: 'wm-shine' }])
  return out
}
