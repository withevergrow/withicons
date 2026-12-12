// forge/hand/brutal/lunar-drum.mjs — a Lunar New Year barrel drum: a wide orange-red barrel under a big pale drumhead, ink studs
// across the belly round a gold crescent moon, and two pink ball-headed beaters leaning in from the top right onto the head;
// replaces the generated stack of squiggles and dots. Motion: drum wm-k (beat), beaters are parts.A (wm-a, nod about 19.5 2).

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), ACC = pal('accent', '#FF8A3D')
// lighter pen + shorter shadow than the house 2.2 / 1.25 so the colour fills are not swallowed by ink
const W = 1.6, S = -0.5, O = 0.95, HALO = 1.4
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
// house recipe (as dhak, circle-dot): a paper keyline under object + shadow (keeps the ink edge on dark pages), then per
// group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]}
// with fill, or line (an open ink stroke of that weight, optionally with a colour core of width cw: the style's fat ink
// tube); inner shapes (details on a body) get no halo and no shadow, flat ones no shadow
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
      if (s.core) out.push(put(s, S, { fill: 'none', stroke: s.core, 'stroke-width': s.cw, ...LJ, class: s.cls || 'wm-k' }))
    }
  }
  return out
}
// a crescent moon (the lunar motif) of radius r about (cx, cy), horns to the upper right
const moon = (cx, cy, r) => `M${cx} ${f(cy - r)}A${r} ${r} 0 1 0 ${f(cx + r)} ${cy}A${f(r * 0.78)} ${f(r * 0.78)} 0 0 1 ${cx} ${f(cy - r)}Z`
export default function render() {
  return build([
    [
      { d: 'M3.25 12C2.25 14.75 2.25 17.5 3.5 20A8.5 2.5 0 0 0 20.5 20C21.75 17.5 21.75 14.75 20.75 12Z', fill: ACC },
      { d: 'M5.25 16.25L5.25 16.25M8 16.85L8 16.85M16 16.85L16 16.85M18.75 16.25L18.75 16.25', line: 1.7, inner: true },
      { d: moon(11.6, 18.6, 2.2), fill: C1, w: 1.2, inner: true },
      { e: [12, 12, 8.75, 3.25], fill: PAPER, w: 1.8 },
    ],
    [
      { d: 'M18.5 2L12 9.5M22 3.5L16.75 10.25', line: 1.8, flat: true, cls: 'wm-a' },
      { c: [11.75, 9.75, 1.6], fill: C2, w: 1.4, flat: true, cls: 'wm-a' },
      { c: [16.5, 10.5, 1.6], fill: C2, w: 1.4, flat: true, cls: 'wm-a' },
    ],
  ])
}
