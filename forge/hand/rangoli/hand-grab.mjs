// forge/hand/rangoli/hand-grab.mjs — a grabbing hand: four festive-glow fingers curled into the palm, each a separate
// rounded knuckle with a joint crease and a cream fingertip pressed in below, above a palm and wrist, with the
// thumb folded across the front on its own shadow (the generated drawing read as a mitten or a cloud). Motion: the hand squeezes from the wrist (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'hand-grab'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const FW = 2.6, FX = [7.4, 10.3, 13.2, 16.1], FT = [8.2, 7.2, 7.4, 8.4]
const fingers = (dy = 0) => FX.map((x, i) => `M${x} ${r2(FT[i] + dy)}V${r2(12.6 + dy)}`).join('')
const PALM = (dy = 0) => `M6.1 ${r2(11 + dy)}H17.4V${r2(15.6 + dy)}C17.4 ${r2(17.8 + dy)} 16.4 ${r2(19.2 + dy)} 15.4 ${r2(19.8 + dy)}V${r2(21.6 + dy)}H8.6V${r2(19.9 + dy)}C7.2 ${r2(19 + dy)} 6.1 ${r2(17.6 + dy)} 6.1 ${r2(15.6 + dy)}Z`
const THUMB = (dy = 0) => `M5.4 ${r2(14.6 + dy)}C5.6 ${r2(13.2 + dy)} 7 ${r2(12.6 + dy)} 8.4 ${r2(12.8 + dy)}L11 ${r2(13.2 + dy)}C12.2 ${r2(13.4 + dy)} 12.4 ${r2(15.2 + dy)} 11.2 ${r2(15.4 + dy)}L8.6 ${r2(15.8 + dy)}C7.4 ${r2(17 + dy)} 5.2 ${r2(16.4 + dy)} 5.4 ${r2(14.6 + dy)}Z`
export default function render() {
  const tips = FX.map(x => `M${r2(x - 0.85)} 10.4H${r2(x + 0.85)}`).join('')
  const nails = FX.map(x => ['path', { d: `M${r2(x - 0.8)} 11.6Q${x} 11.1 ${r2(x + 0.8)} 11.6V12.4Q${x} 13.1 ${r2(x - 0.8)} 12.4Z`, fill: col('edge'), 'fill-opacity': 0.85, class: 'wm-k' }])
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 7.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: fingers(0.55), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': FW, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: PALM(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: PALM(), fill: url(0), class: 'wm-k' }],
    ['path', { d: fingers(), fill: 'none', stroke: url(0), 'stroke-width': FW, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: FX.slice(0, 3).map((x, i) => `M${r2(x + 1.45)} ${r2(FT[i] + 1.4)}V12.4`).join(''), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: tips, fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...nails,
    ['path', { d: 'M8.6 20.3H15.4', stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: THUMB(0.5), fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-k' }],
    ['path', { d: THUMB(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M6.6 13.8Q7.6 13.2 9 13.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M6.4 7.8V10.2', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
