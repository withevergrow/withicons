// forge/hand/brutal/toaster.mjs — a pink toaster with rounded shoulders and two orange toast slices popping out of its slots, a yellow lever
// on the side, a paper dial and a flat ink base. Replaces the generated box whose two slots read as bunny ears. Motion:
// the toast is parts.A (wm-a, bounce about 12 10).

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
export default function render() {
  return build([
    [
      { d: 'M5 12V7.75Q4.25 7.5 4.5 6.25Q5 4.5 7.25 4.5Q9.5 4.5 10 6.25Q10.25 7.5 9.5 7.75V12Z', fill: ACC, cls: 'wm-a' },
      { d: 'M12.5 12V7.75Q11.75 7.5 12 6.25Q12.5 4.5 14.75 4.5Q17 4.5 17.5 6.25Q17.75 7.5 17 7.75V12Z', fill: ACC, cls: 'wm-a' },
    ],
    [
      { d: 'M19.25 13.25H21.5', line: 2 },
      { d: 'M6 10H16.5A3 3 0 0 1 19.5 13V19.5H3V13A3 3 0 0 1 6 10Z', fill: C2 },
      { c: [15.75, 15.75, 1.1], fill: PAPER, inner: true, w: 1.2 },
      { d: 'M5.5 13H11', line: 1.4, inner: true },
    ],
    [{ d: 'M4 20.75H18.5', line: 2 }],
  ])
}
