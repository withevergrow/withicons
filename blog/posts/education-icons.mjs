import { p, h2, ul, art, icon, iconGrid, styleRow, table, yes, no, meh, callout, steps, doDont, verdict, cta, L, N_ICONS, N_STYLES } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'duo', 28)} <strong>${label}</strong>`

export default {
  slug: 'education-icons',
  category: 'guides',
  date: '2026-12-23',
  hero: 'h-education-icons',
  stickers: [['graduation-cap', 'kawaii'], ['microscope', 'sticker'], ['book-open', 'plush']],
  title: 'Education icons: free school and classroom icons for teachers',
  cardTitle: 'Free education icons',
  h1: 'Free <em>education icons</em> for lessons, worksheets and online courses',
  dek: 'Subjects, classroom objects and e-learning: here are the school icons teachers and course makers actually use, which style suits little ones or older students, how to print them, and what you may share.',
  description: 'Free education icons for lessons, worksheets, LMS courses and school websites: subject and classroom icons, styles for each age, printing tips and MIT sharing.',
  keywords: ['education icons', 'school icons', 'classroom icons', 'free education icons for teachers', 'e-learning icons', 'back to school icons', 'subject icons', 'icons for worksheets'],
  about: ['Icon', 'Education', 'E-learning', 'Learning management system'],
  related: ['visual-schedule-icons', 'playful-icon-styles', 'icon-resolution-for-print'],
  tldr: [
    `<strong>One free library covers most of school:</strong> subjects (maths, science, art, music, PE, reading), classroom objects and e-learning icons (video lesson, quiz, certificate, progress). with icons has them under the MIT licence, free with no credit, as SVG and PNG in ${N_STYLES} styles.`,
    '<strong>Pick the style for the age:</strong> Kawaii, Sticker or Plush for young children; clean Line or Duo for older students, slides and LMS course pages.',
    '<strong>Use the same icon for the same subject all year,</strong> on the timetable, the worksheet header and the course page.',
    '<strong>For print,</strong> download a 1,024 px PNG or a PDF, and keep icons big enough to recognise after photocopying.',
    '<strong>MIT means you can share freely:</strong> hand out worksheets, post them on your class site, or sell them on TPT, with no credit line.',
  ],
  faq: [
    { q: 'Where can teachers get free education icons?', a: `with icons has ${N_ICONS} free icons, including school subjects, classroom objects and e-learning icons, under the MIT licence: no account, no credit, fine for worksheets, slides and products you sell. Canva Education is free for verified teachers and has its own elements, but they stay inside Canva under Canva’s licence. Symbol sets such as ARASAAC and Mulberry are free with a credit.` },
    { q: 'Can I use free icons on worksheets I sell on Teachers Pay Teachers?', a: 'With MIT or CC0 icons, yes: you can sell worksheets that include them and you do not need to credit anyone. Sell the finished worksheet, not a folder of loose icon files. Other licences differ: CC BY needs a credit, and anything marked non-commercial (NC) cannot be sold.' },
    { q: 'What are the best icons for an online course or LMS?', a: 'Clean, simple outline or two-tone icons, used consistently: a play button for video lessons, a document for readings, a checklist or question mark for quizzes, a certificate for completion and a chart for progress. Keep one icon per type of content so students learn to scan the course page.' },
    { q: 'What size should icons be on a printed worksheet?', a: 'We suggest about 1 to 2 cm for small markers next to questions, and 3 cm or more for anything young children must recognise. Download a PNG at 1,024 px (or a PDF) and scale it down, so it stays crisp after printing and photocopying.' },
    { q: 'Are cute icons OK for older students?', a: 'Usually teenagers and adults prefer clean styles; very cute icons can feel babyish to them. Kawaii, Sticker and Plush work best up to about the end of primary school, or for fun extras like reward charts. For secondary school, university and corporate training, use Line or Duo.' },
  ],
  sources: [
    { title: 'Canva Education (free for verified teachers), checked Nov 2026', url: 'https://www.canva.com/education/' },
    { title: 'Canva Content License Agreement, checked Nov 2026', url: 'https://www.canva.com/policies/content-license-agreement/' },
    { title: 'ARASAAC: Terms of use (CC BY-NC-SA), checked Nov 2026', url: 'https://arasaac.org/terms-of-use' },
    { title: 'Mulberry Symbols: Licence (CC BY-SA 4.0), checked Nov 2026', url: 'https://mulberrysymbols.org/' },
    { title: 'OpenMoji FAQ (CC BY-SA 4.0), checked Nov 2026', url: 'https://openmoji.org/faq/' },
    { title: 'Google Docs Editors Help: Insert or delete images (supported file types), checked Nov 2026', url: 'https://support.google.com/docs/answer/97447' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">The education icons teachers need fall into three groups: school subjects (maths, science, art, music, PE, reading), classroom objects (pencils, books, backpacks, the bell) and e-learning (video lesson, quiz, certificate, progress). You can get all of them free from with icons, under the MIT licence: no account, no credit line, and you may print, share and even sell what you make. Use a playful style such as Kawaii or Sticker for young children, a clean Line style for older students and course pages, and keep the same icon for the same subject all year.</span>`)}
${p(`This guide shows the real icons for each group, which style suits which age, how to print them so they survive the photocopier, and what you can share with students and colleagues. When you are ready to download, the ${L.page('categories/education.html', 'education category')} and the ${L.icons('icon library')} are where the files live. Making a picture schedule for young or autistic learners? That has its own guide: ${L.post('visual-schedule-icons', 'free icons for classroom visual schedules')}.`)}

${h2('Which school subject icons are there?')}
${p('Subject icons do the most work in a school: on the timetable, on folder labels, on worksheet headers, on the class website and in the LMS. The trick is to choose one icon per subject and never change it, so a child sees the microscope and thinks “science” before they read the word.')}
${iconGrid(['calculator', 'abacus', 'sigma', 'microscope', 'flask-conical', 'atom', 'dna', 'telescope'], 'duo', 'Maths and science: calculator, abacus, algebra, biology, chemistry, physics, genetics, astronomy.')}
${iconGrid(['book-open', 'pencil', 'globe', 'paintbrush', 'palette', 'music-note', 'person-running', 'laptop'], 'duo', 'Reading, writing, geography, art, design, music, PE and computing.')}
${table(['Subject', 'Suggested icon', 'Alternatives'], [
  [cell('calculator', 'Maths'), L.icon('calculator'), `${L.icon('abacus')} for young children, ${L.icon('sigma')} for older ones`],
  [cell('microscope', 'Science'), L.icon('microscope'), `${L.icon('flask-conical')} (chemistry), ${L.icon('atom')} (physics), ${L.icon('dna')} (biology)`],
  [cell('book-open', 'Reading and English'), L.icon('book-open'), `${L.icon('library')} for library time`],
  [cell('pencil', 'Writing'), L.icon('pencil'), `${L.icon('pencil-ruler')} for handwriting or drawing tasks`],
  [cell('globe', 'Geography and history'), L.icon('globe'), `${L.icon('telescope')} for space topics`],
  [cell('palette', 'Art'), L.icon('palette'), `${L.icon('paintbrush')} or ${L.icon('crayon')} for little ones`],
  [cell('music-note', 'Music'), L.icon('music-note'), `${L.icon('headphones')} for listening activities`],
  [cell('person-running', 'PE and sport'), L.icon('person-running'), `${L.icon('football')} or ${L.icon('basketball')}`],
  [cell('laptop', 'Computing'), L.icon('laptop'), 'Use the same laptop icon for “online work” across subjects'],
], 'One icon per subject. Swap in the alternatives if they suit your school better, then keep them.')}

${h2('Which classroom and back-to-school icons are there?')}
${p('Classroom objects are perfect for labels, reward charts, newsletters and “back to school” posters. Here is a set from the same library, so a September welcome sign and a June certificate still match.')}
${iconGrid(['school', 'backpack', 'crayon', 'pencil-ruler', 'drafting-compass', 'ruler', 'scissors', 'eraser', 'notebook', 'sticky-note', 'apple', 'bell'], 'duo', 'School building, backpack, crayons, pencil and ruler, compass, ruler, scissors, eraser, notebook, sticky note, apple, bell.')}
${iconGrid(['presentation', 'users', 'lightbulb', 'puzzle-piece', 'alarm-clock', 'trophy', 'star', 'graduation-cap'], 'duo', 'Lesson, group work, idea, problem solving, time, winner, gold star, graduation.')}

${h2('Which icons work for e-learning and LMS courses?')}
${p('An online course page is a long list of things to do. Icons let students scan it: what is a video, what is a reading, what is graded, what is done. Use one icon per type of content and repeat it in every module, so the pattern becomes automatic. This works the same in Google Classroom posts, Moodle, Canvas, Teachable or a course you build yourself.')}
${iconGrid(['circle-play', 'monitor-play', 'video-call', 'file-text', 'clipboard-check', 'file-question', 'message-circle-question', 'list-checks', 'chart-bar-increasing', 'badge-check', 'certificate', 'medal'], 'line', 'Video lesson, recorded lecture, live class, reading, assignment, quiz, ask a question, checklist, progress, completed, certificate, achievement.')}
${table(['Content type', 'Icon', 'Tip'], [
  [cell('circle-play', 'Video lesson'), L.icon('circle-play'), 'Put the length next to it (“8 min”).'],
  [cell('file-text', 'Reading'), L.icon('file-text'), 'Use for articles, PDFs and handouts.'],
  [cell('file-question', 'Quiz'), L.icon('file-question'), 'Keep quizzes visually distinct from assignments.'],
  [cell('clipboard-check', 'Assignment'), L.icon('clipboard-check'), 'Add the due date in words, not only colour.'],
  [cell('chart-bar-increasing', 'Progress'), L.icon('chart-bar-increasing'), 'Pair with a percentage so it is not icon-only.'],
  [cell('certificate', 'Certificate'), L.icon('certificate'), 'Save it for the very end: it marks completion.'],
], 'A simple icon key for a course page. Explain it once at the top of the course.')}
${art('m-education-icons-course-page', 'The icon key on an example course page: one icon per type of content, always with a word, and the length or due date written out.', { brief: 'An online course page: a list of reading, video lesson, quiz, assignment and certificate, each with a line icon, a label and a detail, next to a video player and a progress bar with a percentage.' })}
${callout('note', `<p>Building the LMS or course site yourself? The same icons ship as React, Vue, Svelte and web components, plus CSS classes. Our ${L.post('how-to-add-icons-to-a-website', 'guide to adding icons to a website')} shows the no-code and code routes.</p>`)}

${h2('Which icon style is best for young kids, and which for older students?')}
${p(`Every with icons icon comes in ${N_STYLES} styles, so you can match the mood to the age group without changing which icon means what. Here is the same backpack in the styles teachers pick most often.`)}
${styleRow('backpack', `The ${L.icon('backpack')} icon from playful to grown-up. Choose one per age group and keep it.`, { styles: ['kawaii', 'sticker', 'plush', 'pastel', 'sketch', 'duo', 'line', 'solid'] })}
${art('m-education-icons-style-by-age', 'One topic, two ages: big Kawaii pictures to tick for young children, small Line icons beside written questions for older students. The sun, water and air icons stay the same.', { brief: 'Two worksheets on what plants need: big kawaii pictures with tick boxes for young children, and small line icons beside written questions for older students.' })}
${verdict({
  a: ['Kawaii, Sticker or Plush', ['you teach nursery, kindergarten or early primary', 'it is a reward chart, a sticker sheet, a welcome sign or a classroom label', 'icons are shown big (posters, cards, slides)']],
  b: ['Line or Duo', ['you teach secondary school, university or adults', 'it is an LMS, a course page, a timetable or a school website', 'icons are small, many, or printed in black and white']],
  title: 'Which education icon style should you pick?',
})}
${p(`${L.style('kawaii')} adds a tiny smiling face, ${L.style('sticker')} looks like a die-cut sticker, and ${L.style('plush')} looks like a soft felt toy. They are made for big sizes, so use them at 48 px or more on screen and 2 cm or more on paper. For a calmer middle ground, ${L.style('pastel')} or ${L.style('sketch')} feel friendly without being babyish. Our post on ${L.post('playful-icon-styles', 'cute and playful icon styles')} shows all of them side by side.`)}

${h2('How do I print education icons on worksheets and posters?')}
${p('Most school printing ends up on a photocopier, often in black and white. Plan for that from the start and your icons will still read on the hundredth copy.')}
${steps([
  ['Download big, scale down', `On the icon page, download a PNG at 1,024 px or use the PDF. That stays sharp on a worksheet or a poster. Our ${L.post('icon-resolution-for-print', 'print resolution guide')} explains why.`],
  ['Test in grey', 'Print one copy in black and white. Soft pastel tints can vanish on a photocopier; Line and Solid always survive.'],
  ['Keep them big enough', 'About 1 to 2 cm for small markers next to questions; 3 cm or more for pictures young children must recognise.'],
  ['Add the word', 'Print the subject or instruction under the icon. It builds reading and removes any doubt.'],
  ['Insert in your app', `In Word, an SVG stays crisp; Google Docs needs a PNG. The ${L.guide('word-google-docs', 'Word and Google Docs guide')} and the ${L.guide('canva', 'Canva guide')} show the steps.`],
])}
${art('m-education-icons-worksheet', 'A worksheet header and question markers made with one icon style. Example layout.', { brief: 'A flat top-down view of an A4 worksheet. Header band with a big science icon (microscope, duo style), the words “Science: Plants” and lines for Name and Date. Below, three numbered questions, each with a small icon marker on the left: pencil (write), book-open (read) and lightbulb (think). A gold star sticker icon in kawaii style in the corner. Clean, light, printable look.' })}
${doDont(
  '<p>Use one style and one colour family per worksheet. Keep the same icon for the same instruction (“write”, “read”, “discuss”) all year. Test-print in black and white. Put a word under every picture.</p>',
  '<p>Grab clip art from five sites for one sheet. Use pale tints that disappear on the photocopier. Shrink a small PNG to fit and print it blurry. Use an icon with no label for an instruction children must follow.</p>',
)}

${h2('Can I share free education icons with students and colleagues?')}
${p('Here is the part that trips teachers up. “Free to download” does not always mean “free to share, post online or sell”. The licence decides. Here are the common sources.')}
${table(['Source', 'Free?', 'Credit needed?', 'Share or sell what you make?'], [
  ['with icons (MIT)', yes('Yes'), yes('No'), yes('Yes, share, post and sell freely')],
  ['Canva Education elements', meh('Free for verified teachers'), meh('No, inside Canva'), meh('Designs made in Canva, under Canva’s licence; not as loose files')],
  ['OpenMoji (CC BY-SA 4.0)', yes('Yes'), meh('Yes'), meh('Yes, with credit; changes stay CC BY-SA')],
  ['Mulberry Symbols (CC BY-SA 4.0)', yes('Yes'), meh('Yes, when you share'), meh('Yes, with credit; changed symbols stay CC BY-SA')],
  ['ARASAAC (CC BY-NC-SA)', yes('Yes'), meh('Yes'), no('Non-commercial only')],
  ['Images from a web search', no('Unknown'), no('Unknown'), no('Avoid: no licence means no permission')],
], 'Licences for classroom icons, checked November 2026.')}
${p(`With MIT icons you can hand out worksheets, post them on your class website, put them in a shared drive for the whole department, or sell a pack on Teachers Pay Teachers, all without a credit line. Just sell the finished resource, not the loose icon files. More on that in ${L.post('sell-products-with-free-icons', 'selling products made with free icons')}. One more honest note: with icons has no brand logos, so school apps, exam boards and platforms (Google Classroom, Zoom, YouTube) are not in the set. Use each company’s official brand resources for those.`)}
${callout('tip', `<p>Teaching younger children? The ${L.page('free/cute-icons.html', 'free cute icons')} and ${L.page('free/plush-icons.html', 'free plush icons')} pages gather the softest styles in one place, and the ${L.page('free/icons-for-google-slides.html', 'free icons for Google Slides')} page is handy for lesson decks.</p>`)}

${cta('Get your classroom icons', `${N_ICONS} free icons in ${N_STYLES} styles, MIT licensed. Download PNG, SVG or PDF for worksheets, slides and course pages. No sign-up, no credit needed.`, ['graduation-cap', 'book-open', 'microscope', 'palette', 'calculator', 'star'])}
`,
}
