import { p, h2, h3, ul, iconGrid, styleRow, table, yes, no, meh, callout, steps, doDont, verdict, code, cta, art, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

export default {
  slug: 'free-icon-pack',
  category: 'guides',
  date: '2026-12-23',
  hero: 'h-free-icon-pack',
  stickers: [['package-open', 'sticker'], ['folder-archive', 'gloss'], ['download', 'kawaii']],
  title: 'Free icon pack: what to look for, and how to download one as a ZIP',
  cardTitle: 'Free icon pack, as a ZIP',
  h1: 'The free <em>icon pack</em> checklist (and a whole library to download)',
  dek: 'A good free icon pack is more than a pile of pictures. Here is what it should contain, how to download with icons one style at a time as SVG or PNG, and the four things to check before you unzip anyone else’s pack.',
  description: 'What a good free icon pack contains (SVG, PNG, one style, a clear licence), how to download with icons as a ZIP per style, and what to check before any pack.',
  keywords: ['free icon pack', 'download icon pack', 'icon pack zip', 'free icon set download', 'icon pack for commercial use', 'free svg icon pack', 'free png icon pack'],
  about: ['Icon pack', 'Scalable Vector Graphics', 'Portable Network Graphics', 'MIT License', 'with icons'],
  related: ['free-icons-no-attribution', 'where-to-get-free-svg-icons', 'free-icons-commercial-use'],
  tldr: [
    `<strong>A good free icon pack has four things:</strong> SVG files (sharp at any size), PNGs for tools that need pictures, one consistent style, and a licence file that says you can use it commercially.`,
    `<strong>with icons is a free icon pack you can download as a ZIP:</strong> ${N_ICONS} icons in each of ${N_STYLES} styles, MIT licensed, no attribution, no sign-up. Each style hub has a “Download the whole set” section.`,
    `<strong>Each style ZIP holds</strong> every icon as an SVG, an offline viewer (index.html) to search and copy them, a licence and a readme. PNG ZIPs come in seven sizes, from 16 to 256 px.`,
    `<strong>Developers can skip the ZIP:</strong> <code>npm i @withicons/react</code> (or vue, svelte, angular, solid, web, classes, static) or a jsDelivr CDN link.`,
    `<strong>Before downloading anyone’s pack, check:</strong> the licence (and whether it needs a credit), whether SVG is included or PNG only, whether every icon matches, and whether the source is the real author.`,
  ],
  faq: [
    { q: 'Where can I download a free icon pack as a ZIP?', a: `On withicons.com, open any style hub (for example Line, Solid or Kawaii) and use “Download the whole set”: one ZIP with every icon in that style as SVG, plus PNG ZIPs from 16 to 256 px. Open-source sets such as Lucide, Tabler, Heroicons and Phosphor also offer downloads or GitHub releases.` },
    { q: 'Is there a free icon pack for commercial use with no attribution?', a: 'Yes. Packs under MIT, ISC, Apache 2.0 or CC0 can be used in commercial work without a visible credit. with icons (MIT), Lucide (ISC), Tabler (MIT), Heroicons (MIT), Phosphor (MIT) and Material Symbols (Apache 2.0) are examples. Font Awesome Free icons are CC BY 4.0, and marketplace free plans usually need a credit.' },
    { q: 'Should I download an SVG or a PNG icon pack?', a: 'Take SVG if your tool accepts it (Figma, PowerPoint, Keynote, Canva, websites): it stays sharp at any size and you can recolour it. Take PNG for tools that only accept pictures, such as Google Slides, or when you need a ready-made file at one exact size.' },
    { q: 'Can I download every with icons style in one ZIP?', a: `The site offers one ZIP per style, which keeps each download small. If you need every style at once, the npm packages (@withicons/static, with @withicons/static-plus and @withicons/soft3d for the newest styles) contain all ${N_SVGS} SVGs.` },
    { q: 'Are free icon packs safe to download?', a: 'Packs from the author’s own site, npm or GitHub are the safest. Be careful with re-uploads on random download sites: the licence may be missing, the files may be altered, and a ZIP should only ever contain image files, a licence and a readme, never an .exe or installer.' },
  ],
  sources: [
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
    { title: 'The MIT License (Open Source Initiative)', url: 'https://opensource.org/license/mit' },
    { title: 'Lucide licence (ISC), checked Nov 2026', url: 'https://lucide.dev/license' },
    { title: 'Tabler Icons licence (MIT), checked Nov 2026', url: 'https://github.com/tabler/tabler-icons/blob/main/LICENSE' },
    { title: 'Phosphor licence (MIT), checked Nov 2026', url: 'https://raw.githubusercontent.com/phosphor-icons/homepage/master/LICENSE' },
    { title: 'Font Awesome Free LICENSE.txt (icons CC BY 4.0), checked Nov 2026', url: 'https://github.com/FortAwesome/Font-Awesome/blob/7.x/LICENSE.txt' },
    { title: 'Flaticon pricing (free PNG, Premium formats, attribution), checked Nov 2026', url: 'https://www.flaticon.com/pricing' },
    { title: 'The Noun Project legal (CC BY 3.0 for free icons), checked Nov 2026', url: 'https://thenounproject.com/legal/' },
  ],
  body: () => `
${p(`<span class="lede">A good free icon pack gives you SVG files that stay sharp at any size, PNGs for tools that only take pictures, one consistent style, and a licence that clearly allows commercial use. ${L.icons('with icons')} is a free icon pack you can download as a ZIP, one style at a time: ${N_ICONS} icons in each of ${N_STYLES} styles, MIT licensed, with no attribution and no sign-up. Developers can install the same icons from npm or a CDN instead.</span>`)}
${p(`“Free icon pack” covers a lot of very different downloads. Some are a tidy folder of matching SVGs with a licence file. Others are a handful of PNGs scraped from five places, with no licence at all. This guide explains what to look for, exactly what is inside the with icons ZIPs, and how to check any other pack in a minute.`)}

${h2('What should a good free icon pack contain?')}
${p('Think of an icon pack like a box of building bricks: the bricks should fit together, come in the shapes you need, and come with permission to build what you like. In practice that means:')}
${ul([
  '<strong>SVG files.</strong> An SVG is a picture made of shapes, not pixels, so it stays crisp from a tiny button to a poster, and you can change its colour.',
  '<strong>PNG files (optional but handy).</strong> A PNG is a normal picture with a transparent background. Some apps, email tools and older software only accept PNG.',
  '<strong>One style.</strong> Same line thickness, same corner shapes, same level of detail. Mixed styles make a slide or app look patched together.',
  '<strong>Enough coverage.</strong> The everyday ideas (home, search, user, settings, arrows, files) plus the topics you work on.',
  '<strong>A licence file.</strong> A short text that says what you may do. No licence means no permission, however “free” the page looked.',
  '<strong>Clear names.</strong> <code>trash.svg</code> beats <code>icon_0347_final.svg</code> when you are hunting for the bin at 11 pm.',
])}
${iconGrid(['home', 'search', 'user', 'settings', 'bell', 'heart', 'star', 'trash', 'download', 'upload', 'mail', 'calendar'], 'line', 'The everyday core any pack should cover, here in the Line style. Every tile links to its icon page.')}

${h2('How do I download the with icons pack as a ZIP?')}
${p(`Every style has its own hub page with a “Download the whole set” section. Pick a style, click the format you want, and the ZIP lands in your downloads folder. No account, no email, no countdown timer.`)}
${steps([
  ['Pick a style', `Browse the styles in the ${L.icons('icon library')} or go straight to a hub such as ${L.style('line')}, ${L.style('solid')}, ${L.style('duo')} or ${L.style('kawaii')}.`],
  ['Open “Download the whole set”', `On the style hub, scroll to the download section (it is also the “Download all” button at the top). You will see one SVG button and one PNG button per size, each with its file size.`],
  ['Choose SVG or a PNG size', 'SVG for design tools, slides and websites. PNG at the size you need for apps that only take pictures.'],
  ['Unzip and open index.html', 'The SVG ZIP includes an offline viewer: open it in any browser to search, preview and copy icons, even without internet.'],
])}
${p(`Already in the library? The View panel in ${L.icons('the library')} has a “Download all in this style” link that follows the style you are looking at, and each icon page has a small link under “All styles” too.`)}

${h3('What exactly is inside each ZIP?')}
${p('Here is the honest list, straight from the script that builds the downloads.')}
${table(['Download', 'What is inside', 'Best for'], [
  ['<strong>Style ZIP (SVG)</strong>', `An <code>svg/</code> folder with every icon in that style as its own file (24 x 24 viewBox), an offline <code>index.html</code> viewer with search, preview, copy and download, <code>LICENSE.txt</code> (MIT) and <code>README.txt</code>.`, 'Design tools, slides, websites, print'],
  ['<strong>PNG ZIPs</strong>', 'The whole style as PNG at one size: 16, 24, 32, 48, 64, 128 or 256 px, transparent background. One-colour parts are drawn in near-black; multi-colour styles keep their colours. Licence and readme included.', 'Apps that only accept pictures, quick mockups'],
  ['<strong>One icon</strong>', 'Any icon page: Copy image, PNG download (pick the size up to 1,024 px and the colour), SVG download, Copy SVG code.', 'One or two icons, a custom colour, print'],
  ['<strong>npm / CDN</strong>', `Every icon in every style (${N_SVGS} SVGs) as React, Vue, Svelte, Angular and Solid components, a web component, CSS classes, sprites and standalone SVGs.`, 'Developers'],
], 'with icons downloads, December 2026. Every file is MIT licensed.')}
${art('m-free-icon-pack-zip-contents', 'The Line style ZIP, unzipped. Every style ZIP has the same four things; only the drawings change.', { brief: 'An opened style ZIP folder: svg/, index.html viewer, LICENSE.txt, README.txt' })}
${callout('note', `<p>The SVG files are self-contained: their colours are written in, so they look the same in an image tag, Figma, Keynote or PowerPoint. Need white icons, or your brand colour? Pick the colour on an icon page before downloading, or recolour the SVG in your design tool.</p>`, 'Colour in a ZIP')}

${h2('Which style should I download?')}
${p(`Each icon is drawn once and rendered in all ${N_STYLES} styles, so any ZIP you pick matches the others in shape. That means you can use Line in your app and a playful style on the launch slide without the icons looking like strangers.`)}
${styleRow('package-open', `The ${L.icon('package-open')} icon in six of the ${N_STYLES} styles. Each one is its own ZIP.`, { styles: ['line', 'solid', 'duo', 'gloss', 'kawaii', 'sticker'] })}
${table(['If you are making…', 'Download', 'Why'], [
  ['An app or website interface', `${L.style('line')} + ${L.style('solid')}`, 'Line for everyday buttons, Solid for selected states and tiny sizes.'],
  ['Slides, reports, documents', `${L.style('duo')} or ${L.style('line')}`, 'Clear at a distance, calm next to text.'],
  ['Marketing, hero sections', `${L.style('gloss')} or ${L.style('glass')}`, 'Rich colour that holds up at 64 px and bigger.'],
  ['Kids’ material, social posts', `${L.style('kawaii')} or ${L.style('sticker')}`, 'Friendly shapes that read well on phones.'],
], 'A quick starting point. Every hub shows the full style before you download.')}

${h2('How do developers get the pack without a ZIP?')}
${p('If you write code, a package is easier to update than a folder of files. Install the one for your framework and import only the icons you use, so your app stays small:')}
${code(`npm i @withicons/react   # or vue, svelte, angular, solid, web, classes, static`, 'bash')}
${p(`No build step? One stylesheet from jsDelivr gives you <code>&lt;i class="with with-home"&gt;</code> class icons, Font Awesome style. The ${L.page('developers.html', 'developer docs')} list every package, and the ${L.guide('html', 'HTML guide')} shows the CDN route in plain steps.`)}
${code(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@withicons/classes@latest/dist/with-line.css">`, 'html')}

${h2('What should I check before downloading any free icon pack?')}
${p('Plenty of good free packs exist beyond ours. Before you unzip one, run these four checks. They take about a minute and save you redoing a project later.')}
${h3('1. The licence, and whether it needs a credit')}
${p(`Find the licence file or licence page. MIT, ISC, Apache 2.0 and CC0 allow commercial use with no visible credit. CC BY (used by Font Awesome Free icons and by The Noun Project’s free icons) allows commercial use but asks for attribution in some form. Marketplace free plans, such as Flaticon’s, ask you to credit the author unless you pay. Our ${L.post('free-icons-no-attribution', 'guide to free icons with no attribution')} has a full table, and ${L.post('free-icons-commercial-use', 'free icons for commercial use')} covers logos and products you sell.`)}
${h3('2. SVG included, or PNG only?')}
${p(`A PNG-only pack works until you need a bigger size or a different colour. Then it goes blurry or stays the wrong shade. Flaticon, for example, lists free downloads as PNG, with SVG in Premium. If a pack has no SVG, check whether its PNGs come at the size you need. Our ${L.post('svg-vs-png-icons', 'SVG vs PNG guide')} explains the trade-off.`)}
${h3('3. Do the icons really match?')}
${p(`Open five random icons side by side. Same stroke thickness? Same rounded or sharp corners? Same amount of detail? “Mega packs” stitched from many authors often fail this test. Our ${L.post('consistent-icons', 'guide to consistent icons')} shows what to look for.`)}
${art('m-free-icon-pack-matching-vs-mixed', 'Same screen, same words. With one style the icons sit quietly together; with a different style in every spot, each one fights for attention.', { brief: 'The same small screen with icons from one style and from clashing styles' })}
${h3('4. Is it from the real author?')}
${p('Download from the author’s own site, npm or GitHub. Re-uploads on download portals may drop the licence, bundle someone else’s paid icons, or add files you never asked for. An icon ZIP should contain images, a licence and a readme. Nothing that installs or runs.')}
${doDont(
  '<p>Download from the official site, keep the licence file with your project, pick one style for one project, and prefer packs that include SVG.</p>',
  '<p>Grab a “10,000 icons” ZIP from a mirror site with no licence, mix three packs on one slide, or open a ZIP that contains an .exe, .dmg or installer.</p>',
)}

${h2('How does with icons compare with other free icon packs?')}
${p('Here is how some well-known free packs compare on the things this guide cares about. All of them are good choices; they simply suit different jobs.')}
${table(['Pack', 'Licence', 'Credit needed?', 'Formats for free', 'Styles'], [
  ['with icons', 'MIT', yes('No'), yes('SVG + PNG ZIPs, npm, CDN'), `${N_STYLES} per icon`],
  ['Lucide', 'ISC', yes('No'), yes('SVG, npm'), '1 (stroke)'],
  ['Tabler Icons', 'MIT', yes('No'), yes('SVG, npm'), '2 (outline, filled)'],
  ['Phosphor', 'MIT', yes('No'), yes('SVG, npm'), '6 weights'],
  ['Font Awesome Free', 'CC BY 4.0 (icons)', meh('The comments in the files count'), yes('SVG, web font, npm'), '3 free'],
  ['Flaticon (free plan)', 'Flaticon licence', no('Yes, credit the author'), no('PNG (SVG in Premium)'), 'Many, mixed'],
], 'Licences and formats from each project’s official pages, checked November 2026.')}
${p(`Lucide, Tabler and Phosphor have more icons in their one look than we do, so if you need a rare interface symbol in a single outline style, they are excellent. Flaticon has millions of illustrated icons if you are happy to credit or pay. with icons is the pick when you want one library in many matching styles, with ready ZIPs and no credit line. For a wider tour, see ${L.post('best-free-icon-libraries', 'the best free icon libraries')}.`)}
${verdict({
  a: ['a style ZIP', ['You work in Figma, PowerPoint, Keynote, Canva or print.', 'You want every icon offline, searchable in the viewer.', 'You need PNGs at a fixed size for a no-code tool.']],
  b: ['npm or the CDN', ['You build a website or app.', 'You want only the icons you use in your bundle.', 'You want updates with one command.']],
  title: 'ZIP or package?',
})}

${h2('Where do I get the icons now?')}
${p(`If you only need a few icons, search the ${L.icons('library')} and download them one by one in the colour and size you like. For a whole set, open a style hub and grab the ZIP. Topic collections live on the category pages, for example ${L.page('categories/navigation.html', 'navigation')}, ${L.page('categories/files.html', 'files')} and ${L.page('categories/commerce.html', 'commerce')}, and the ready landers for ${L.page('free/svg-icons.html', 'free SVG icons')}, ${L.page('free/png-icons.html', 'free PNG icons')} and ${L.page('free/app-icons.html', 'free app icons')} are one click away.`)}
${iconGrid(['folder-archive', 'file-archive', 'package', 'file-image', 'file-code', 'layers'], 'duo', 'Files and folders icons in Duo, handy for a downloads page of your own.')}
${cta('Download a free icon pack', `${N_ICONS} icons in ${N_STYLES} styles. SVG and PNG ZIPs per style, npm and CDN for code. MIT licensed, no credit, no sign-up.`, ['package-open', 'download', 'folder-archive', 'file-image', 'palette', 'sparkles'])}
`,
}
