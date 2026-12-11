// forge/hand/liquid/rat.mjs — a clear-glass rat in side view facing right: a long blue glass body arching to a pointed
// snout, a round lilac ear with a pink lining, a dark glass eye, a pink nose, whiskers, two little lilac feet and a long
// lilac tail curling under the rump. The generated drawing (from the rat skeleton) was a pale blob with a stub tail, no
// eye and a ring for an ear. Same glass recipe as the house's hand-drawn animals (rabbit, black-cat).
// Motion: the whole rat wiggles (wm-k); ear, tail and feet are wm-a.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { roundStrokeSet, unionSets, translateSet } from '../../kernel/bool.mjs'
const r2 = (n) => Math.round(n * 100) / 100;
const V = (role, hex) => `var(--with-liquid-${role}, ${hex})`;
const COL = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', accent: '#FF5F8F', shine: '#FFFFFF', shadow: '#0C1A3A', edge: '#B9E6FF' };
function lin(id, x1, y1, x2, y2, stops) {
  return ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, role, op]) => ['stop', op === 1 ? { offset: o, 'stop-color': V(role, COL[role]) } : { offset: o, 'stop-color': V(role, COL[role]), 'stop-opacity': op }])];
}
function liquid(icon, parts) {
  const P = `wg-liquid-${icon}-`;
  const defs = ['defs', {}, [
    lin(P + 0, 2, 2, 22, 22, [[0, 'c1', 0.2], [0.6, 'c1', 0.45], [1, 'c1', 0.72]]),
    lin(P + 1, 2, 2, 22, 22, [[0, 'c2', 0.35], [1, 'c2', 0.8]]),
    lin(P + 2, 2, 2, 22, 22, [[0, 'c3', 0.45], [1, 'c3', 1]]),
    lin(P + 3, 2, 2, 22, 22, [[0, 'accent', 0.8], [1, 'accent', 1]]),
    ['radialGradient', { id: P + 4, cx: 8.5, cy: 7.5, r: 10, gradientUnits: 'userSpaceOnUse' },
      [['stop', { offset: 0, 'stop-color': V('shine', COL.shine), 'stop-opacity': 0.75 }], ['stop', { offset: 1, 'stop-color': V('shine', COL.shine), 'stop-opacity': 0 }]]],
    lin(P + 5, 2, 8, 10, 23, [[0, 'shadow', 0.1], [1, 'c4', 0.34]]),
    lin(P + 6, 2, 2, 22, 22, [[0, 'c3', 0.3], [1, 'c3', 0.6]]),
  ]];
  const fills = { k: `url(#${P}0)`, a: `url(#${P}1)`, s: `url(#${P}3)`, d: `url(#${P}6)`, dark: V('c3', COL.c3) };
  const out = [defs];
  for (const p of parts) if (!p.noShadow && !p.raw) for (const sh of p.shapes(0.7, 0.9)) out.push([sh[0], { ...sh[1], fill: `url(#${P}5)`, class: 'wm-shadow' }]);
  for (const p of parts) {
    if (p.raw) { out.push(...p.raw); continue; }
    const cls = p.cls || 'wm-k';
    const fill = fills[p.fill || 'k'];
    for (const sh of p.shapes(0, 0)) {
      const a = { ...sh[1] };
      if (p.fill === 'dark') { out.push([sh[0], { ...a, fill, class: cls }]); continue; }
      out.push([sh[0], { ...a, fill, stroke: 'currentColor', 'stroke-opacity': 0.35, 'stroke-width': 0.24, class: cls }]);
      out.push([sh[0], { ...a, fill: 'none', stroke: p.fill === 's' ? V('accent', COL.accent) : `url(#${P}2)`, 'stroke-width': 0.5, 'stroke-linejoin': 'round', 'stroke-opacity': 0.8, class: cls }]);
      if (!p.noShine) out.push([sh[0], { ...a, fill: `url(#${P}4)`, class: cls }]);
    }
    for (const h of (p.shine ? p.shine() : [])) out.push([h[0], { ...h[1], fill: V('edge', COL.edge), 'fill-opacity': 0.85, class: 'wm-shine' }]);
  }
  return out.map(fix);
}
function fix(n) {
  const [t, a, c] = n; const b = {};
  for (const k in a) b[k] = typeof a[k] === 'number' ? r2(a[k]) : a[k];
  return c ? [t, b, c.map(fix)] : [t, b];
}
const C = (cx, cy, r) => (dx, dy) => ['circle', { cx: cx + dx, cy: cy + dy, r }];
const E = (cx, cy, rx, ry) => (dx, dy) => ['ellipse', { cx: cx + dx, cy: cy + dy, rx, ry }];
const R = (x, y, w, h, rx) => (dx, dy) => ['rect', { x: x + dx, y: y + dy, width: w, height: h, rx }];
// path from absolute point commands: list of [cmd, ...nums] where nums are x,y pairs (arcs: A rx ry rot large sweep x y)
const Pth = (cmds, extra = {}) => (dx, dy) => ['path', { d: cmds.map(([c, ...n]) => c + (c === 'A' ? [n[0], n[1], n[2], n[3], n[4], r2(n[5] + dx), r2(n[6] + dy)] : n.map((v, i) => r2(v + (i % 2 ? dy : dx)))).join(' ')).join(''), ...extra }];

const BODY = [
  ['M', 7, 17], ['C', 4.75, 17, 3.75, 15.5, 3.75, 13.5], ['C', 3.75, 10.25, 6.5, 8.25, 10.25, 8.25], ['C', 13.25, 8.25, 15.5, 9.25, 17.25, 11],
  ['L', 21, 14.25], ['C', 21.75, 14.9, 21.4, 15.9, 20.5, 16], ['L', 17.5, 16.4], ['C', 16.6, 16.8, 15.75, 17, 14.75, 17], ['Z'],
]
const TAIL = unionSets(parsePath('M4.75 15.5C2.25 15.75 1.5 17.75 2.25 19C3 20.25 5.25 20.5 8 19.75', 0.15).map(s => roundStrokeSet(s.pts, 1.3)))
const tail = (dx, dy) => ['path', { d: setD(translateSet(TAIL, dx, dy)), 'fill-rule': 'evenodd' }]

export default function render(icon) {
  const name = (icon && icon.name) || 'rat'
  return liquid(name, [
    { fill: 'a', cls: 'wm-a', shapes: (dx, dy) => [tail(dx, dy)], noShine: true },
    { fill: 'a', cls: 'wm-a', shapes: (dx, dy) => [R(9, 16.4, 2, 2.85, 1)(dx, dy), R(14, 16.1, 2, 3.15, 1)(dx, dy)], noShine: true },
    { shapes: (dx, dy) => [Pth(BODY)(dx, dy)], shine: () => [E(7.4, 11.6, 1.3, 0.55)(0, 0)] },
    { fill: 'a', cls: 'wm-a', shapes: (dx, dy) => [C(13.75, 8, 2.35)(dx, dy)], noShadow: true, shine: () => [E(12.9, 6.9, 0.55, 0.35)(0, 0)] },
    { fill: 's', cls: 'wm-a', shapes: (dx, dy) => [C(13.85, 8.1, 1.15)(dx, dy)], noShadow: true, noShine: true },
    { raw: [['path', { d: 'M19.25 14.6L22.25 13.75M19.4 15.35L22.4 15.9', stroke: V('c3', COL.c3), 'stroke-width': 0.35, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }]] },
    { fill: 'dark', shapes: (dx, dy) => [C(16.85, 12.35, 0.95)(dx, dy)], noShadow: true },
    { raw: [['circle', { cx: 16.55, cy: 12, r: 0.32, fill: V('shine', COL.shine), class: 'wm-k' }]] },
    { fill: 's', shapes: (dx, dy) => [C(20.95, 15.1, 0.7)(dx, dy)], noShadow: true, noShine: true },
  ])
}
