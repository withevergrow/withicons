import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// The same "Our plan" slide twice. Left: four styles, four sizes, four colours, nothing lines up. Right: the same four icons
// in one line style, one size, one blue. A cross / tick and words carry the verdict, not colour alone.
const B = C.line.text, NO = '#A63A12', OK = '#157A43'
const W = 712, H = 610, Y = 204
const ITEMS = [['trending-up', 'Growth'], ['users', 'Team'], ['lightbulb', 'Ideas'], ['handshake', 'Partners']]
// [style, size, colour, nudge x, nudge y] for the mixed slide
const MIX = [['sketch', 172, '#157A43', -34, -6], ['solid', 66, '#BA2F0E', 30, 34], ['kawaii', 138, INK, 26, -14], ['soft3d', 104, INK, -26, 20]]
const slide = (cls, cells) => `<div class="mv ${cls}"><b class="mv-t">Our plan</b><div class="mv-g">${cells}</div></div>`
const cell = (svg, label, nudge = '') => `<div class="mv-c"><span class="mv-i"><span style="${nudge}">${svg}</span></span><b>${label}</b></div>`
const head = (ic, col, text) => `<div class="mv-h" style="color:${col}">${icon(ic, 'solid', 64, col)}<b>${text}</b></div>`

export default {
  alt: 'The same slide with four icons for growth, team, ideas and partners, shown twice: on the left, marked with a cross, the icons mix sketch, solid, cute and 3D styles at different sizes and colours; on the right, marked with a tick, all four are blue line icons at one size in a neat grid',
  bg: 'linear-gradient(160deg, #F4F6FD 0%, #E4E9FA 100%)',
  art: () => [
    at(head('x-circle', NO, 'Mixed'), { x: 72, y: 96 }),
    at(head('check-circle', OK, 'Matched'), { x: 816, y: 96 }),
    at(slide('is-mixed', ITEMS.map(([n, l], i) => { const [s, z, c, dx, dy] = MIX[i]; return cell(icon(n, s, z, c), l, `translate:${dx}px ${dy}px`) }).join('')), { x: 72, y: Y, w: W, h: H }),
    at(slide('is-one', ITEMS.map(([n, l]) => cell(icon(n, 'line', 116, B), l)).join('')), { x: 816, y: Y, w: W, h: H }),
    at('<div class="mv-f">4 styles, 4 sizes, 4 colours</div>', { x: 72, y: 854, w: W }),
    at('<div class="mv-f">1 style, 1 size, 1 colour</div>', { x: 816, y: 854, w: W }),
  ].join(''),
  css: `
.mv { box-sizing: border-box; height: 100%; padding: 44px 48px; border-radius: 24px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 44px 80px -44px rgba(30,50,130,.5); }
.mv-t { font: 800 50px/1 var(--font-display); letter-spacing: -.035em; color: ${INK}; }
.mv-g { display: grid; grid-template-columns: 1fr 1fr; row-gap: 20px; margin-top: 24px; }
.mv-c { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.mv-i { height: 164px; display: grid; place-items: center; }
.mv-i > span { display: block; line-height: 0; }
.mv-c b { font: 700 36px/1.1 var(--font-display); letter-spacing: -.02em; color: ${INK}; }
.mv-h { display: flex; align-items: center; gap: 18px; }
.mv-h b { font: 800 56px/1 var(--font-display); letter-spacing: -.035em; }
.mv-f { text-align: center; font: 700 36px/1.1 var(--font-display); letter-spacing: -.02em; color: #3E4452; }
`,
}
