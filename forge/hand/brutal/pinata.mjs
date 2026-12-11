// forge/hand/brutal/pinata.mjs — a donkey pinata hanging from a string, side view facing right: a yellow body, neck and
// head with an ear and an ink eye, a pink zigzag fringe band across the body and up the neck, two stubby legs and a
// tail tuft; the house ink outline, hard shadow and paper keyline. Replaces the generated ladder of strokes.
// Motion: whole pinata sways from the string (wm-k), tail tuft parts.A (wm-a).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = 2.2, S = -0.6, O = 1.25, HALO = 1.4
const f = n => +(+n).toFixed(2)
// move an absolute M L C Q A H V Z path by (dx, dy)
function mv(d, dx, dy) {
  let out = ''
  for (const [, c, a] of d.matchAll(/([MLCQAHVZ])([^MLCQAHVZ]*)/g)) {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
    out += c + n.map((v, i) => {
      if (c === 'H') return f(v + dx)
      if (c === 'V') return f(v + dy)
      if (c === 'A') { const j = i % 7; return j === 5 ? f(v + dx) : j === 6 ? f(v + dy) : v }
      return f(v + (i % 2 ? dy : dx))
    }).join(' ')
  }
  return out
}
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const put = (s, o, a) => s.c ? ['circle', { cx: f(s.c[0] + o), cy: f(s.c[1] + o), r: s.c[2], ...a }]
  : s.e ? ['ellipse', { cx: f(s.e[0] + o), cy: f(s.e[1] + o), rx: s.e[2], ry: s.e[3], ...a }] : ['path', { d: mv(s.d, o, o), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe, as the generated brutal icons: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight, with an optional colour core of width cw); inner shapes
// (details on a body) get no halo and no shadow, flat ones no shadow
function build(groups) {
  const out = [], all = groups.flat()
  for (const s of all) if (!s.inner) for (const o of s.flat ? [S] : [S + O, S]) {
    out.push(put(s, o, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + HALO), ...LJ, class: under(s) }))
  }
  for (const g of groups) {
    for (const s of g) if (!s.inner && !s.flat) out.push(put(s, S + O, { fill: s.line ? 'none' : INK, stroke: INK, 'stroke-width': weight(s), ...LJ, class: under(s) }))
    for (const s of g) {
      const a = { fill: s.line ? 'none' : s.fill }
      if (weight(s) > 0) Object.assign(a, { stroke: s.stroke || INK, 'stroke-width': weight(s), ...LJ })
      a.class = s.cls || 'wm-k'
      out.push(put(s, S, a))
      if (s.core) out.push(put(s, S, { fill: 'none', stroke: s.core, 'stroke-width': s.cw, ...LJ, class: a.class }))
    }
  }
  return out
}

const BODY = 'M3.6 9.4H13.4V5.2C13.4 3.9 14.3 3 15.6 3H18.2C19.6 3 20.6 4 20.6 5.4V6.2C20.6 7.2 19.9 8 18.8 8H17.2V15.4H3.6Z'
const zig = (x0, x1, y, h, n) => { let d = ''; const s = (x1 - x0) / n; for (let i = 1; i <= n; i++) d += `L${f(x0 + s * i - s / 2)} ${f(y - h)}L${f(x0 + s * i)} ${y}`; return d }
const FRINGE = `M4.7 13${zig(4.7, 16.1, 13, 1.2, 6)}V14.3H4.7Z`
const NECK = `M14.5 8.6${zig(14.5, 16.1, 8.6, 1, 1)}V10.4L14.5 11.2Z`
export default function render() {
  return build([
    [{ d: 'M9.4 1.6V9.4', line: 1.4 }],
    [{ d: 'M3.6 10.6L1.8 12.4M3.6 12.2L2 14.4', line: 1.6, cls: 'wm-a' }],
    [{ d: 'M4.6 15.4V19.6H6.8V15.4M13.6 15.4V19.6H15.8V15.4', fill: C1 }],
    [
      { d: 'M15 3.2L15.6 1.2L17 3.1Z', fill: C1 },
      { d: BODY, fill: C1 },
      { d: FRINGE, fill: C2, w: 0, inner: true },
      { d: NECK, fill: C2, w: 0, inner: true },
      { d: 'M4.7 13' + zig(4.7, 16.1, 13, 1.2, 6) + 'M4.7 14.3H16.1', line: 0.9, inner: true },
      { c: [18.2, 5.3, 0.75], fill: INK, w: 0, inner: true },
      { d: BODY, line: W, inner: true },
    ],
  ])
}
