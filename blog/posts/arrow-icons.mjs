import { p, h2, ul, icon, iconGrid, styleRow, motionGrid, art, table, yes, no, meh, callout, doDont, code, cta, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'line', 28)} <strong>${label}</strong>`
const ic = name => `${icon(name, 'line', 24)} ${L.icon(name)}`

export default {
  slug: 'arrow-icons',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-arrow-icons',
  stickers: [['arrow-right', 'solid'], ['chevron-down', 'duo'], ['refresh', 'line']],
  title: 'Arrow icons: chevron vs arrow vs caret, and which one to use',
  cardTitle: 'Arrow icons explained',
  h1: 'Arrow icons: <em>chevron, arrow or caret</em>, and when to use each',
  dek: 'An arrow says “go there”. A chevron says “open this” or “next”. A caret says “there is a list here”. Pick the right one for back buttons, dropdowns, links, sorting, downloads and undo, and keep them pointing the right way in every language.',
  description: 'Arrow icons explained: arrow vs chevron vs caret, which to use for back, next, dropdowns, accordions, sorting, external links, download and undo, plus RTL mirroring.',
  keywords: ['arrow icons', 'chevron vs arrow', 'caret icon', 'back arrow icon', 'arrow icon meaning', 'free arrow icons', 'dropdown arrow icon', 'external link icon', 'rtl icon mirroring', 'sort icon'],
  about: ['Arrow (symbol)', 'Chevron (insignia)', 'User interface design', 'Bidirectional text'],
  related: ['icon-meanings', 'menu-icons', 'consistent-icons'],
  tldr: [
    '<strong>An arrow (shaft plus head) means movement:</strong> go back, go forward, send, move, download.',
    '<strong>A chevron (just the head) means “more this way”:</strong> next and previous, open a dropdown or accordion, a row that leads somewhere.',
    '<strong>A caret is a small filled triangle</strong> used next to text for dropdowns and sort order. A chevron does the same job and matches line icon sets better.',
    '<strong>In right-to-left languages, flip direction arrows</strong> (back, next, reply, undo) but not media controls, clocks or logos.',
    `<strong>Use one weight for all your arrows.</strong> with icons has the full arrows set in ${N_STYLES} matching styles, free under MIT with no attribution.`,
  ],
  faq: [
    { q: 'What is the difference between a chevron and an arrow icon?', a: 'An arrow has a shaft and a head and means movement or direction: go back, go there, send. A chevron is only the head, like a “>” sign, and means “more in this direction”: next, expand, open. Interfaces usually use chevrons for dropdowns, accordions and list rows, and arrows for back buttons and actions like download.' },
    { q: 'What is a caret icon?', a: 'A caret is a small triangle, usually filled, placed next to a word to show a dropdown or a sort direction. Many modern icon sets use a thin chevron instead, because it matches the stroke of the other icons. The name caret also refers to the text cursor and to the “^” symbol, which adds to the confusion.' },
    { q: 'Should a back button use an arrow or a chevron?', a: 'Both are fine and both are understood. iPhone apps traditionally use a left chevron with the word Back or the previous screen name, while Android and many websites use a left arrow. Pick one and use it everywhere in your product.' },
    { q: 'Which arrow icon should a dropdown use?', a: 'A downward chevron (or caret) that sits after the label. Rotate it to point up when the dropdown or accordion is open, so the icon shows the current state.' },
    { q: 'Do arrow icons need to be flipped for Arabic or Hebrew?', a: 'Icons that show direction in reading order, such as back, next, reply, undo and redo, should be mirrored in right-to-left layouts. Media playback controls, clocks and icons of real objects are usually left as they are. Check your platform’s guidance, such as Material Design or Apple’s Human Interface Guidelines.' },
    { q: 'Where can I get free arrow icons?', a: `The arrows and navigation categories of with icons have arrows, chevrons, double chevrons, circled arrows, corner arrows, swap and refresh icons, each in ${N_STYLES} styles, free under the MIT licence with no attribution. Download SVG or PNG, copy the image, or use the React, Vue and other packages.` },
  ],
  sources: [
    { title: 'Material Design: Bidirectionality (mirroring icons in RTL)', url: 'https://m2.material.io/design/usability/bidirectionality.html' },
    { title: 'Apple Human Interface Guidelines: Right to left', url: 'https://developer.apple.com/design/human-interface-guidelines/right-to-left' },
    { title: 'MDN: the :dir() CSS pseudo-class', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:dir' },
    { title: 'W3C WAI-ARIA Authoring Practices: Accordion pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/accordion/' },
    { title: 'Lucide licence (ISC)', url: 'https://lucide.dev/license' },
    { title: 'Tabler Icons licence (MIT)', url: 'https://github.com/tabler/tabler-icons/blob/main/LICENSE' },
    { title: 'Heroicons licence (MIT)', url: 'https://github.com/tailwindlabs/heroicons/blob/master/LICENSE' },
    { title: 'Material Symbols on Google Fonts (Apache 2.0)', url: 'https://fonts.google.com/icons' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">Arrow icons come in three families: arrows (a shaft and a head) mean “move or go”, chevrons (only the head) mean “next” or “open”, and carets (small filled triangles) mark dropdowns and sort order next to text. Use a left arrow or chevron for back, a down chevron for dropdowns and accordions, an arrow leaving a box for external links, and mirror direction arrows in right-to-left languages. with icons has the whole set free: MIT licensed, no attribution, every arrow in ${N_STYLES} styles.</span>`)}
${p(`Arrows are the icons nobody thinks about until they point the wrong way. A dropdown with a right arrow, a back button that is a chevron on one screen and an arrow on the next, a “download” that looks like “scroll down”: these small mix-ups make an interface feel slightly off. Below are the conventions that most apps and sites share, with the real icons from the ${L.page('categories/arrows.html', 'arrows category')} and the ${L.page('categories/navigation.html', 'navigation category')} of with icons.`)}
${art('m-arrow-icons-right-arrow-for-the-job', 'One screen, two sets of arrows. On the right, each arrow promises something else: undo instead of back, skip instead of next, “go there” instead of a list, scroll instead of a new site.', { brief: 'The same booking screen with the right and the wrong arrow for back, next, dropdown and external link, with a tick and a cross.' })}

${h2('What is the difference between an arrow, a chevron and a caret?')}
${iconGrid(['arrow-right', 'chevron-right', 'play', 'arrow-big-right', 'circle-arrow-right', 'chevrons-right'], 'line', 'Arrow, chevron, a filled triangle, a big block arrow, a circled arrow and a double chevron.')}
${table(['Shape', 'What it is', 'What it usually means', 'Typical places'], [
  [cell('arrow-right', 'Arrow'), 'A shaft with a head', 'Go, move, send, the next step', 'Back buttons, “Continue”, links in cards, download'],
  [cell('chevron-right', 'Chevron'), 'Just the head, like “>”', '“More this way”: open, expand, next', 'List rows, carousels, breadcrumbs, dropdowns'],
  [cell('play', 'Caret / triangle'), 'A small filled triangle', 'A list is hidden here, or sort direction', 'Next to a label in menus and table headers'],
  [cell('arrow-big-right', 'Block arrow'), 'A wide, filled arrow', 'A strong signal: “this way”', 'Slides, diagrams, signage, big buttons'],
  [cell('chevrons-right', 'Double chevron'), 'Two heads stacked', 'Go further: last page, skip, collapse a panel', 'Pagination, sidebars'],
], 'The arrow family and the job each shape usually does.')}
${p('There is no law here, but there is a strong habit. Chevrons feel lighter, so they work as quiet hints in rows and menus. Arrows feel like actions, so they suit buttons. Carets are a print-era leftover: small solid triangles are still common in desktop software, and many line icon sets, with icons included, use a thin chevron for the same job so it matches the other icons.')}
${callout('note', `<p>with icons does not ship a separate tiny “caret” glyph. Use ${L.icon('chevron-down')} (its aliases include caret-down) for dropdowns, or the plain ${L.icon('triangle')} or ${L.icon('play')} shape if you really want a solid triangle.</p>`, 'What we have, honestly')}

${h2('Which arrow should a back button use?')}
${p(`Either a left arrow (${L.icon('arrow-left')}) or a left chevron (${L.icon('chevron-left')}). iPhone apps have long used a chevron with the word “Back” or the name of the previous screen beside it. Android apps and most websites use a left arrow in the top bar. People understand both. What confuses them is a product that uses both, so pick one and keep it.`)}
${doDont(
  '<p>Use the same back icon on every screen, keep it in the top-left (top-right in right-to-left layouts), and add a word such as “Back” or the previous page’s name when there is room.</p>',
  '<p>Mix a chevron on one screen and an arrow on the next, use a curved undo arrow as “back”, or make “back” a tiny 16 px icon with no button area around it.</p>',
)}

${h2('Which arrow icons work for next, previous and pagination?')}
${p(`For stepping through things (a carousel, a photo gallery, pages of results), chevrons are the usual choice: ${L.icon('chevron-left')} and ${L.icon('chevron-right')} for one step, ${L.icon('chevron-first')} and ${L.icon('chevron-last')} for the first and last page. Arrows work better for a single “Next step” or “Continue” button in a form or onboarding flow, where the icon sits after the word.`)}
${iconGrid(['chevron-first', 'chevron-left', 'chevron-right', 'chevron-last', 'chevrons-left', 'chevrons-right', 'arrow-left', 'arrow-right'], 'line', 'Pagination and step icons: first, previous, next, last, jump back, jump ahead, back and continue.')}

${h2('Which icon should a dropdown or accordion use?')}
${p(`A down chevron after the label: ${L.icon('chevron-down')}. When the menu or the accordion section is open, rotate it to point up (${L.icon('chevron-up')}), so the icon shows the current state. A right chevron that turns down when opened is the other common pattern, used in file trees and settings lists. Both are fine; pick one.`)}
${p(`For a select box that opens a list where you can move up or down, the stacked ${L.icon('chevrons-up-down')} is a common signal. A plus that turns into a minus also works for accordions, but avoid using plus for anything that is not “add” elsewhere on the same page.`)}
${p('Remember the icon is only a hint. The clickable part should be the whole header row, and the button needs <code>aria-expanded</code> so screen reader users hear whether the section is open, as the W3C accordion pattern describes.')}

${h2('What icon means “opens in a new tab” or external link?')}
${p(`An arrow pointing up and to the right, leaving a box: ${L.icon('external-link')}. It tells people the link leaves your site or opens a new window. A plain ${L.icon('arrow-up-right')} (no box) is a lighter version that many modern sites use for “read more” links in cards. If a link really opens a new tab, say so in text for screen readers too, for example “(opens in a new tab)”.`)}

${h2('Which arrows mean download, upload, undo, redo and refresh?')}
${table(['Action', 'Icon', 'Notes'], [
  ['Download', ic('download'), 'An arrow into a tray. A plain down arrow can look like “scroll down”, so the tray or line helps.'],
  ['Download (minimal)', ic('arrow-down-to-line'), 'Down onto a line: also “jump to bottom”. Add a label if it could be confused.'],
  ['Upload', ic('upload'), 'An arrow up out of a tray: send a file from your device.'],
  ['Undo', ic('undo'), 'A curved arrow back to the left. Pair with redo, never use it as “back”.'],
  ['Redo', ic('redo'), 'The mirror image of undo.'],
  ['Refresh / reload', ic('refresh'), 'Circular arrows: reload data, sync, try again.'],
  ['Rotate', ic('rotate-cw'), 'One circular arrow: rotate an image clockwise (there is a counter-clockwise twin).'],
  ['Reply', ic('reply'), 'A curved arrow back over a baseline, for messages. Forward is its mirror.'],
  ['Sort', ic('arrow-up-down'), 'Up and down together: change the order. Show one direction once a column is sorted.'],
  ['Swap', ic('arrow-right-left'), 'Two opposite arrows: exchange two values, like currencies or languages.'],
  ['Move / drag', ic('move'), 'Four-way arrows: reposition an element on a canvas.'],
  ['Enter / return', ic('corner-down-left'), 'The Return key: submit a line or start a new one.'],
], 'Action arrows and what each one usually means. Click any name to get the icon.')}
${p('Undo and back are the pair people confuse most. Undo reverses an action you just did (deleting a word, moving a shape). Back takes you to the previous screen. They need different icons, and undo should always have redo nearby.')}
${motionGrid(['download', 'upload', 'undo', 'redo', 'refresh', 'external-link'], 'line', 'Hover, focus or tap: each arrow moves the way it points, which helps tell them apart. Download drops, upload lifts, undo steps back and refresh turns once.', { trigger: 'hover' })}

${h2('Should arrow icons be flipped in right-to-left languages?')}
${p('In Arabic, Hebrew, Persian and Urdu, people read from right to left, and interfaces flip with them: “back” points right and “next” points left. Arrows that show direction in reading order should be mirrored too. Material Design and Apple’s Human Interface Guidelines both give the same broad advice:')}
${ul([
  '<strong>Mirror:</strong> back and forward arrows, next and previous chevrons, chevrons at the end of list rows, reply and forward, undo and redo, “send” arrows, and progress that moves along a line.',
  '<strong>Do not mirror:</strong> media playback controls (play, fast-forward and rewind follow the direction of tape, not of text), clocks and anything that turns clockwise because time does, icons of real objects, and anything with letters or numbers inside.',
  '<strong>Up and down arrows</strong> (download, upload, sort) stay as they are, because vertical direction does not change.',
])}
${art('m-arrow-icons-rtl-mirroring', 'The whole layout swaps sides, but only the direction arrows flip. Play, the clock and download move across and keep their shape.', { brief: 'The same chat screen left to right and right to left, with a middle column saying which icons flip and which stay.' })}
${p('On the web, one line of CSS mirrors the icons you choose when the page is set to right to left. Add a class to the ones that should flip:')}
${code(`[dir="rtl"] .flip-rtl { transform: scaleX(-1); }`, 'css')}
${p(`Newer browsers also support the <code>:dir(rtl)</code> selector for the same thing. Because every with icons arrow is drawn on the same 24 by 24 grid and centred, a flipped arrow lines up exactly where the original was.`)}

${h2('How do I keep arrow icons consistent?')}
${p(`Arrows are often used next to each other (a pagination bar, a toolbar), so mismatched weights stand out right away. Three rules cover most of it:`)}
${ul([
  `<strong>One stroke weight.</strong> Do not put a thin chevron next to a chunky arrow. Take all of them from one set and one style, such as our ${L.style('line')} or ${L.style('solid')}.`,
  '<strong>One head shape.</strong> Rounded or sharp, open or filled: the arrowheads should look like siblings.',
  '<strong>One size per context.</strong> 16 to 20 px next to text, 24 px in toolbars, bigger only for slides and illustrations.',
])}
${p(`Our ${L.post('consistent-icons', 'guide to consistent icons')} explains why this matters for the whole set, not just arrows, and the ${L.post('icon-glossary', 'icon glossary')} defines terms like stroke, glyph and keyline if you are new to them.`)}
${styleRow('arrow-right', `The ${L.icon('arrow-right')} icon in eight styles. All arrows in a style share the same weight and head shape.`, { styles: ['line', 'solid', 'duo', 'gloss', 'sketch', 'clay', 'retro', 'pixel'] })}

${h2('Arrow icons for slides, diagrams and marketing')}
${p(`Outside of apps, arrows do a different job: they lead the eye. In a process slide or an infographic, the bold ${L.icon('arrow-big-right')} or a circled ${L.icon('circle-arrow-right')} reads better from the back of a room than a thin chevron. Our ${L.guide('powerpoint', 'PowerPoint guide')} shows how to insert and recolour them, and the bigger creative styles work well at 48 px and up.`)}
${iconGrid(['arrow-big-up', 'arrow-big-right', 'arrow-big-down', 'arrow-big-left', 'circle-arrow-up', 'circle-arrow-right', 'corner-up-right', 'split'], 'duo', 'Bold, circled, corner and split arrows for slides, flowcharts and diagrams.')}

${h2('Where can I get free arrow icons?')}
${p(`Most free icon sets include arrows, so you rarely need a separate arrow pack. Lucide (ISC), Tabler (MIT), Heroicons (MIT) and Material Symbols (Apache 2.0) all have good ones. The thing to avoid is mixing arrows from one set with the rest of your icons from another, because the weights will not match.`)}
${p(`with icons gives you the arrows and the rest of its ${N_ICONS} icons from one drawing system, in ${N_STYLES} styles (${N_SVGS} SVGs). Every icon page has Copy image, PNG and SVG download, and code for React, Vue, Svelte, Angular and plain HTML. No sign-up, no credit line.`)}
${cta('Get the arrow icons free', `Arrows, chevrons, carets, swap, sort, refresh and more, in ${N_STYLES} matching styles. MIT licensed, no attribution, SVG and PNG.`, ['arrow-right', 'chevron-down', 'refresh', 'external-link', 'download', 'undo'])}
`,
}
