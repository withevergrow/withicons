// forge/hand/soft3d/chef-hat.mjs — a chef's toque as three clearly separate round puffs (the top one behind) over a pleated
// crown, each white puff with its own soft grey shadow side and a crisp contact rim, on a firm slate band with red piping.
// Replaces a pale low-contrast blob: the grey shading and rims give the scallops a silhouette on white, the band anchors it.
// Roles (as the chef-hat palettes): crown c1, band c2, piping c3. Motion: crown wm-k (the toque rises), band wm-a.
const N = 'chef-hat'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const WHITE = v('c1', '#F7F8FA'), BANDC = v('c2', '#6F7F98'), PIPE = v('c3', '#E5483F')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const F = (d, c, o, cls) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const dot = (x, y, r) => ell(x, y, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`
// a raised round puff: shaded wall down-right, white face with a grey shadow side, contact rim
const puff = (x, y, r) => {
  const W = [1, 2, 3].map(i => dot(x + 0.22 * i, y + 0.2 * i, r)).join('')
  return [F(W, WHITE, 1, 'wm-k'), F(W, SH, 0.3, 'wm-k'), F(dot(x, y, r), WHITE, 1, 'wm-k'), F(dot(x, y, r), url(1), 1, 'wm-k'), S(dot(x, y, r), SH, 0.5, 0.45, 'wm-k')]
}

export default function render() {
  const n = [['defs', {}, [
    ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.62, SH, 0.02), stop(1, SH, 0.28)]],
    // the puff: lit upper left, a real grey shadow side to the lower right
    ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.9), stop(0.42, SN, 0), stop(0.72, SH, 0.12), stop(1, SH, 0.36)]],
  ]]]
  for (const [k, o] of [[1, 0.06], [0.78, 0.08], [0.56, 0.11]]) n.push(F(ell(12.4, 21.6, 8.6 * k, 1.3 * k), SH, o, 'wm-shadow'))
  // pleated crown body: wall, face (shade to the right), rim, pleats
  const NECK = 'M6.9 11H17.1L16.6 16.8H7.4Z'
  const NW = [1, 2, 3].map(i => `M${f(6.9 + 0.22 * i)} ${f(11 + 0.2 * i)}H${f(17.1 + 0.22 * i)}L${f(16.6 + 0.22 * i)} ${f(16.8 + 0.2 * i)}H${f(7.4 + 0.22 * i)}Z`).join('')
  n.push(F(NW, WHITE, 1, 'wm-k'), F(NW, SH, 0.3, 'wm-k'), F(NECK, WHITE, 1, 'wm-k'), F(NECK, url(0), 1, 'wm-k'), S(NECK, SH, 0.5, 0.45, 'wm-k'))
  n.push(S('M9.8 13.2V16.3M12 13.2V16.3M14.2 13.2V16.3', SH, 0.55, 0.28, 'wm-k'))
  // the back puff, then the two front puffs, each its own round light so the scallops stay separate
  n.push(...puff(12, 7.3, 4), ...puff(7.3, 10.2, 3.3), ...puff(16.7, 10.2, 3.3))
  n.push(S('M9.4 5.6C10 4.6 11 4 12.1 3.95M4.9 9.2C5.3 8.2 6.1 7.5 7.1 7.35M14.6 8.6C15 7.9 15.6 7.5 16.4 7.4', SN, 0.7, 0.95, 'wm-shine'))
  // the band: wall, face, piping, lit top edge
  const B = rr(6, 16.3, 12.4, 4, 1.4)
  const BW = [1, 2, 3, 4].map(i => rr(6 + 0.12 * i, 16.3 + 0.22 * i, 12.4, 4, 1.4)).join('')
  n.push(F(BW, BANDC, 1, 'wm-a'), F(BW, SH, 0.35, 'wm-a'), F(B, BANDC, 1, 'wm-a'), F(B, url(0), 1, 'wm-a'), S(B, SH, 0.5, 0.4, 'wm-a'))
  n.push(P('M6.1 18.35H18.3', { fill: 'none', stroke: PIPE, 'stroke-width': 0.9 }, 'wm-a'))
  n.push(S('M7.3 16.95H17.1', SN, 0.5, 0.6, 'wm-shine'))
  return n
}
