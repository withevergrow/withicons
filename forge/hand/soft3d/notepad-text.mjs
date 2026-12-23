// forge/hand/soft3d/notepad-text.mjs: a thick yellow legal pad with a red binding strip, four silver rings and dark writing on its top sheet.
const N = 'notepad-text'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// scale by s, then move an absolute M L H V C Q A Z path
const sc = (d, s, dx = 0, dy = 0) => d.replace(/([MLCQAHV])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x * s + dx : c === 'V' ? x * s + dy : c === 'A' ? [x * s, x * s, x, x, x, x * s + dx, x * s + dy][i % 7] : x * s + (i % 2 ? dy : dx))).join(' ')
})
const mv = (d, dx, dy) => sc(d, 1, dx, dy)
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
const PAPER = v('c1', '#FFE38A'), BIND = v('accent', '#E2574C'), INK = v('ink', '#4A4256'), METAL = v('edge', '#D3DAE4')
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...ground(12, 21.8, 8.8, 1.1),
    ...body(rr(4.5, 3.9, 15, 16.2, 1.9), PAPER, { dy: 1.2, edge: 0.12 }),
    ln('M5.2 20.2Q5.8 20.75 6.6 20.7H17.4Q18.2 20.75 18.8 20.2', SN, 0.35, 0.6),
    P('M4.5 8V5.8A1.9 1.9 0 0 1 6.4 3.9H17.6A1.9 1.9 0 0 1 19.5 5.8V8Z', { fill: BIND }), P('M4.5 8V5.8A1.9 1.9 0 0 1 6.4 3.9H17.6A1.9 1.9 0 0 1 19.5 5.8V8Z', { fill: G }),
    tone('M4.5 8H19.5V8.6H4.5Z', SH, 0.2),
    ln('M6 4.6H17.6', SN, 0.5, 0.5, 'wm-shine'),
    ...[7.2, 10.4, 13.6, 16.8].flatMap(x => [tone(oval(x, 6.3, 0.85), SH, 0.55), ln(`M${x} 6.2V2.9`, SH, 1.5, 0.45), ln(`M${x} 6V2.8`, METAL, 1.15), ln(`M${f(x - 0.2)} 5.6V2.9`, SN, 0.35, 0.9)]),
    ln('M7.6 11.4H16.4M7.6 14.3H16.4M7.6 17.2H12.8', INK, 1.3, 1, 'wm-a'),
  ]
}
