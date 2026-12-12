// forge/hand/brutal/shrimp.mjs — a curled prawn: a fat orange body that arcs from the head (left) over the top and round
// to the tail, cut into plated bands by ink seams, a pink fan tail tucked into the curl, an ink eye and a long antenna
// sweeping up from the head; the house ink outline, hard shadow and paper keyline. Replaces the generated C swirl.
// Motion: whole shrimp floats (wm-k).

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

const CX = 12.6, CY = 11.2, RI = 3.4, A0 = 200, A1 = 446
const ro = a => 9 - (a - A0) / (A1 - A0) * 2.6                 // outer radius tapers from the head to the tail
const pt = (r, a) => [f(CX + r * Math.cos(a * Math.PI / 180)), f(CY + r * Math.sin(a * Math.PI / 180))]
function body() {
  const out = [], inn = []
  for (let a = A0; a <= A1; a += 5) { out.push(pt(ro(a), a)); inn.push(pt(RI, a)) }
  return 'M' + [[3.4, 9.6], ...out, ...inn.reverse(), pt(RI + 1.4, A0 - 6)].map(q => q.join(' ')).join('L') + 'Z'
}
const band = a => { const [x0, y0] = pt(RI, a), [x1, y1] = pt(ro(a), a); return `M${x0} ${y0}L${x1} ${y1}` }
export default function render() {
  const [ex, ey] = pt(RI + 3, 220), [bx, by] = pt(RI, A1), [tx, ty] = pt(ro(A1), A1)
  return build([
    [{ d: 'M4.4 7.6C3.4 5.4 4.6 3 7.6 2.4', line: 1.5 }],
    [{ d: `M${bx} ${by}L8.6 ${f(by - 0.6)}C7.6 ${f(by + 1.4)} 7.6 ${f(ty)} 8.6 ${f(ty + 2)}L${tx} ${ty}Z`, fill: C2 }],
    [
      { d: body(), fill: ACC },
      { d: [band(258), band(310), band(360), band(405)].join(''), line: 1.3, inner: true },
      { c: [ex, ey, 0.9], fill: INK, w: 0, inner: true },
    ],
  ])
}
