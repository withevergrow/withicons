// forge/hand/soft3d/signature.mjs: one continuous glossy blue ink stroke (a cursive loop that crosses itself, then waves off to the right) above a short raised ruled baseline; the later strand passes OVER the earlier one at the crossing, filled, with its own soft shadow, so the tube never breaks or gaps.
// Shading is built from stacked strokes along the same centre line (wall, body, side light, specular), so any piece redrawn on top matches the tube below exactly.
// Roles: ink stroke c1, baseline c3, shadow, shine. Motion: stroke wm-k (draw), baseline wm-a (breathe), ground wm-shadow, specular wm-shine.
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#102860'), SN = v('shine', '#C0CEED'), C1 = v('c1', '#1F4FBF'), C3 = v('c3', '#A9C1F2'), INK = v('ink', '#0B1D3A')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`

// the signature as cubic segments [p0, c1, c2, p1]
const SEG = [
  [[3, 15.5], [6, 14], [10, 10], [10, 6.5]],
  [[10, 6.5], [10, 3.2], [6, 3.2], [6, 6.5]],
  [[6, 6.5], [6, 10], [7, 15.5], [9, 15.5]],
  [[9, 15.5], [10.5, 15.5], [11, 12], [12.5, 12]],
  [[12.5, 12], [14, 12], [14, 15.5], [15.5, 15.5]],
  [[15.5, 15.5], [17, 15.5], [18, 13], [21, 13]],
]
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const at = (s, t) => { const [a, b, c, d] = s, ab = lerp(a, b, t), bc = lerp(b, c, t), cd = lerp(c, d, t), abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t); return lerp(abc, bcd, t) }
// the piece of a cubic between t0 and t1 (de Casteljau)
const split = (s, t) => { const [a, b, c, d] = s, ab = lerp(a, b, t), bc = lerp(b, c, t), cd = lerp(c, d, t), abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t), m = lerp(abc, bcd, t); return [[a, ab, abc, m], [m, bcd, cd, d]] }
const sub = (s, t0, t1) => { const r = split(s, t1)[0]; return split(r, t0 / t1)[1] }
const q = p => `${f(p[0])} ${f(p[1])}`
const cd = segs => `M${q(segs[0][0])}` + segs.map(s => `C${q(s[1])} ${q(s[2])} ${q(s[3])}`).join('')
const mv = (segs, dx, dy) => segs.map(s => s.map(p => [p[0] + dx, p[1] + dy]))

// where the descending strand (segment 2) crosses the rising strand (segment 0): nearest sample pair
function crossing() {
  let best = [1e9, 0]
  for (let i = 0; i <= 200; i++) for (let j = 0; j <= 200; j++) {
    const a = at(SEG[0], i / 200), b = at(SEG[2], j / 200), dd = Math.hypot(a[0] - b[0], a[1] - b[1])
    if (dd < best[0]) best = [dd, j / 200]
  }
  return best[1]
}

const W = 2.1
// one tube along segs: wall to the lower right, body, side light toward the upper left, specular
const tube = (segs, cls = 'wm-k', w = W, col = C1) => {
  const d = cd(segs)
  return [S(cd(mv(segs, 0.25, 0.45)), col, w, 1, cls), S(cd(mv(segs, 0.25, 0.45)), SH, w, 0.42, cls), S(d, col, w, 1, cls),
    S(cd(mv(segs, -0.22, -0.3)), SN, w * 0.5, 0.32, cls)]
}
const spec = (segs, w = W, op = 0.7) => S(cd(mv(segs, -0.32, -0.42)), SN, w * 0.2, op, 'wm-shine')

export default function render() {
  const tc = crossing()
  const over = [sub(SEG[2], Math.max(0.02, tc - 0.2), Math.min(0.98, tc + 0.2))]
  const overShade = [sub(SEG[2], Math.max(0.02, tc - 0.1), Math.min(0.98, tc + 0.1))]
  const out = []
  // ground shadow
  ;[[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => out.push(P(ell(12.2, 21.3, 9.8 * k, 1.1 * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow')))
  // the ruled baseline: a slim raised rod
  out.push(...tube([[[3.5, 19.2], [9, 19.2], [15, 19.2], [20.5, 19.2]]], 'wm-a', 1.3, C3))
  out.push(S('M3.6 18.85H20.2', SN, 0.3, 0.6, 'wm-a'))
  // the whole signature as one tube
  out.push(...tube(SEG))
  // speculars: along the rising stroke, the loop top and the wave
  out.push(spec([sub(SEG[0], 0.15, 0.6)]), spec([sub(SEG[1], 0.2, 0.75)]), spec([sub(SEG[3], 0.3, 0.9)], W, 0.55), spec([sub(SEG[5], 0.35, 0.85)], W, 0.55))
  // the later strand passes over the earlier one: its soft shadow on the lower strand, then the strand itself on top
  out.push(S(cd(mv(overShade, 0.35, 0.55)), INK, W * 1.05, 0.3))
  out.push(S(cd(over), C1, W), S(cd(mv(over, -0.22, -0.3)), SN, W * 0.5, 0.32))
  out.push(spec(over, W, 0.6))
  return out
}
