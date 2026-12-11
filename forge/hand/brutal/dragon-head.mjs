// forge/hand/brutal/dragon-head.mjs — a dragon head in profile facing left: an orange head with a long snout, a big yellow
// horn sweeping back, green spikes down the neck, one white eye under an ink brow, a nostril, a closed jaw with one
// white fang and a curling whisker; big flat shapes in the house ink outline, hard shadow and paper keyline. Replaces
// the generated front view whose whiskers, antlers and teeth merged at small sizes.
// Motion: horn is parts.A (wm-a, wiggle about 12 9.5), head wm-k.

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => 'var(--with-brutal-' + k + ', ' + hex + ')'
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = 1.4, S = -0.45, O = 0.9, HALO = 1.4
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
// then per group the hard ink shadows down-right, then the flat fills ringed in ink. A shape is {d | c:[x,y,r] | e:[x,y,rx,ry]} with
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
const HEAD = 'M3.5 9.75L10.5 8C11.5 6.5 12.5 5.75 14.5 5.75C17.5 5.75 19.5 7.5 20 10.5L20.75 20.5H13.5C12.5 17.25 10.5 15.25 8 15L4 14.75C2.75 14.75 2.25 14 2.25 12.25C2.25 10.75 2.6 10 3.5 9.75Z'
export default function render() {
  return build([
    [
      { d: 'M14.25 6.5C15.75 3.75 18.25 2.25 21.25 2C19.75 3.75 19.25 5.5 19 7.5Z', fill: C1, cls: 'wm-a' },
      { d: 'M19.75 9.25L22.25 11L20.25 13.25ZM20.25 14.25L22.5 16.25L20.5 18.25Z', fill: C4 },
      { d: 'M5.5 15C5 17.5 6 19 7.75 19.25', line: 0.95 },
    ],
    [
      { d: HEAD, fill: ACC },
      { e: [14, 10, 1.5, 1.6], fill: PAPER, w: 0.9, inner: true },
      { c: [13.6, 10.3, 0.75], fill: INK, w: 0, inner: true },
      { d: 'M11.75 7.9L15.75 7.6', line: 0.95, inner: true },
      { c: [4.4, 11, 0.6], fill: INK, w: 0, inner: true },
      { d: 'M6.25 13.1L7 14.75L7.75 13.1Z', fill: PAPER, w: 0.9, inner: true },
      { d: 'M2.75 13H11.25', line: 0.9, inner: true },
    ],
  ])
}
