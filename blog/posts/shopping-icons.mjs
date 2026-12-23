import { p, h2, ul, art, swapGrid, icon, iconGrid, styleRow, table, callout, doDont, verdict, code, cta, L, N_ICONS, N_STYLES } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'line', 28)} <strong>${label}</strong>`

export default {
  slug: 'shopping-icons',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-shopping-icons',
  stickers: [['shopping-cart', 'gloss'], ['shopping-bag', 'clay'], ['tag', 'sticker']],
  title: 'Shopping cart icon or bag? A guide to free ecommerce icons',
  cardTitle: 'Cart, bag or basket?',
  h1: 'Shopping <em>cart icon</em>, bag or basket? Ecommerce icons explained',
  dek: 'The cart in the corner of a shop does a lot of work. Here is when to use a cart, a bag or a basket, which icons a store needs from wishlist to shipping, how to show a count badge people can read, and what the licence says when you sell.',
  description: 'Shopping cart icon, bag or basket? Which ecommerce icons a store needs, count badges, accessible labels and licences for Shopify or Etsy. Free SVG and PNG, MIT.',
  keywords: ['shopping cart icon', 'ecommerce icons', 'shopping bag icon', 'cart vs bag icon', 'add to cart icon', 'free ecommerce icons', 'basket icon', 'checkout icon', 'cart badge'],
  about: ['Shopping cart software', 'E-commerce', 'Icon (computing)', 'Web accessibility'],
  related: ['free-icon-pack', 'sell-products-with-free-icons', 'free-icons-commercial-use'],
  tldr: [
    `<strong>All three mean "your order".</strong> The ${L.icon('shopping-cart', 'shopping cart icon')} is the most widely recognised; a ${L.icon('shopping-bag', 'bag')} suits fashion, beauty and boutique brands; a ${L.icon('shopping-basket', 'basket')} suits groceries and markets. Pick one and use it everywhere.`,
    '<strong>A store needs about a dozen icons:</strong> cart, add to cart, wishlist heart, search, account, tag or discount, credit card, receipt, truck, package, returns and store.',
    '<strong>Show the item count as a badge with real text.</strong> Screen readers should hear "Cart, 3 items", not just "cart" or "3".',
    '<strong>Keep a visible label on the main button.</strong> "Add to cart" in words beats a lone cart-plus icon.',
    `<strong>Free to use in a shop you run:</strong> with icons are MIT licensed, so they can go in your Shopify, WooCommerce or Etsy store with no credit line. Just do not resell the icon files themselves as a pack.`,
  ],
  faq: [
    { q: 'Should my store use a shopping cart or a shopping bag icon?', a: 'Either works, because shoppers know both. A cart is the most widely recognised and suits big catalogues, electronics and general stores. A bag feels lighter and more boutique, so many fashion and beauty brands use it. Use the word that matches the icon ("Bag" or "Cart") and keep it the same on every page.' },
    { q: 'What icon should an add to cart button use?', a: 'Use a cart or bag with a plus (like shopping-cart-plus), next to the words "Add to cart". The text matters more than the icon on the main product button. Icon-only add buttons are fine on small product cards in a grid, as long as they have an accessible name such as "Add Blue Mug to cart".' },
    { q: 'Is a heart or a star better for a wishlist?', a: 'A heart is the common choice for wishlists and favourites in shops. Stars usually mean ratings in ecommerce, so using a star for "save" can be confused with reviews. A bookmark also works if your brand avoids hearts.' },
    { q: 'How do I make a cart icon with a number badge accessible?', a: 'Put the count in real text inside the button and give the whole button one name, such as "Cart, 3 items". Hide the decorative icon from screen readers. If the count changes after someone adds a product, also announce "Added to cart" in a polite live region or a visible message.' },
    { q: 'Can I use free icons in my Shopify or Etsy shop?', a: 'Yes, if the licence allows commercial use. MIT icons such as with icons can be used in your store design, banners and product photos with no credit. Selling the icons themselves as a clipart or sticker pack is a different matter: check the licence first, because most free icon licences forbid it or attach conditions.' },
    { q: 'Where can I get free ecommerce icons?', a: 'with icons has free shopping cart, bag, basket, tag, receipt, truck, wallet and credit card icons in every style as SVG and PNG, MIT licensed, with no sign-up. Lucide (ISC), Heroicons (MIT), Tabler (MIT) and Material Symbols (Apache 2.0) are good free sets too.' },
  ],
  sources: [
    { title: 'W3C: Understanding WCAG 2.2 SC 1.1.1 Non-text Content', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html' },
    { title: 'W3C: Understanding WCAG 2.2 SC 4.1.3 Status Messages', url: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html' },
    { title: 'W3C: Understanding WCAG 2.2 SC 2.5.8 Target Size (Minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
    { title: 'MDN: aria-live', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live' },
    { title: 'Nielsen Norman Group: Icon Usability', url: 'https://www.nngroup.com/articles/icon-usability/' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">A shopping cart icon is the trolley symbol that means "your order" on almost every online store; a shopping bag and a basket mean the same thing, and the right one depends on what you sell and how your brand feels. Carts suit big catalogues, bags suit fashion and boutiques, baskets suit groceries, and whichever you pick should stay the same on every page. with icons has all three, plus the rest of a store’s icons, free as SVG and PNG in ${N_STYLES} styles under the MIT licence, with no attribution and no sign-up.</span>`)}
${p(`This guide covers which icon to use where, from add to cart to the shipping truck, how to show a count badge that everyone can read, and what licences mean once you are selling. The icons shown are the real ones from our ${L.page('categories/commerce.html', 'commerce category')}, and each tile links to its page for copying or downloading.`)}

${h2('Cart vs bag vs basket: which shopping icon should I use?')}
${p('Shoppers recognise all three, so none of them is wrong. What changes is the feel. A cart says "big shop, lots of choice". A bag feels like walking out of a boutique. A basket is a quick trip to the market. Match the icon to the store people imagine when they land on yours.')}
${table(['Icon', 'Feels like', 'Common in', 'Pair it with the word'], [
  [cell('shopping-cart', 'Cart'), 'Big store, lots of choice', 'General stores, marketplaces, electronics, B2B', '"Cart"'],
  [cell('shopping-bag', 'Bag'), 'Boutique, light, personal', 'Fashion, beauty, gifts, lifestyle brands', '"Bag"'],
  [cell('shopping-basket', 'Basket'), 'Market, everyday, fresh', 'Groceries, food delivery, farm shops', '"Basket"'],
], 'Cart, bag or basket: all three mean "your order". Pick by the store you are, then never mix them.')}
${p('Language and market play a part too. In British English "basket" is a common word for the online cart, and in American English "cart" is the default. Whatever you choose, use the same word in the header, the button and the checkout page. Seeing a bag icon above a "View cart" link makes people pause for no reason.')}
${verdict({
  a: ['the cart', ['You sell many kinds of products or run a marketplace.', 'Your customers are used to big retailers.', 'You want the most widely recognised symbol.']],
  b: ['the bag (or basket)', ['You sell fashion, beauty, gifts or a small curated range: use the bag.', 'You sell groceries or food: use the basket.', 'Your brand is soft, personal or premium.']],
  title: 'Cart or bag: which one should you pick?',
})}

${h2('Which icons does an online store need?')}
${p('Most shops get by with about a dozen icons. Here they are in one matching set, so nothing looks borrowed from another site:')}
${iconGrid(['shopping-cart', 'shopping-cart-plus', 'shopping-bag', 'shopping-basket', 'heart', 'search', 'user', 'tag', 'badge-percent', 'credit-card', 'wallet', 'receipt', 'truck', 'package', 'package-check', 'store'], 'line', 'A complete store set in line style: cart, add to cart, bag, basket, wishlist, search, account, price tag, discount, card, wallet, receipt, shipping, parcel, delivered and store.')}
${table(['Icon', 'Use it for', 'Watch out for'], [
  [cell('shopping-cart-plus', 'Add to cart'), 'The add button on product cards and pages.', 'Keep the words "Add to cart" on the main button.'],
  [cell('heart', 'Wishlist'), 'Save for later, favourites, wishlist page.', 'Stars mean ratings in shops: do not use a star to save.'],
  [cell('tag', 'Price or sale tag'), 'Prices, sale labels, product tags.', 'A tag alone can mean "label"; add "Sale" or the price.'],
  [cell('badge-percent', 'Discount'), 'Coupons, promo codes, percent off.', 'Use one discount icon, not tag, percent and ticket all at once.'],
  [cell('credit-card', 'Payment'), 'Checkout, payment methods, billing.', 'Card brand logos are not icons: use the official ones from the payment provider.'],
  [cell('receipt', 'Receipt'), 'Orders, order history, invoices.', 'Fine for "Orders" in the account menu, with the word.'],
  [cell('truck', 'Shipping'), 'Delivery info, free shipping banners, tracking.', 'Promise only what you actually ship.'],
  [cell('package-check', 'Delivered'), 'Order status: delivered or complete.', 'Pair it with package for "shipped" so the steps read in order.'],
  [cell('store', 'Store'), 'Store locator, "pick up in store", seller pages.', 'Not the same as "home": keep the home icon for the homepage.'],
], 'What each store icon is for.')}
${art('m-shopping-icons-shop-page', 'The set at work on one page: a heart saves, stars rate, and the header and the button use the same cart with the same word.', { brief: 'A shop header and product card using the set' })}
${p(`Payment brand logos (Visa, PayPal, Apple Pay and so on) and social media logos are not in with icons, and that is on purpose: we draw no brand logos. Use the official badges your payment provider or platform gives you, which also keeps you inside their brand rules.`)}

${h2('How do I show a count badge on a cart icon?')}
${p('The small number on the cart is one of the most looked-at pixels in a store. A few rules keep it readable:')}
${ul([
  '<strong>Top-right corner, overlapping the icon slightly.</strong> That is where people look for it.',
  '<strong>Strong contrast.</strong> White text on your accent colour, or the reverse. Make sure the badge also stands out against the header behind it.',
  '<strong>Cap the number.</strong> Show "9+" or "99+" rather than squeezing four digits into a dot.',
  '<strong>Hide it at zero</strong>, or show an empty cart. A badge that says "0" is noise.',
  '<strong>Count items, consistently.</strong> Decide whether "2 mugs" is 1 or 2, and match the number in the cart page.',
])}
${art('m-shopping-icons-count-badge', 'Same cart, different badges. The top row stays readable at a glance; each badge below it breaks one rule.', { brief: 'Count badges done well and badly' })}
${p(`For your developer, the accessible version is short: the button gets one name that includes the count, the icon is hidden from screen readers, and adding a product is announced. WCAG 2.2 calls these "status messages" (success criterion 4.1.3).`)}
${code(`<a href="/cart" class="cart">
  <svg aria-hidden="true">…</svg>
  <span class="visually-hidden">Cart,</span>
  <span class="badge">3</span>
  <span class="visually-hidden">items</span>
</a>
<p role="status" class="visually-hidden">Added to cart</p>`)}
${callout('note', `Icon-only buttons still need a tap area of at least 24 by 24 CSS pixels (the WCAG 2.2 AA minimum), and bigger is kinder on phones. Our ${L.post('icon-button-size-and-labels', 'icon button guide')} explains sizes and labels in plain words.`)}

${h2('Should the add to cart button use an icon, words or both?')}
${p('Both, on the product page. Nielsen Norman Group’s research on icon usability keeps finding that labels make icons usable; "Add to cart" is the most important button in your store, so it should never rely on a picture alone. On small product cards in a grid, an icon-only cart-plus is fine if it has a proper accessible name, such as "Add Blue Mug to cart".')}
${doDont(
  '<p>Use one cart (or bag) style everywhere. Write "Add to cart" next to the icon on product pages. Use a heart for wishlist and stars for ratings. Show the cart count in text. Swap the icon to a filled version or a check for a moment after adding, so people see it worked.</p>',
  '<p>Mix a cart in the header with a bag on the button. Use a star for "save". Show "0" on an empty cart. Rely on colour alone for "in stock" or "sold out". Use payment logos you redrew yourself.</p>',
)}
${p(`That last "it worked" moment is a nice place for a little motion. Every with icons icon has an optional hover or loop animation, and the ${L.post('animated-icons', 'animated icons post')} explains when motion helps and when it just distracts.`)}
${swapGrid([['heart', 'heart@solid'], ['shopping-cart', 'check'], ['shopping-bag', 'shopping-bag@solid']], 'line', 'Tap or click to try it, tap again to switch back: the heart fills when an item is saved, the cart turns into a check when it is added, and the bag fills once it holds something.')}

${h2('Which style of shopping cart icon fits my store?')}
${p(`For the store interface, ${L.style('line')} is the calm default and ${L.style('solid')} works well for the active state or small badges. For banners, emails and social posts, a richer style can carry your brand: ${L.style('clay')} for soft and friendly, ${L.style('gloss')} for bright and playful, ${L.style('sticker')} for a handmade shop. Every icon comes in all ${N_STYLES} styles, so the cart in your header and the one in your holiday sale banner match.`)}
${styleRow('shopping-bag', `The ${L.icon('shopping-bag')} icon across styles.`, { styles: ['line', 'solid', 'duo', 'gloss', 'clay', 'glass', 'sticker', 'retro'] })}

${h2('Can I use these icons in Shopify, WooCommerce or Etsy?')}
${p(`Yes. Each icon page lets you copy the image, download a PNG at the size and colour you need, download the SVG, or copy the SVG code. That covers the common shop setups:`)}
${ul([
  `<strong>Shopify:</strong> upload a PNG or SVG to your theme’s image fields or files, or paste SVG code into a custom section if your theme allows custom code.`,
  `<strong>WooCommerce (WordPress):</strong> add icons through image blocks or your theme’s icon settings; the ${L.guide('wordpress', 'WordPress guide')} shows the steps.`,
  `<strong>Wix and Squarespace:</strong> upload as images; see the ${L.guide('wix-squarespace', 'Wix and Squarespace guide')}.`,
  `<strong>Etsy listings and banners:</strong> use PNGs in your shop banner, listing photos and graphics you make in Canva (the ${L.guide('canva', 'Canva guide')} covers uploads).`,
])}

${h2('What does the licence allow when I sell things?')}
${p('An honest note, because this is where shop owners get caught out. Using icons to decorate your store (the cart, badges, banners, product photos, a size guide) is ordinary commercial use. The MIT licence allows it, with no credit line and no fee, and so do other open licences such as ISC, Apache 2.0 and CC0.')}
${p(`Selling the icons themselves is different. A "500 ecommerce icons" bundle on Etsy, or a sticker sheet that is just someone else’s icons, is redistribution. Many free marketplace licences forbid it outright. MIT technically allows it if you include the licence text, but buyers can get the same icons free, and marketplaces may still remove listings that look like resold freebies. Sell your own design, not the raw files. Our post on ${L.post('sell-products-with-free-icons', 'selling products made with free icons')} goes through each licence, and ${L.post('free-icons-commercial-use', 'free icons for commercial use')} explains the licence names in plain English.`)}
${callout('warn', 'This is a plain-English summary, not legal advice. Licences change; read the current terms of any icon source before a big print run, and ask a lawyer if a lot is at stake.')}

${h2('Where can I get free ecommerce icons?')}
${p(`All the shopping icons above are free from with icons under the MIT licence, in every style, with no account and no attribution. Developers can also install them as React, Vue, Svelte, Angular or web components. Other good free sets: Lucide (ISC), Heroicons (MIT), Tabler Icons (MIT), Phosphor (MIT) and Google’s Material Symbols (Apache 2.0) all have a cart, a bag and the basics. Whichever you choose, take the whole store set from one library, so your cart, heart and truck look like they belong together.`)}
${cta('Get free ecommerce icons', `Browse ${N_ICONS} free icons, including the full commerce set: cart, bag, basket, tag, receipt, truck and more. SVG and PNG in ${N_STYLES} styles, MIT licensed, no sign-up, no credit needed.`, ['shopping-cart', 'shopping-bag', 'heart', 'tag', 'truck', 'credit-card'])}
${p(`Or go straight to the ${L.page('categories/commerce.html', 'commerce icons')}.`)}
`,
}
