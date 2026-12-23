import { p, h2, ul, art, icon, iconGrid, styleRow, table, yes, no, meh, callout, steps, doDont, verdict, cta, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'line', 28)} <strong>${label}</strong>`

export default {
  slug: 'business-icons',
  category: 'guides',
  date: '2026-12-23',
  hero: 'h-business-icons',
  stickers: [['trending-up', 'soft3d'], ['handshake', 'clay'], ['target', 'luxe']],
  title: 'Business icons: the free set for decks, reports and websites',
  cardTitle: 'Free business icons',
  h1: 'Free <em>business icons</em> for decks, reports, proposals and websites',
  dek: 'Growth, goals, teams, money, ideas and process: here are the business icons people actually reach for, what each one says, which style suits a report or a pitch deck, and how to keep a whole deck consistent.',
  description: 'Free business icons for presentations, reports and websites: which icon fits each message, which style suits each context, and how to build stat cards.',
  keywords: ['business icons', 'free business icons', 'icons for business presentations', 'corporate icons', 'infographic icons', 'business icons png', 'business icons svg', 'pitch deck icons'],
  about: ['Icon', 'Business presentation', 'Infographic', 'Corporate design'],
  related: ['icons-in-presentations', 'consistent-icons', 'icons-in-excel-and-google-sheets'],
  tldr: [
    `<strong>The core business set is small:</strong> growth chart, target, handshake, briefcase, team, money, lightbulb, rocket, process, calendar and trophy cover most slides and reports. with icons has all of them free (MIT, no credit) as SVG and PNG in ${N_STYLES} styles.`,
    '<strong>Match the style to the job:</strong> Line for reports and documents, Solid for small sizes and dashboards, Duo for websites, and a 3D style such as Soft 3D, Clay or Luxe for a pitch deck cover or hero slide.',
    '<strong>One style, one size, one colour per deck.</strong> Mixed clip art is what makes a corporate deck look cheap.',
    '<strong>The stat card is the workhorse:</strong> icon, big number, three-word label. Use it in rows of three or four.',
    '<strong>File type:</strong> SVG for PowerPoint, Keynote and Canva; PNG for Google Slides, which does not accept SVG.',
  ],
  faq: [
    { q: 'Where can I get free business icons for commercial use?', a: `with icons has ${N_ICONS} free icons, including a full business set, under the MIT licence: you can use them in client decks, reports, websites and products without a credit line. Other good free sources are the icons built into Microsoft Office (Insert, then Icons; the full library comes with Microsoft 365), Google’s Material Symbols (Apache 2.0), and marketplaces such as Flaticon and the Noun Project, whose free plans ask you to credit the author.` },
    { q: 'What icons should a business presentation have?', a: 'Only the ones that carry a message. Most decks need a handful: a growth or chart icon for results, a target for goals, people for the team, money for pricing or revenue, a lightbulb for ideas, a process or route icon for how it works, and a calendar or timeline for next steps. Pick one icon per idea and reuse it every time that idea comes back.' },
    { q: 'Do business icons need to be PNG or SVG?', a: 'Use SVG where the app supports it (PowerPoint in Microsoft 365, recent Keynote, Canva, Figma, websites), because it stays sharp and you can recolour it. Use PNG for Google Slides, Google Docs and email. Download PNGs at 512 px or larger and scale them down, never up.' },
    { q: 'What is the best icon style for a corporate report?', a: 'A clean outline (line) style in one brand colour. It prints well, stays light next to tables and charts, and looks consistent over many pages. Switch to a filled (solid) style when icons get very small, such as in table rows or footnotes.' },
    { q: 'Can I use free business icons in a client proposal or a logo?', a: 'In a proposal, yes, as long as the licence allows commercial use; MIT icons need no credit. A logo is different: a generic icon cannot become a unique trademark, so use icons as a starting point for a logo, not as the logo itself. Our post on free icons in logos explains why.' },
  ],
  sources: [
    { title: 'Microsoft Support: Insert icons in Microsoft 365, checked Nov 2026', url: 'https://support.microsoft.com/en-us/office/insert-icons-in-microsoft-365-e2459f17-3996-4795-996e-b9a13486fa79' },
    { title: 'Microsoft Support: Edit SVG images in Microsoft 365 (Graphics Fill, Convert to Shape), checked Nov 2026', url: 'https://support.microsoft.com/en-us/office/edit-svg-images-in-microsoft-office-69f29d39-194a-4072-8c35-dbe5e7ea528c' },
    { title: 'Google Docs Editors Help: Insert or delete images (supported file types), checked Nov 2026', url: 'https://support.google.com/docs/answer/97447' },
    { title: 'Canva Help: Upload formats and requirements (PNG, SVG), checked Nov 2026', url: 'https://www.canva.com/help/upload-formats-requirements/' },
    { title: 'Google Fonts: Material Symbols guide (licence), checked Nov 2026', url: 'https://developers.google.com/fonts/docs/material_symbols' },
    { title: 'Flaticon legal / licence terms (credit on the free plan), checked Nov 2026', url: 'https://www.flaticon.com/legal' },
    { title: 'Noun Project legal / licences (free icons CC BY 3.0), checked Nov 2026', url: 'https://thenounproject.com/legal/' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">The business icons people actually need are a short list: a growth chart, a target, a handshake, a briefcase, a team, money, a lightbulb, a rocket, a process arrow, a calendar and a trophy. You can get all of them free from with icons, under the MIT licence (no credit line, no sign-up), as SVG or PNG in ${N_STYLES} matching styles. Pick one style for the whole deck or report, keep every icon the same size, and put a short label next to each one.</span>`)}
${p(`This guide is the “which icon, which style, how” part. It shows the real icons for the messages that come up in decks, reports, proposals and company websites, which style suits each context, and how to build the icon-and-number stat card that half of all business slides are made of. When you are ready, the ${L.icons('icon library')} is where you download them.`)}

${h2('Which business icons do people actually use?')}
${p('After you strip away the decoration, business slides and reports keep saying the same dozen things: we grew, here is the goal, this is the team, this is what it costs, here is the idea, this is how it works, and this is when it happens. Here are the icons for each, all from one library so they match. Every tile links to its icon page.')}
${iconGrid(['trending-up', 'chart-line', 'chart-bar-increasing', 'chart-pie', 'target', 'gauge', 'trophy', 'award'], 'line', 'Results and goals: growth, trend, increase, share, target, performance, win, award.')}
${iconGrid(['users', 'handshake', 'user-star', 'briefcase', 'presentation', 'building-2', 'globe', 'megaphone'], 'line', 'People and company: team, partnership, top talent, business, meeting, office, market, marketing.')}
${iconGrid(['banknote', 'coins', 'piggy-bank', 'percent', 'landmark', 'scale', 'shield-check', 'receipt-text'], 'line', 'Money and risk: revenue, cost, savings, rate, bank, balance, compliance, invoice.')}
${iconGrid(['lightbulb', 'rocket', 'puzzle-piece', 'route', 'workflow', 'chart-funnel', 'chart-gantt', 'calendar'], 'line', 'Ideas and plans: idea, launch, solution, strategy, process, funnel, timeline, schedule.')}
${p(`Need more? The ${L.page('categories/charts.html', 'charts category')} has every chart type (donut, waterfall, scatter, radar, treemap and more) for infographics, and the ${L.page('categories/commerce.html', 'commerce category')} covers money, shopping and invoices. The search understands everyday words, so “growth”, “deal” or “money” find the right icons too.`)}

${h2('What does each business icon mean?')}
${p('Icons only help if the audience reads them the way you meant. These pairings are the common, safe ones: the meaning is clear without explanation in most business cultures. When a concept has no obvious picture (like “strategy” or “synergy”), choose the closest concrete object and always add a word.')}
${table(['Icon', 'Use it for', 'Avoid using it for'], [
  [cell('trending-up', 'Trending up'), 'Growth, improvement, KPIs going the right way.', 'Anything where “up” is bad, such as costs or churn.'],
  [cell('target', 'Target'), 'Goals, objectives, focus, the ideal customer.', 'Accuracy claims you cannot back up.'],
  [cell('handshake', 'Handshake'), 'Partnerships, deals, agreements, trust.', 'Generic “teamwork” (use the team icon).'],
  [cell('users', 'Team'), 'Your team, customers, a community, headcount.', 'One person (use a single user icon).'],
  [cell('briefcase', 'Briefcase'), 'Business, jobs, careers, services, portfolio.', 'Travel or luggage.'],
  [cell('banknote', 'Banknote'), 'Revenue, pricing, budget, cash.', 'A specific currency (use the coin or currency icons).'],
  [cell('lightbulb', 'Lightbulb'), 'Ideas, insight, innovation, tips.', 'Energy or electricity topics, where it reads literally.'],
  [cell('rocket', 'Rocket'), 'Launch, fast growth, getting started.', 'Every slide: it loses its punch quickly.'],
  [cell('puzzle-piece', 'Puzzle piece'), 'Solution, fit, integrations, the missing piece.', 'Games or toys (unless that is the point).'],
  [cell('workflow', 'Workflow'), 'Process, steps, how it works, automation.', 'Org charts (use the network icon).'],
  [cell('calendar', 'Calendar'), 'Dates, deadlines, roadmap, events.', 'Duration (use a clock or hourglass).'],
  [cell('trophy', 'Trophy'), 'Wins, awards, milestones, rankings.', 'Small everyday tasks.'],
], 'Common business icons and what they say. Always pair each icon with a word.')}

${h2('Which icon style fits a report, a dashboard or a pitch deck?')}
${p(`Every icon in with icons exists in all ${N_STYLES} styles (${N_SVGS} SVGs in total), so you can pick the look that fits the job without the icons ever mismatching. Here is the same growth icon across the styles that suit business work.`)}
${styleRow('trending-up', `The ${L.icon('trending-up')} icon in eight styles: the meaning stays the same, the mood changes.`, { styles: ['line', 'solid', 'duo', 'suite', 'bento', 'soft3d', 'clay', 'luxe'] })}
${table(['Context', 'Style to use', 'Why'], [
  ['Annual report, white paper, proposal', `${L.style('line')}`, 'Light and calm next to text, tables and charts; prints cleanly in one brand colour.'],
  ['Dashboards, tables, small labels', `${L.style('solid')}`, 'Filled shapes stay readable at 16 to 20 px, where thin outlines start to blur.'],
  ['Company website, feature sections', `${L.style('duo')} or ${L.style('bento')}`, 'A soft tint adds colour without shouting; bento puts each icon in a tidy tile.'],
  ['Internal tools, enterprise software', `${L.style('suite')}`, 'Office-suite style colour icons that sit well in serious product interfaces.'],
  ['Pitch deck cover, hero slide, launch', `${L.style('soft3d')}, ${L.style('clay')} or ${L.style('luxe')}`, 'Big, dimensional icons that work as illustrations at 96 px and up.'],
], 'A starting point. Whichever you pick, use it for the whole document.')}
${art('m-business-icons-style-per-context', 'The same growth icon in three jobs: Line beside report text, small Solid icons in dashboard rows, and one big Soft 3D icon on a pitch cover. Example numbers only.', { brief: 'Three mockups in a row: a report page with a line growth icon, a dashboard with small solid icons in its rows, and a dark pitch cover with one big Soft 3D growth icon. Each is labelled with the context and the style.' })}
${callout('tip', `<p>Mixing is fine across documents, not within one. A sales team might use Soft 3D on the pitch deck cover and Line inside the proposal PDF. What breaks the look is a line icon, a 3D icon and a clip-art icon on the same slide. Our post on ${L.post('consistent-icons', 'why mixing icon sets looks cheap')} goes deeper.</p>`)}

${h2('How do I make a consistent set of icons across a whole deck?')}
${p('Consistency is what makes a deck look designed rather than assembled. It comes down to a few decisions you make once, at the start, and then stop thinking about.')}
${art('m-business-icons-mixed-vs-matched', 'The same slide twice. Only the icons changed: one style, one size and one colour make it look planned.', { brief: 'The same slide with four icons (growth, team, ideas, partners) side by side: mixed styles, sizes and colours with a cross, versus one line style, one size and one blue with a tick.' })}
${steps([
  ['Pick one library and one style', `Every icon from the same source and the same style. With one library you will not run out halfway through: with icons has ${N_ICONS} icons, all drawn on the same grid.`],
  ['Make an icon list', 'Write down each recurring idea (growth, team, cost, next steps) and the one icon that stands for it. Reuse that icon every time the idea comes back, on every slide.'],
  ['Choose one colour', 'Your brand’s main colour, or dark grey. Use a second colour only to highlight one thing per slide.'],
  ['Fix one size', 'Decide a size for feature icons (for example 1.5 to 2 times your heading height) and a smaller one for lists. Never resize by eye.'],
  ['Align and distribute', 'Use the Align and Distribute tools in PowerPoint, Keynote or Slides so icons in a row share a centre line and equal gaps.'],
])}
${doDont(
  '<p>One style, one colour, one size per slide. A short label under or beside every icon. The same icon for the same idea all the way through. Plenty of white space around each icon.</p>',
  '<p>Mix line, filled and 3D icons on one slide. Use an icon as decoration with no message. Stretch a small PNG until it blurs. Use a different “growth” icon on every slide.</p>',
)}

${h2('How do I build an icon and number stat card?')}
${p('The stat card is the most useful business layout there is: one icon, one big number, one short label. It turns a sentence like “we grew revenue by 40% and added 12 clients” into something people take in at a glance. Use three or four in a row on a results slide, a one-page report or a website’s “in numbers” section.')}
${art('m-business-icons-stat-cards', 'Four stat cards: one icon, one big number, one short label each. Example numbers only.', { brief: 'A clean slide-like layout with four white rounded stat cards in a row. Each card: a with icons icon in duo style in a soft tinted circle, a big bold number, and a short label: trending-up “+40%” Revenue, users “12” New clients, target “96%” On target, calendar “Q3” Launch. Calm off-white background, one accent colour.' })}
${ul([
  '<strong>The number is the hero.</strong> Make it the biggest thing on the card. The icon supports it, it does not compete.',
  '<strong>Keep the label to three words or fewer.</strong> “Revenue growth”, “New clients”, “Countries”.',
  '<strong>Same icon size, same position, every card.</strong> Top-left or centred above the number, never both.',
  '<strong>Check the meaning matches the number.</strong> A growth arrow next to rising costs sends the wrong signal.',
])}
${p(`The same pattern works in spreadsheets and dashboards: our guide to ${L.post('icons-in-excel-and-google-sheets', 'icons in Excel and Google Sheets')} shows how to put icons in cells and next to charts.`)}

${h2('How do I add business icons to PowerPoint, Google Slides or Canva?')}
${p('Each app wants a slightly different file. On every with icons page you can copy the image, download an SVG, or download a PNG in the size and colour you choose.')}
${table(['App', 'Best file', 'Recolour after inserting?', 'Guide'], [
  ['PowerPoint (Microsoft 365)', 'SVG', yes('Yes, Graphics Fill'), L.guide('powerpoint', 'PowerPoint guide')],
  ['Google Slides', 'PNG (512 px or more)', meh('Only a tint; pick the colour before download'), L.guide('google-slides', 'Google Slides guide')],
  ['Keynote', 'SVG (recent versions) or PNG', meh('Depends on version'), L.guide('keynote', 'Keynote guide')],
  ['Canva', 'SVG or PNG', yes('Yes, for uploaded SVGs'), L.guide('canva', 'Canva guide')],
  ['Word and Google Docs', 'SVG in Word, PNG in Docs', meh('Word yes, Docs no'), L.guide('word-google-docs', 'Word and Docs guide')],
], 'Which file to use where, checked November 2026.')}
${p(`Google Slides accepts PNG, JPEG and GIF images but not SVG, so download a PNG in your brand colour. PowerPoint in Microsoft 365 lets you recolour an SVG with Graphics Fill (line icons may need Graphics Outline too). For the full walkthrough, see ${L.post('icons-in-presentations', 'how to use icons in PowerPoint, Google Slides and Keynote')}, and if PNGs look soft on a projector, our ${L.post('svg-vs-png-icons', 'SVG vs PNG guide')} explains why.`)}

${h2('Where else can I get free business icons?')}
${p('with icons is not the only good option, and the right choice depends on where you work. Here are the honest alternatives and their licences.')}
${table(['Source', 'Cost', 'Credit needed?', 'Good to know'], [
  ['with icons', yes('Free'), yes('No (MIT)'), `${N_STYLES} matching styles per icon, SVG and PNG, no sign-up. No brand logos.`],
  ['Microsoft Office built-in icons', meh('Office 2019 or later; full library with Microsoft 365'), yes('No, inside Office files'), 'Insert, then Icons. Convenient, needs a connection, and the library lives inside Office.'],
  ['Google Material Symbols', yes('Free'), yes('No (Apache 2.0)'), 'A large, clean UI set; a few styles, less suited to illustration.'],
  ['Flaticon', meh('Free with credit; Premium'), no('Yes on the free plan'), 'A huge marketplace; styles vary from artist to artist, so sets can mismatch.'],
  ['The Noun Project', meh('Free with credit; Pro'), no('Yes on the free plan (CC BY 3.0)'), 'Great for unusual concepts; a paid licence removes the credit.'],
], 'Free business icon sources, licences checked November 2026.')}
${p(`One thing none of these general sets should give you: company logos. with icons has no brand logos at all (no LinkedIn, no Microsoft, no Google). For those, use each company’s official brand resources and follow their rules. Licence questions about client work are covered in ${L.post('free-icons-commercial-use', 'can you use free icons for commercial use?')}`)}

${verdict({
  a: ['Line or Solid', ['you are making a report, proposal, dashboard or document', 'icons appear small, often, or next to tables and charts', 'it will be printed or exported to PDF']],
  b: ['Soft 3D, Clay or Luxe', ['you need one big, memorable visual on a cover or hero slide', 'the icon is shown at 96 px or larger', 'the deck is a pitch, launch or keynote, not a working document']],
  title: 'Which business icon style should you pick?',
})}
${p(`Still choosing? Our ${L.post('icon-styles-explained', 'icon styles explained')} post shows every style side by side, and the ${L.page('free/icons-for-powerpoint.html', 'free icons for PowerPoint')} page collects the deck-friendly ones.`)}

${cta('Get your business icons', `${N_ICONS} free icons in ${N_STYLES} styles, MIT licensed. Download SVG or PNG for your deck, report or website. No sign-up, no credit line.`, ['trending-up', 'target', 'handshake', 'briefcase', 'lightbulb', 'trophy'])}
`,
}
