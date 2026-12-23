import { at, tile, icon, C, rgba, INK, SUN } from '../tools/hero-kit.mjs'

// Pure artwork: three big glossy cards on a warm background, cart, bag and basket, with "or" between them; the cart
// wears a red count badge. A price tag, a heart and a delivery truck float around them.
const O = C.solid
const big = (name, style, label, badge = '') => `<div class="sb">${icon(name, style, 190)}${badge}<b>${label}</b></div>`

export default {
  alt: 'Artwork of three large cards showing a shopping cart with a count badge of 3, a shopping bag and a shopping basket, with a sale tag, a heart and a delivery truck floating around them',
  bg: `radial-gradient(55% 60% at 60% 45%, #FFE7C2 0%, transparent 70%), linear-gradient(150deg, #FFF8EC 0%, #FFE9D2 100%)`,
  art: () => [
    at(`<div class="srow">
      ${big('shopping-cart', 'gloss', 'Cart', '<span class="sbadge">3</span>')}
      <span class="sor">or</span>
      ${big('shopping-bag', 'soft3d', 'Bag')}
      <span class="sor">or</span>
      ${big('shopping-basket', 'sticker', 'Basket')}
    </div>`, { x: 230, y: 200 }),
    at(`<span class="stag">${icon('tag', 'solid', 44, '#fff')}Sale</span>`, { x: 1130, y: 120, rot: 8 }),
    tile('heart', 'solid', { x: 900, y: 650, size: 110, tone: 'card', rot: -8 }),
    tile('truck', 'duo', { x: 1220, y: 700, size: 130, tone: 'card', rot: 5 }),
  ].join(''),
  css: `
.srow { display: flex; align-items: center; gap: 26px; }
.sb { position: relative; width: 300px; height: 370px; border-radius: 44px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px;
  box-shadow: 0 46px 80px -40px rgba(120,60,10,.6), inset 0 0 0 2px rgba(17,19,24,.05); }
.sb b { font: 800 46px/1 var(--font-display); color: ${INK}; letter-spacing: -.03em; }
.sbadge { position: absolute; right: 38px; top: 40px; display: grid; place-items: center; width: 78px; height: 78px; border-radius: 50%; background: #E5342B; color: #fff; font: 800 44px/1 var(--font-display); box-shadow: 0 0 0 7px #fff; }
.sor { font: 800 46px/1 var(--font-display); letter-spacing: -.02em; color: ${O.text}; }
.stag { display: inline-flex; align-items: center; gap: 12px; padding: 18px 32px 18px 24px; border-radius: 18px 60px 60px 18px; background: ${O.c}; color: #fff; font: 800 44px/1 var(--font-display); letter-spacing: -.02em; box-shadow: 0 24px 40px -20px rgba(120,40,10,.6); }
`,
}
