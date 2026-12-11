// forge/hand/brutal/watermelon.mjs — a watermelon half-slice, cut edge up: a green rind, a paper rind line, pink flesh and five ink seed
// teardrops. Replaces the generated half-moon whose dark rind bar and missing flesh read as a bowl or a hat. Motion: the
// seeds are parts.S (wm-s, twinkle); the slice rocks about 12 12.

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
// lighter pen + shorter shadow than the house 2.2 / 1.25 so the colour fills are not swallowed by ink (as stroller, bike)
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
  : ['path', { d: mv(s.d, o, o), ...(s.rule ? { 'fill-rule': 'evenodd' } : {}), ...a }]
const weight = s => s.line || (s.w ?? W)
const under = s => s.cls && s.cls !== 'wm-k' ? s.cls : 'wm-shadow'
// house recipe: a paper keyline under object + shadow (keeps the ink edge on dark pages), then per group the hard ink
// shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r]} with fill, or line (an open ink
// stroke of that weight); inner shapes (details on a body) get no halo and no shadow, flat ones no shadow; top shapes
// get their own halo drawn over everything before them (a slash over its object)
function build(groups) {
  const out = [], all = groups.flat()
  for (const s of all) if (!s.inner && !s.top) for (const o of s.flat ? [S] : [S + O, S]) {
    out.push(put(s, o, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + HALO), ...LJ, class: under(s) }))
  }
  for (const g of groups) {
    for (const s of g) if (s.top) out.push(put(s, S, { fill: s.line ? 'none' : PAPER, stroke: PAPER, 'stroke-width': f(weight(s) + 2.2), ...LJ, class: s.cls || 'wm-k' }))
    for (const s of g) if (!s.inner && !s.flat && !s.top) out.push(put(s, S + O, { fill: s.line ? 'none' : INK, stroke: INK, 'stroke-width': weight(s), ...LJ, class: under(s) }))
    for (const s of g) {
      const a = { fill: s.line ? 'none' : s.fill }
      if (weight(s) > 0) Object.assign(a, { stroke: s.stroke || INK, 'stroke-width': weight(s), ...LJ })
      a.class = s.cls || 'wm-k'
      out.push(put(s, S, a))
    }
  }
  return out
}
const seed = (x, y) => 'M' + x + ' ' + (y - 1) + 'Q' + (x + 0.85) + ' ' + (y + 0.25) + ' ' + x + ' ' + (y + 0.9) + 'Q' + (x - 0.85) + ' ' + (y + 0.25) + ' ' + x + ' ' + (y - 1) + 'Z'
export default function render() {
  return build([[
    { d: 'M1.5 7.5H22.5A10.5 10.5 0 0 1 1.5 7.5Z', fill: C4 },
    { d: 'M4.25 7.5H19.75A7.75 7.75 0 0 1 4.25 7.5Z', fill: C2, inner: true, stroke: PAPER, w: 1.4 },
    { d: 'M1.5 7.5H22.5', line: W, inner: true },
    ...[[8, 10], [12, 10.5], [16, 10], [10, 13.25], [14, 13.25]].map(([x, y]) => ({ d: seed(x, y), fill: INK, w: 0, inner: true, cls: 'wm-s' })),
  ]])
}
