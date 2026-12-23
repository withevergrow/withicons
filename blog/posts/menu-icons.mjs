import { p, h2, ul, icon, iconGrid, styleRow, sizeRamp, swapGrid, art, table, yes, no, meh, callout, steps, doDont, code, cta, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'line', 28)} <strong>${label}</strong>`

export default {
  slug: 'menu-icons',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-menu-icons',
  stickers: [['menu', 'solid'], ['more-vertical', 'duo'], ['close', 'line']],
  title: 'Hamburger menu icon, kebab and meatballs: which menu icon to use',
  cardTitle: 'Menu icons explained',
  h1: 'The <em>hamburger menu icon</em>, three dots and friends, explained',
  dek: 'Three lines, three dots standing up, three dots lying down, a grid, an X. They all open or close something, but not the same thing. Here is what each menu icon means, where it belongs and how to make it work for everyone.',
  description: 'What the hamburger menu icon, kebab (vertical dots), meatballs (horizontal dots), grid and close X mean, where each belongs, sizes and accessible labels.',
  keywords: ['hamburger menu icon', 'menu icon', 'three dots icon', 'kebab menu vs meatballs menu', 'three lines icon meaning', 'three vertical dots icon', 'overflow menu icon', 'close icon x', 'hamburger menu accessibility', 'free menu icon svg'],
  about: ['Hamburger button', 'Navigation menu', 'User interface design', 'Web accessibility'],
  related: ['icon-meanings', 'arrow-icons', 'icon-button-size-and-labels'],
  tldr: [
    '<strong>Three lines (hamburger) opens the main navigation</strong> of a site or app: the list of places you can go.',
    '<strong>Three dots open actions for one thing.</strong> Vertical dots (kebab) and horizontal dots (meatballs) mean the same, “more options”; pick one per product and stick to it.',
    '<strong>The X closes</strong> what the hamburger opened, in the same spot, so the button feels like one switch.',
    '<strong>Label it.</strong> A visible word “Menu” helps many people; at minimum give the button an accessible name and <code>aria-expanded</code>.',
    `<strong>Free to use:</strong> every menu icon here is in with icons, MIT licensed, no attribution, in ${N_STYLES} styles as SVG, PNG or code.`,
  ],
  faq: [
    { q: 'What does the three lines icon mean?', a: 'Three stacked horizontal lines are the “hamburger” icon. It opens the main navigation menu, usually as a drawer that slides in from the side or drops down from the top. It is most common on phones and narrow screens, where there is no room for a full row of links.' },
    { q: 'What is the difference between a kebab menu and a meatballs menu?', a: 'Only direction. A kebab menu is three vertical dots, a meatballs menu is three horizontal dots. Both open an overflow menu of extra actions, such as edit, share or delete, for the page or item they sit on. Use one of them consistently in your product.' },
    { q: 'What does the three dots icon mean?', a: 'Three dots mean “more options”. Tapping them shows actions that did not fit on screen, usually for the item next to the dots: a message, a file, a row in a table or the current page.' },
    { q: 'Should I write “Menu” next to the hamburger icon?', a: 'If you have the room, yes. A visible word makes the button clear to people who do not know the icon, and it gives the button an accessible name for free. If you use the icon alone, add an aria-label such as “Menu” or “Open menu”.' },
    { q: 'How big should a hamburger menu icon be?', a: 'Draw the icon at 24 px, the usual size for interface icons, and make the tappable button around it at least 44 to 48 px square on touch screens. WCAG 2.2 sets 24 by 24 CSS pixels as the minimum target at level AA.' },
    { q: 'Where can I get a free hamburger menu icon?', a: `with icons has menu, more-vertical, more-horizontal, close and layout-grid icons in ${N_STYLES} styles, free under the MIT licence with no attribution. Each icon page offers SVG and PNG downloads, copy image and code for React, Vue and other frameworks.` },
  ],
  sources: [
    { title: 'W3C WAI-ARIA Authoring Practices: Disclosure (show/hide) pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/' },
    { title: 'W3C WAI-ARIA Authoring Practices: Menu button pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/' },
    { title: 'MDN: aria-expanded', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded' },
    { title: 'W3C: Understanding WCAG 2.2 SC 2.5.8 Target Size (Minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
    { title: 'Nielsen Norman Group: Hamburger Menus and Hidden Navigation Hurt UX Metrics (2016), checked Dec 2026', url: 'https://www.nngroup.com/articles/hamburger-menus/' },
    { title: 'Wikipedia: Hamburger button (history, Xerox Star)', url: 'https://en.wikipedia.org/wiki/Hamburger_button' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">The hamburger menu icon (three horizontal lines) opens a site’s or app’s main navigation, while three dots, vertical “kebab” or horizontal “meatballs”, open a short list of extra actions for one item. A grid of squares switches to a grid view or an app launcher, and an X closes whatever the menu opened. You can use all of them free from with icons: MIT licensed, no attribution, no sign-up.</span>`)}
${p(`These icons are small, but they carry a lot. Get them mixed up and people tap three dots looking for your pricing page, or open a drawer looking for “delete”. This guide covers what each one means, where it belongs, whether to add the word “Menu”, and the few lines of markup that make a menu button work with a keyboard and a screen reader. All the icons shown come from the ${L.page('categories/navigation.html', 'navigation category')} of with icons.`)}

${h2('What are the main menu icons called?')}
${iconGrid(['menu', 'more-vertical', 'more-horizontal', 'layout-grid', 'close', 'panel-left-open'], 'line', 'Hamburger, kebab, meatballs, grid, close and sidebar toggle. Each tile opens its icon page.')}
${table(['Icon', 'Nicknames', 'What it opens', 'Where it lives'], [
  [cell('menu', 'Three lines'), 'Hamburger, nav toggle, bars', 'The main navigation: pages, sections, account', 'Top left or top right of the header'],
  [cell('more-vertical', 'Vertical dots'), 'Kebab, overflow, options', 'Actions for one item or page', 'Right end of a row, card or toolbar'],
  [cell('more-horizontal', 'Horizontal dots'), 'Meatballs, ellipsis, three dots', 'The same as kebab: “more options”', 'Inline, after other actions'],
  [cell('layout-grid', 'Grid of tiles'), 'Bento, grid view, apps', 'A grid layout, or a list of apps or tools', 'View switchers, app headers'],
  [cell('close', 'X'), 'Close, dismiss, cancel', 'Nothing: it closes the open menu or dialog', 'Exactly where the opener was, or top right of a panel'],
  [cell('panel-left-open', 'Sidebar toggle'), 'Expand sidebar, show panel', 'A sidebar that is part of the layout', 'Dashboards and desktop apps'],
], 'The six menu icons people mix up most, and the job of each.')}
${p('The food names are informal, and nobody will grade you on them. What matters is the split underneath: one icon is about <em>where you can go</em> (navigation), the dots are about <em>what you can do</em> (actions). Keep those two jobs on different icons and most confusion disappears.')}
${art('m-menu-icons-what-each-opens', 'What people expect behind each icon: places behind the hamburger, actions for one item behind the dots, and a set of tiles behind the grid (here apps, in a shop or file manager the grid view).', { brief: 'Hamburger, vertical dots and grid side by side, each with the menu it opens: navigation drawer, actions for one item, app switcher.' })}

${h2('What does the three lines icon mean?')}
${p(`Three stacked lines mean “there is a menu of places hidden here”. The ${L.icon('menu', 'menu icon')} is usually credited to Norm Cox, who drew it for the Xerox Star workstation around 1981, and it became everywhere when phones made screens too narrow for a row of links. Today almost everyone online has met it.`)}
${p('Hiding navigation has a cost, though. Nielsen Norman Group’s 2016 study found that people used hidden navigation less often than navigation they could see, on desktop and on phones, and that tasks took longer. So the hamburger is a tool for small screens, not a default for every screen.')}
${ul([
  '<strong>On phones:</strong> a hamburger is fine, and often the best use of space. Keep the two or three most important destinations visible too (a bottom tab bar, or a search icon), so nobody has to open the drawer for everything.',
  '<strong>On desktop:</strong> show your main links in the header. If you still need a drawer for secondary pages, the hamburger can sit beside visible links.',
  '<strong>Left or right?</strong> Both are common. Put it where your layout and your users’ thumbs expect it, and keep it in the same spot on every page.',
])}

${h2('Kebab menu vs meatballs menu: what is the difference?')}
${p(`Only the direction of the dots. The ${L.icon('more-vertical', 'kebab (more-vertical)')} stands up, the ${L.icon('more-horizontal', 'meatballs (more-horizontal)')} lies down, and both mean “more options for this thing”. Tap them and you get a short list such as Edit, Duplicate, Share, Delete.`)}
${p('Habits differ by platform: Android apps have long used vertical dots in the top bar, while many iPhone apps and web apps use horizontal dots, often in a circle. Either is understood. The rule that matters is consistency: pick one direction for your whole product, so people learn it once.')}
${doDont(
  '<p>Use three dots for actions on the item they sit next to: a message, a file, a table row, the current page. Put the most common action (Edit, Share) as a visible button and the rest behind the dots.</p>',
  '<p>Use three dots for your main navigation, mix vertical and horizontal dots in one app, or hide the only way to do the main task (like “Delete account” or “Download”) behind them.</p>',
)}
${p(`One look-alike to avoid: the ${L.icon('drag-handle', 'drag handle')} (a block of six dots) means “grab me and drag to reorder”, not “more options”. If your list has both, people need to tell them apart at a glance.`)}
${iconGrid(['more-vertical', 'more-horizontal', 'drag-handle', 'grip-horizontal', 'message-circle-more'], 'line', 'Dots that mean different things: two overflow menus, two drag grips, and a “typing” chat bubble.')}

${h2('When should I use a grid icon instead?')}
${p(`A grid of squares, like our ${L.icon('layout-grid')} icon, usually means one of two things. In a file manager, shop or photo gallery it switches the view from a list to tiles (pair it with a ${L.icon('list')} icon for the other view). In big product suites a grid of dots opens a launcher for the company’s other apps. That second use is a brand habit rather than a universal meaning, so do not use a grid where people expect your main navigation.`)}
${callout('note', `<p>with icons draws its grid as four rounded tiles (${L.icon('layout-grid')}) and also has frame grids (${L.icon('grid-2x2')}, ${L.icon('grid-3x3')}) for layouts. There is no nine-dot “app launcher” glyph in the set today, and there are no brand logos either, so you will not find a copy of any company’s launcher icon here.</p>`, 'What we have, honestly')}

${h2('Should the menu icon turn into an X?')}
${p(`Yes, that is the clearest pattern. When the drawer is open, the same button shows the ${L.icon('close', 'close (X)')} icon in the same place, so it reads as one switch: lines to open, X to close. Many sites animate the three lines into an X. That is a nice touch, but the swap alone does the job, and it should stay still for people who turn on reduced motion.`)}
${swapGrid([['menu', 'close']], 'line', 'Tap or click to open, then again to close: the lines morph into an X in the same spot. With reduced motion on, it simply swaps.')}
${p('A drawer that covers the page also needs its own way out: the X, a tap on the dimmed background, and the Escape key on a keyboard. And whenever the menu closes, move the keyboard focus back to the button that opened it, so nobody gets lost on the page.')}

${h2('Should I add the word “Menu” to the hamburger icon?')}
${p('If there is room, yes. The icon plus the word is understood by people who have never met three lines, by older users, and by anyone in a hurry. It also gives the button an accessible name without any extra work. Many mobile sites put a small “Menu” under or beside the lines, and it costs only a few pixels.')}
${art('m-menu-icons-label-and-target', 'The same menu button done two ways. The soft circle is a 44 px fingertip and the dashed line marks the area that reacts to a tap.', { brief: 'A labelled Menu button with its 48 px touch area next to a tiny bare 16 px icon, with a tick and a cross.' })}
${p(`If you keep the icon on its own (common in tight app bars), it still needs a name that screen readers can announce, usually through <code>aria-label</code>. Our ${L.post('icon-button-size-and-labels', 'guide to icon button sizes and labels')} goes deeper on this, and ${L.post('accessible-icons', 'accessible icons')} covers the rest of the basics.`)}

${h2('How do I make a hamburger menu accessible?')}
${steps([
  ['Use a real button', 'The icon goes inside a <code>&lt;button&gt;</code>, not a plain <code>&lt;div&gt;</code> or a link to “#”. Buttons work with Enter and Space and show up correctly for screen readers.'],
  ['Give it a name', 'Either visible text (“Menu”) or <code>aria-label="Menu"</code>. Hide the SVG itself from screen readers with <code>aria-hidden="true"</code>, so it is not read twice.'],
  ['Say whether it is open', 'Add <code>aria-expanded="false"</code>, switch it to <code>true</code> when the menu opens, and point <code>aria-controls</code> at the menu’s id. This is the W3C “disclosure” pattern.'],
  ['Keep the name steady', 'Leave the label as “Menu” and let <code>aria-expanded</code> say open or closed, or change it to “Close menu” when it shows the X. Do one, not a mix.'],
  ['Make it big enough to hit', 'Draw the icon at 24 px but make the button 44 to 48 px square on touch screens. WCAG 2.2 sets 24 by 24 CSS pixels as the minimum target (level AA).'],
])}
${p(`Here is the whole idea in a few lines of HTML. The ${L.guide('html', 'HTML guide')} shows how to paste any with icons SVG like this.`)}
${code(`<button class="menu-btn" aria-expanded="false" aria-controls="site-nav">
  <svg aria-hidden="true" focusable="false"><!-- the menu icon --></svg>
  <span>Menu</span>
</button>
<nav id="site-nav" hidden>…your links…</nav>`)}
${p('For a three-dots button that opens a list of actions, the same rules apply (real button, a name such as “More options for Invoice 42”, <code>aria-expanded</code>). If the list behaves like an application menu with arrow-key navigation, follow the W3C “menu button” pattern instead.')}

${h2('How big should menu icons be?')}
${p(`Menu icons live at the everyday interface sizes. 24 px is the standard; 20 px works in dense toolbars; 16 px only for tiny inline dots in a table row. The button around the icon, not the icon itself, is what has to be large enough to tap. Our ${L.post('icon-sizes-guide', 'icon sizes guide')} has the full table.`)}
${sizeRamp(['menu', 'more-vertical', 'more-horizontal', 'close'], [16, 20, 24, 32], 'line', 'Hamburger, kebab, meatballs and close at 16, 20, 24 and 32 px.')}
${p('Thin lines can look faint at 16 px on a busy background. If that happens, switch to a filled weight rather than making the icon bigger: our Solid style keeps the same shapes with more ink.')}

${h2('Which style should a menu icon be?')}
${p(`Match the rest of your interface. In an app, use the same style as your other toolbar icons, usually the ${L.style('line')} or ${L.style('solid')}. On a playful landing page or a slide, a creative style can work, as long as the three lines stay three clear lines. Every with icons icon is drawn once and rendered in all ${N_STYLES} styles, so the hamburger always matches the rest of your set.`)}
${styleRow('menu', `The ${L.icon('menu', 'menu')} icon in six styles. Use the same style as the other icons in your header.`, { styles: ['line', 'solid', 'duo', 'glass', 'sticker', 'pixel'] })}

${h2('Which menu icon should I use? A quick checklist')}
${table(['Situation', 'Use', 'Avoid'], [
  ['Main site navigation on a phone', yes(`${L.icon('menu', 'Hamburger')} plus the word “Menu”`), no('Three dots')],
  ['Main navigation on desktop', yes('Visible links in the header'), meh('A hamburger hiding every link')],
  ['Edit, share, delete one row or card', yes(`${L.icon('more-vertical', 'Kebab')} or ${L.icon('more-horizontal', 'meatballs')}, one per product`), no('A hamburger')],
  ['Switch list view to tiles', yes(`${L.icon('layout-grid', 'Grid')} next to a list icon`), no('Three dots')],
  ['Close a drawer, dialog or banner', yes(`${L.icon('close', 'X')} in the same place as the opener`), meh('A back arrow inside a drawer')],
  ['Collapse a permanent sidebar', yes(`${L.icon('panel-left-close', 'Sidebar toggle')}`), meh('A hamburger, if a drawer elsewhere already uses it')],
  ['Reorder items by dragging', yes(`${L.icon('drag-handle', 'Drag handle')}`), no('Kebab dots')],
], 'Which menu icon fits which job. Consistency inside your product beats any single rule.')}
${p(`Not sure an icon reads well? Show it to someone who has never used your product and ask what they expect to happen when they tap it. Our ${L.post('choosing-the-right-icon', 'guide to choosing the right icon')} walks through that test.`)}

${cta('Get the menu icons free', `Hamburger, kebab, meatballs, close and grid are part of all ${N_ICONS} icons in ${N_STYLES} styles (${N_SVGS} SVGs). Copy, download SVG or PNG, or use the code. MIT, no attribution.`, ['menu', 'more-vertical', 'more-horizontal', 'close', 'layout-grid', 'search'])}
`,
}
