// forge/hand/glass/sun-snow.mjs — a big golden glass sun with eight short rays at the top left and a bold frosted
// snowflake overlapping it at the bottom right, so "sunny but cold" reads as two clear shapes, not scattered dots.
// Motion: the sun breathes (wm-k); the snowflake spins about its centre (wm-a).
import { V } from '../../styles/_glass-soft.mjs'
import { parsePath, setD, simplify } from '../../kernel/geom.mjs'
import { unionSets, differenceSets, erode, dilate, translateSet, setOf, roundStrokeSet } from '../../kernel/bool.mjs'

// ---- glass kit: skeleton coordinates -> glass's frame (scaled 0.94 about the centre, the pane 0.5u up-left) ----
const SC = 0.94
const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * SC - 0.5)
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.01, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * SC - 0.5, 12 + (y - 12) * SC - 0.5])))
const A = d => place(unionSets(parsePath(d, 0.15).map(s => setOf([s.pts]))))
const R = (d, w = 2.6) => place(unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w, s.closed))))
const O = (x, y, rx, ry = rx) => `M${f2(x - rx)} ${f2(y)}A${f2(rx)} ${f2(ry)} 0 1 0 ${f2(x + rx)} ${f2(y)}A${f2(rx)} ${f2(ry)} 0 1 0 ${f2(x - rx)} ${f2(y)}Z`
const U = (...s) => tidy(unionSets(s.filter(x => x && x.length)))
const cut = (a, b, g = 0.5) => tidy(differenceSets(a, dilate(b, g * SC)))
const box = s => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const r of s) for (const [x, y] of r) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y) } return [a, b, c, d] }
const rimOf = (F, dx = 0.3, dy = 0.45) => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, dx, dy)) }
const LD = d => parsePath(d, 0.15).map(s => 'M' + simplify(s.pts.map(([x, y]) => [X(x), X(y)]), 0.02, false).map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + (s.closed ? 'Z' : '')).join('')
const GOLD = 'var(--with-glass-c2, #F5B93A)', ORANGE = 'var(--with-glass-c4, #FF8A3D)'
const RAMP = { v: [V.c1, V.shadow], p: [V.accent, V.shadow], g: [GOLD, ORANGE], r: [V.accent, ORANGE], d: [V.etch, V.shadow] }
const st = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
// pieces: { s: set, c: ramp key, cls, clear (a clearer second layer), etch: path d (skeleton), ew: etch width }
function paint(name, pieces, extra = []) {
  let n = 0
  const defs = [], out = [], cache = {}
  const grad = (key, tag, a, stops) => { if (cache[key]) return cache[key]; const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return (cache[key] = `url(#${id})`) }
  const all = U(...pieces.map(p => p.s)), [a, b, c, d] = box(all)
  const backOf = s => translateSet(tidy(erode(s, 0.3)), 0.8, 0.8)
  const backs = pieces.map(p => backOf(p.s)), bAll = U(...backs)
  const cl = (p, extra) => { const k = [p.cls, extra].filter(Boolean).join(' '); return k ? { class: k } : {} }
  out.push(['path', { d: setD(translateSet(dilate(bAll, 0.9), 0, 0.5), 0.08), fill: V.shadow, 'fill-opacity': 0.06, class: 'wm-shadow' }])
  out.push(['path', { d: setD(translateSet(dilate(bAll, 0.35), 0, 0.5), 0.08), fill: V.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }])
  pieces.forEach((p, i) => {
    const r = RAMP[p.c || 'v'] || p.c
    const g = grad('b' + (p.c || 'v'), 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c + 2), y2: f2(d + 2) }, [st(0, r[0]), st(1, r[1])])
    out.push(['path', { d: setD(backs[i], 0.03), fill: g, ...cl(p) }])
    if ((p.c || 'v') === 'v' && !p.noOrb) out.push(['path', { d: setD(backs[i], 0.03), fill: grad('orb', 'radialGradient', { cx: f2(c - (c - a) * 0.3), cy: f2(d - (d - b) * 0.3), r: f2(Math.max(4, Math.min(8, (c - a + d - b) * 0.3))) }, [st(0, V.accent, 0.6), st(0.5, V.accent, 0.22), st(1, V.accent, 0)]), ...cl(p) }])
  })
  pieces.forEach(p => {
    const g = p.clear ? grad('fc', 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, V.frost, 0.42), st(0.45, V.tint, 0.28), st(1, V.tint, 0.18)])
      : grad('f', 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, V.frost, 0.6), st(0.4, V.tint, 0.55), st(1, V.tint, 0.42)])
    out.push(['path', { d: setD(p.s, 0.03), fill: g, stroke: 'currentColor', 'stroke-opacity': 0.24, 'stroke-width': 0.5, 'stroke-linejoin': 'round', ...cl(p) }])
    // a coloured piece: its own colour washed over the pane so it reads as tinted glass, not frost
    if (p.wash) { const r = RAMP[p.c] || p.c; out.push(['path', { d: setD(p.s, 0.03), fill: grad('w' + p.c, 'linearGradient', { x1: f2(a), y1: f2(b), x2: f2(c), y2: f2(d) }, [st(0, r[0], 0.55), st(1, r[0], 0.85)]), ...cl(p) }]) }
  })
  pieces.forEach(p => { if (p.etch) out.push(['path', { d: LD(p.etch), fill: 'none', stroke: V.etch, 'stroke-opacity': p.eo ?? 0.62, 'stroke-width': p.ew || 0.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...cl(p) }]) })
  out.push(...extra)
  pieces.forEach(p => { const rm = tidy(rimOf(p.s)); if (rm.length) out.push(['path', { d: setD(rm, 0.03), fill: V.shine, 'fill-opacity': 0.85, ...cl(p, 'wm-shine') }]) })
  return [['defs', {}, defs], ...out]
}


// ---- drawing (skeleton coordinates, 24 grid) ----
export default function render(icon) {
  const SX = 9, SY = 9, FX = 16.5, FY = 16.25
  let rd = ''
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); rd += `M${f2(SX + 5.6 * c)} ${f2(SY + 5.6 * s)}L${f2(SX + 7.1 * c)} ${f2(SY + 7.1 * s)}` }
  let fd = ''
  for (let k = 0; k < 6; k++) {
    const a = Math.PI / 2 + k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), px = -s, py = c
    fd += `M${f2(FX)} ${f2(FY)}L${f2(FX + 5.4 * c)} ${f2(FY + 5.4 * s)}`
    const bx = FX + 3.4 * c, by = FY + 3.4 * s
    fd += `M${f2(bx + 1.6 * c + 1.5 * px)} ${f2(by + 1.6 * s + 1.5 * py)}L${f2(bx)} ${f2(by)}L${f2(bx + 1.6 * c - 1.5 * px)} ${f2(by + 1.6 * s - 1.5 * py)}`
  }
  const lite = s => s.map(r => simplify(r, 0.05, true)).filter(r => r.length > 2)
  const flake = lite(R(fd, 1.7))
  const sun = cut(A(O(SX, SY, 4.4)), flake, 0.55)
  const rays = lite(cut(cut(R(rd, 1.7), flake, 0.55), A(O(SX, SY, 4.4)), 0.5))
  return paint((icon && icon.name) || 'sun-snow', [
    { s: rays, c: 'g', wash: 1, cls: 'wm-k' },
    { s: sun, c: 'g', wash: 1, cls: 'wm-k' },
    { s: flake, cls: 'wm-a' },
  ])
}
