// forge/hand/brutal/squirrel.mjs — a squirrel in side view sitting up and facing right: a big S-curved yellow tail behind,
// an orange upright body and round head with one pointed ear, an ink eye and nose, tiny paws holding a yellow acorn
// with an ink cap; the house ink outline, hard shadow and paper keyline. Replaces the generated ambiguous lump.
// Motion: whole squirrel sways (wm-k).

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

const TAIL = 'M10.6 20.4C4.8 20.4 2.4 15.8 3.4 11.8C4.1 9 3.6 7.4 2.6 6.4C4.4 3 9.8 2.4 11.2 6.4C12.2 9.2 10.4 11.4 10.6 14.6Z'
const BODY = 'M10.4 20.4C9.4 17.2 10.4 12.6 13.8 12C16.6 11.6 17.8 14.2 17.8 17C17.8 19 17 20.4 15.4 20.4Z'
const HEAD = 'M12 8.4C12 6.2 13.6 4.8 15.6 4.8C17.8 4.8 19 6.4 19.8 8C20.4 9.2 19.8 10.2 18.8 10.8C17.6 11.8 16.6 12.2 15.2 12.2C13.4 12.2 12 10.6 12 8.4Z'
export default function render() {
  return build([
    [{ d: TAIL, fill: C1 }],
    [
      { d: BODY, fill: ACC },
      { d: 'M13.2 6L13.4 2.6L16 4.9Z', fill: ACC },
      { d: HEAD, fill: ACC },
      { c: [16.4, 7.9, 0.85], fill: INK, w: 0, inner: true },
      { c: [19.7, 9.1, 0.55], fill: INK, w: 0, inner: true },
      { e: [17.6, 16.2, 1.4, 1.6], fill: C1, w: 1.5, inner: true },
      { d: 'M16.2 15.1C16.4 14.2 17 13.8 17.6 13.8C18.2 13.8 18.8 14.2 19 15.1Z', fill: INK, w: 1.2, inner: true },
    ],
  ])
}
