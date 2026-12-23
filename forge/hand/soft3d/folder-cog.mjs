// forge/hand/soft3d/folder-cog.mjs — the same base folder with a small raised 3D badge disc on its lower-right corner showing a cog in white; the badge is wm-s (it stays put: the spec pivots parts.A off the corner).
// One consistent soft3d folder family: every folder file carries the same base folder helper (back panel with a tab, paper,
// front panel with a slight perspective, thickness to the lower right, ground shadow), warm amber c1, no cutouts or gaps.
const N = 'folder-cog'
const BG = `var(--with-soft3d-c2, #6B7280)`
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#6E4A14'), SN = v('shine', '#FFFFFF'), C1 = v('c1', '#F5B33D'), TI = v('tint', '#FFF7E6')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, op, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tw = (p, q, t) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + (q[0] - p[0]) * t / l, p[1] + (q[1] - p[1]) * t / l] }
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], ri = Array.isArray(r) ? r[i] : r
  const t = Math.min(ri, Math.hypot(p[0] - a[0], p[1] - a[1]) / 2, Math.hypot(p[0] - b[0], p[1] - b[1]) / 2)
  const s = tw(p, a, t), e = tw(p, b, t)
  return `${i ? 'L' : 'M'}${f(s[0])} ${f(s[1])}Q${f(p[0])} ${f(p[1])} ${f(e[0])} ${f(e[1])}`
}).join('') + 'Z'
const line = pts => 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute M L H V Q C A Z path
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// face light from the upper left (0), the badge's rounded light (1)
const DEFS = (b) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0.1, y1: 0, x2: 0.9, y2: 1 }, [stop(0, SN, 0.42), stop(0.45, SN, 0.04), stop(0.7, SH, 0), stop(1, SH, 0.2)]],
  ...(b ? [['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.5), stop(0.42, SN, 0.05), stop(0.75, SH, 0), stop(1, SH, 0.28)]]] : []),
]]
const ground = (out, cx, cy, rx) => [[1, 0.07], [0.78, 0.09], [0.56, 0.12]].map(([k, o]) => out.push(P(ell(cx, cy, rx * k, 1.25 * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow')))

// THE BASE FOLDER (shared by the whole folder family): a back panel with a tab on the upper left, an optional paper sheet,
// and a front panel leaning toward the viewer (slightly wider at the top), each with its thickness to the lower right.
// front: 'lean' (closed, slight perspective), 'flat' (flush with the back), 'open' (tilted open, top edge down and out).
// x, y, s place a scaled copy (for stacks). cls: motion class of the back, fcls: of the front panel.
function folder(out, { x = 0, y = 0, s = 1, front = 'lean', paper = true, cls = 'wm-k', fcls = cls } = {}) {
  const T = ([a, b]) => [x + a * s, y + b * s], R = r => Array.isArray(r) ? r.map(z => z * s) : r * s
  const sh = (pts, r) => rpoly(pts.map(T), R(r))
  const D = [0.35 * s, 0.75 * s]
  // back panel with the tab
  const BK = [[2.6, 3.3], [8.6, 3.3], [10.4, 5.3], [20.4, 5.3], [20.4, 18.6], [2.6, 18.6]]
  const BACK = sh(BK, [1.5, 0.8, 0.8, 1.5, 1.5, 1.5])
  out.push(P(mv(BACK, ...D), { fill: C1 }, cls), P(mv(BACK, ...D), { fill: SH, 'fill-opacity': 0.42 }, cls))
  out.push(P(BACK, { fill: C1 }, cls), P(BACK, { fill: SH, 'fill-opacity': 0.2 }, cls), P(BACK, { fill: u(0) }, cls))
  out.push(S(line([[2.95, 5.2], [3.3, 3.9], [4.1, 3.65], [8.4, 3.65], [10.2, 5.65], [19.2, 5.65]].map(T)), SN, 0.5 * s, 0.6, 'wm-shine'))
  // a paper sheet standing in the folder
  if (paper) {
    const PP = front === 'open' ? [[4.4, 4.6], [18.2, 6.1], [17.4, 14], [3.8, 13]] : [[4.3, 6.1], [18.7, 6.1], [18.7, 12], [4.3, 12]]
    const PAPER = sh(PP, 0.6)
    out.push(P(mv(PAPER, 0.25 * s, 0.35 * s), { fill: SH, 'fill-opacity': 0.18 }, cls), P(PAPER, { fill: TI }, cls))
    if (front === 'open') out.push(S(line([[6.2, 7.3], [14.2, 8.1]].map(T)) + line([[6, 9.3], [12.2, 9.9]].map(T)), SH, 0.55 * s, 0.22, cls))
    out.push(S(line([PP[0], PP[1]].map(p => T([p[0] + (p === PP[0] ? 0.8 : -0.8), p[1] + 0.35]))), SN, 0.45 * s, 0.9, cls))
  }
  // the front panel
  const FP = front === 'flat' ? [[2.6, 7.6], [20.4, 7.6], [20.4, 18.6], [2.6, 18.6]]
    : front === 'open' ? [[4.9, 10.4], [22.4, 10.4], [20.6, 18.9], [2.6, 18.9]]
    : [[2.05, 8.1], [20.95, 8.1], [20.45, 18.9], [2.55, 18.9]]
  const FRONT = sh(FP, 1.4)
  out.push(P(mv(FRONT, 0.15 * s, -0.55 * s), { fill: SH, 'fill-opacity': 0.16 }, fcls))
  out.push(P(mv(FRONT, ...D), { fill: C1 }, fcls), P(mv(FRONT, ...D), { fill: SH, 'fill-opacity': 0.38 }, fcls))
  out.push(P(FRONT, { fill: C1 }, fcls), P(FRONT, { fill: u(0) }, fcls))
  const [a, b, c, e] = FP.map(T), i = 0.4 * s, j = 1.6 * s
  // lit top edge (the shine), softer lit left edge, shaded right and bottom edges
  out.push(S(line([[a[0] + j, a[1] + i], [b[0] - j, b[1] + i]]), SN, 0.6 * s, 0.85, 'wm-shine'))
  out.push(S(line([tw([a[0] + i, a[1] + j], [e[0] + i, e[1]], 0), tw([e[0] + i, e[1] - j], [a[0] + i, a[1]], 0)]), SN, 0.5 * s, 0.35, fcls))
  out.push(S(line([[b[0] - i * 0.9, b[1] + j], [c[0] - i, c[1] - j]]) + line([[c[0] - j, c[1] - i], [e[0] + j, e[1] - i]]), SH, 0.5 * s, 0.22, fcls))
}

// the badge: a small raised 3D disc standing on the folder's lower-right corner, with a white glyph
function badge(out, glyph, cls) {
  const cx = 17.5, cy = 17.5, r = 4.35
  out.push(P(ell(cx + 0.4, cy + 0.7, r + 0.15), { fill: SH, 'fill-opacity': 0.3 }, cls))
  out.push(P(ell(cx, cy, r + 0.55), { fill: C1 }, cls), P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.55 }, cls))
  out.push(P(ell(cx + 0.25, cy + 0.55, r), { fill: BG }, cls), P(ell(cx + 0.25, cy + 0.55, r), { fill: SH, 'fill-opacity': 0.4 }, cls))
  out.push(P(ell(cx, cy, r), { fill: BG }, cls), P(ell(cx, cy, r), { fill: u(1) }, cls))
  out.push(S(`M${f(cx - r + 0.75)} ${f(cy - 0.6)}A${f(r - 0.6)} ${f(r - 0.6)} 0 0 1 ${f(cx + 0.6)} ${f(cy - r + 0.75)}`, SN, 0.5, 0.55, cls))
  for (const [k, d, w] of glyph) {
    if (k === 's') out.push(S(mv(d, 0.12, 0.28), SH, w, 0.35, cls))
    if (k === 'f') out.push(P(mv(d, 0.12, 0.28), { fill: SH, 'fill-opacity': 0.35 }, cls))
  }
  for (const [k, d, w] of glyph) out.push(k === 's' ? S(d, SN, w, 1, cls) : P(d, { fill: k === 'c' ? BG : SN }, cls))
}

const GLYPH = [["s","M17.5 15V15.6M17.5 19.4V20M15 17.5H15.6M19.4 17.5H20M15.73 15.73L16.16 16.16M18.84 18.84L19.27 19.27M19.27 15.73L18.84 16.16M16.16 18.84L15.73 19.27",1.05],["f","M15.6 17.5A1.9 1.9 0 1 1 19.4 17.5A1.9 1.9 0 1 1 15.6 17.5Z"],["c","M16.75 17.5A0.75 0.75 0 1 1 18.25 17.5A0.75 0.75 0 1 1 16.75 17.5Z"]]

export default function render() {
  const out = [DEFS(true)]
  ground(out, 12.6, 20.8, 10)
  folder(out)
  badge(out, GLYPH, 'wm-s')
  return out
}
