import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// A small shop page: header with search, account, wishlist and a cart with a count badge, and one product card with a
// heart, star rating and an "Add to cart" button in words. Header and button use the same cart and the same word.
const R = C.solid, F = 'line'
const act = (n, label, badge = '') => `<div class="ac"><span>${icon(n, F, 68)}${badge}</span><b>${label}</b></div>`

export default {
  alt: 'An online shop page. The header has a search box and labelled account, wishlist and cart icons, with a badge of 3 on the cart. Below, a product card for a blue mug has a wishlist heart, a star rating, a price, a free delivery line with a truck and an Add to cart button with a cart icon.',
  bg: `linear-gradient(150deg, #FFF8EC 0%, #FFE6D0 100%)`,
  art: () => at(`<div class="sh">
      <div class="sh__top">
        <div class="se">${icon('search', F, 48)}<span>Search the shop</span></div>
        ${act('user', 'Account')}${act('heart', 'Wishlist')}${act('shopping-cart', 'Cart', '<em>3</em>')}
      </div>
      <div class="sh__pic">${icon('coffee', 'suite', 370)}<span class="sv">${icon('heart', F, 64)}</span></div>
      <div class="sh__info">
        <b class="nm">Blue mug</b>
        <div class="rt">${[0, 1, 2, 3].map(() => icon('star', 'solid', 46, '#B45309')).join('')}${icon('star', F, 46, '#B45309')}<span>4 out of 5</span></div>
        <b class="pr">$18</b>
        <div class="dl">${icon('truck', F, 52)}<span>Free delivery</span></div>
        <span class="bt">${icon('shopping-cart-plus', F, 60)}Add to cart</span>
      </div>
    </div>`, { x: 110, y: 90, w: 1380, h: 820 }),
  css: `
.sh { position: relative; height: 100%; border-radius: 40px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px rgba(120,60,10,.6); }
.sh__top { box-sizing: border-box; display: flex; align-items: center; gap: 20px; height: 184px; padding: 0 40px; border-bottom: 2px solid ${rgba(INK, 0.08)}; }
.se { box-sizing: border-box; display: flex; align-items: center; gap: 18px; width: 700px; height: 96px; margin-right: auto; padding: 0 30px; border-radius: 48px; background: #F4F3F0; }
.se span:not(.hk-icon) { font: 600 36px/1 var(--font-display); color: #5A606D; }
.ac { width: 164px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
.ac > span { position: relative; line-height: 0; }
.ac b { font: 700 32px/1 var(--font-display); letter-spacing: -.01em; }
.ac em { position: absolute; left: 44px; top: -20px; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: ${R.text}; box-shadow: 0 0 0 5px #fff; color: #fff; font: 800 34px/1 var(--font-display); }
.sh__pic { position: absolute; left: 40px; top: 224px; width: 620px; height: 556px; border-radius: 32px; background: #FBF1E7; display: grid; place-items: center; }
.sv { position: absolute; right: 26px; top: 26px; display: grid; place-items: center; width: 108px; height: 108px; border-radius: 50%; background: #fff; color: ${INK}; box-shadow: 0 16px 30px -16px rgba(120,60,10,.6); }
.sh__info { position: absolute; left: 720px; right: 40px; top: 224px; height: 556px; display: flex; flex-direction: column; justify-content: space-between; }
.nm { font: 800 76px/1 var(--font-display); letter-spacing: -.04em; }
.rt { display: flex; align-items: center; gap: 6px; } .rt span:not(.hk-icon) { margin-left: 16px; font: 600 36px/1 var(--font-display); color: #5A606D; }
.pr { font: 800 72px/1 var(--font-display); letter-spacing: -.04em; }
.dl { display: flex; align-items: center; gap: 18px; font: 600 38px/1 var(--font-display); }
.bt { display: flex; align-items: center; justify-content: center; gap: 22px; height: 128px; border-radius: 36px; background: ${R.text}; color: #fff; font: 800 52px/1 var(--font-display); letter-spacing: -.025em; }
`,
}
