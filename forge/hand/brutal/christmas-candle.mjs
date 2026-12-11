// forge/hand/brutal/christmas-candle.mjs — a christmas candle: a pink pillar candle with a yellow flame, standing on two green
// holly leaves with one big orange berry at its foot; few, big parts in thick ink with the paper keyline (the generated
// wreath of tiny berries and leaves was a black mass and the candle barely read at 24px). Motion: whole flickers about
// 12 18 (wm-k), the flame is parts.A (wm-a about 12 7).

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
const put = (s, o, a) => s.c ? ['circle', { cx: f(s.c[0] + o), cy: f(s.c[1] + o), r: s.c[2], ...a }] : ['path', { d: mv(s.d, o, o), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe, as the generated brutal icons: a paper keyline under object + shadow (keeps the ink edge on dark pages),
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r]} with
// fill, or line (an open ink stroke of that weight); inner shapes (details on a body) get no halo and no shadow,
// flat ones no shadow; echo swaps the ink shadow for a colour echo (thin line work, as on sun)
function build(groups) {
  const out = [], all = groups.flat()
  for (const s of all) if (!s.inner) for (const o of s.flat ? [S] : [S + O, S]) {
    out.push(put(s, o, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + HALO), ...LJ, class: under(s) }))
  }
  for (const g of groups) {
    for (const s of g) if (!s.inner && !s.flat) out.push(put(s, S + O, { fill: s.line ? 'none' : s.echo || INK, stroke: s.echo || INK, 'stroke-width': weight(s), ...LJ, class: under(s) }))
    for (const s of g) {
      const a = { fill: s.line ? 'none' : s.fill }
      if (weight(s) > 0) Object.assign(a, { stroke: s.stroke || INK, 'stroke-width': weight(s), ...LJ })
      a.class = s.cls || 'wm-k'
      out.push(put(s, S, a))
    }
  }
  return out
}
const poly = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z'
const FLAME = 'M12 2.75C13.5 4.25 14.1 5.25 14.1 6.1A2.1 2.1 0 0 1 9.9 6.1C9.9 5.25 10.5 4.25 12 2.75Z'
const CANDLE = 'M9.25 10H14.75A0.75 0.75 0 0 1 15.5 10.75V18.5H8.5V10.75A0.75 0.75 0 0 1 9.25 10Z'
const PROFILE = [[0.25, 2.6], [0.5, 3.2], [0.75, 2.4]]
function leaf(B, T) {
  const L = Math.hypot(T[0] - B[0], T[1] - B[1]), u = [(T[0] - B[0]) / L, (T[1] - B[1]) / L], n = [-u[1], u[0]]
  const P = (a, v) => [B[0] + u[0] * a * L + n[0] * v, B[1] + u[1] * a * L + n[1] * v]
  return poly([P(0, 0), ...PROFILE.map(([a, v]) => P(a, v)), P(1, 0), ...[...PROFILE].reverse().map(([a, v]) => P(a, -v))])
}
export default function render() {
  return build([
    [{ d: leaf([11.5, 19], [2.5, 17.5]), fill: C4 }, { d: leaf([12.5, 19], [21.5, 17.5]), fill: C4 }],
    [{ d: CANDLE, fill: C2 }],
    [{ c: [12, 19.4, 2.2], fill: ACC }],
    [{ d: FLAME, fill: C1, cls: 'wm-a' }],
  ])
}
