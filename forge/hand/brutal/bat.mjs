// forge/hand/brutal/bat.mjs — a bat with spread wings: two blue wings with a scalloped lower edge either side of a round ink
// body with pointed ears and two yellow eyes; the house ink outline, hard shadow and paper keyline. Replaces the
// generated thin wings with muddy streaks that read as a bow tie. Motion: whole bat floats (wm-k).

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
const LW = [[10.5, 10], 'C', [8.5, 7], [4.5, 5.5], [1.75, 7.75], 'Q', [4.25, 8.75], [4.25, 11.25], 'Q', [6.5, 10.75], [7.5, 13.25], 'Q', [9.25, 12.75], [10.5, 15]]
const wing = m => { let d = '', c = 'M'; for (const p of LW) { if (typeof p === 'string') { c = p; continue } d += c + f(m ? 24 - p[0] : p[0]) + ' ' + f(p[1]); c = ' ' } return d.replace(/ (?=[CQ])/g, '') + 'Z' }
const BODY = 'M9.3 11L9.6 6.75L11.1 8.5H12.9L14.4 6.75L14.7 11C15 14.25 14 16.75 12 16.75C10 16.75 9 14.25 9.3 11Z'
export default function render() {
  return build([
    [{ d: wing(false), fill: C3 }, { d: wing(true), fill: C3 }],
    [
      { d: BODY, fill: INK },
      { c: [10.9, 10.6, 0.75], fill: C1, w: 0, inner: true },
      { c: [13.1, 10.6, 0.75], fill: C1, w: 0, inner: true },
    ],
  ])
}
