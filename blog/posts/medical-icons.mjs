import { p, h2, ul, icon, iconGrid, art, styleRow, table, yes, no, meh, callout, steps, doDont, cta, L, N_ICONS, N_STYLES } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'duo', 28)} <strong>${label}</strong>`

export default {
  slug: 'medical-icons',
  category: 'guides',
  date: '2026-12-23',
  hero: 'h-medical-icons',
  stickers: [['stethoscope', 'soft3d'], ['pill', 'clay'], ['heart-pulse', 'glass']],
  title: 'Medical icons: free healthcare icons for clinics, apps and leaflets',
  cardTitle: 'Free medical icons',
  h1: 'Medical icons for clinics, health apps and <em>patient leaflets</em>',
  dek: 'Stethoscope, pill, syringe, tooth, ambulance, appointment: which healthcare icons to use where, why you should not use a red cross, and how to keep icons calm and clear for patients.',
  description: 'Free medical icons for clinics, health apps, pharmacies and leaflets: which icon means what, why the red cross emblem is protected, and plain, calm icon tips.',
  keywords: ['medical icons', 'healthcare icons', 'hospital icons', 'free medical icons', 'health icons svg', 'pharmacy icons', 'red cross symbol use', 'clinic icons', 'patient leaflet icons'],
  about: ['Medical icon', 'Health care', 'Emblems of the International Red Cross and Red Crescent Movement', 'Health literacy'],
  related: ['accessible-icons', 'free-icons-commercial-use', 'choosing-the-right-icon'],
  tldr: [
    `<strong>Free medical icons:</strong> with icons has stethoscope, pill, syringe, first aid kit, hospital, ambulance, tooth, lungs, DNA, appointment and more in ${N_STYLES} styles, as SVG and PNG, MIT licensed, no credit needed.`,
    '<strong>Do not use a red cross on white</strong> as a generic health symbol. It is a protected emblem under the Geneva Conventions, and most countries ban unauthorised use. Use a green cross, a plus in your brand colour, or a specific icon (stethoscope, pill, tooth).',
    '<strong>Pick the specific icon over the generic one.</strong> A tooth says “dentist” faster than a cross ever can; a pill bottle says “prescriptions”.',
    '<strong>Always add words.</strong> Patients may be anxious, unwell, older or reading in a second language. An icon helps them find the line; the label tells them what it means.',
    '<strong>Calm colours for everyday care,</strong> red only for real emergencies, and never colour as the only signal.',
  ],
  faq: [
    { q: 'Can I use the red cross symbol for my clinic, pharmacy or health app?', a: 'Generally no. The red cross on a white background (like the red crescent and red crystal) is protected by the Geneva Conventions, and countries that signed them must ban uses that are not authorised, including commercial use and close imitations. It is reserved mainly for armed forces’ medical services and the Red Cross and Red Crescent Movement. Use a green cross, a plus in another colour, or a specific medical icon instead. Rules vary by country, so check yours or ask a lawyer for a logo.' },
    { q: 'What icon should I use for a pharmacy?', a: 'A green cross is the familiar pharmacy sign in much of Europe, though its use is regulated in some countries. For apps and leaflets, a pill, capsule or pill bottle icon is clearer and avoids any emblem question. The mortar and pestle and the Bowl of Hygieia are traditional pharmacy symbols too.' },
    { q: 'Where can I download free medical icons in SVG?', a: `with icons has a free health category with icons such as stethoscope, syringe, hospital, ambulance, bandage, first aid kit, tooth, lungs and hospital bed, plus pill, heart pulse, DNA and appointment icons elsewhere in the library. Every icon comes in ${N_STYLES} styles as SVG and PNG under the MIT licence, with no attribution.` },
    { q: 'Are free medical icons OK to use in a commercial healthcare app?', a: 'It depends on the licence. MIT icons such as with icons can be used in commercial apps, websites, leaflets and products without credit. Check each icon set’s licence, and separately avoid protected emblems like the red cross, which no icon licence can give you the right to use.' },
    { q: 'What is the medical symbol with a snake and a staff?', a: 'The Rod of Asclepius, a single snake around a staff, is the traditional symbol of medicine. The caduceus, two snakes and wings, is often used for medicine in the US but historically belongs to Hermes and commerce. with icons does not include either; a stethoscope is a clearer modern choice for most interfaces.' },
  ],
  sources: [
    { title: 'ICRC: Protection of the red cross and red crescent emblems and the repression of misuse, checked Dec 2026', url: 'https://www.icrc.org/en/doc/resources/documents/article/other/57jmb9.htm' },
    { title: 'ICRC: Emblem, relevant articles of the 1949 Geneva Conventions and their Additional Protocols, checked Dec 2026', url: 'https://www.icrc.org/eng/resources/documents/misc/emblem-ihl-011108.htm' },
    { title: 'ICRC: International humanitarian law and policy on the use of the emblems, checked Dec 2026', url: 'https://www.icrc.org/en/law-and-policy/use-emblems' },
    { title: 'American Red Cross: “You respect our mission, please respect our emblem” (trademarks flyer, PDF)', url: 'https://www.redcross.org/content/dam/redcross/Brand-Creative/153701-07-OGC-Trademarks-Flyer.pdf' },
    { title: 'Australian Red Cross: Guide to emblem use', url: 'https://www.redcross.org.au/about-us/the-emblem/guide-to-emblem-use' },
    { title: 'W3C: Understanding WCAG 2.2, Use of Color', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">Good medical icons are specific, calm and labelled: a stethoscope for appointments with a doctor, a pill for medication, a tooth for the dentist, an ambulance for emergencies, each with a word beside it. Avoid the red cross on white as a generic health sign, because it is a protected emblem under the Geneva Conventions; a green cross, a plus in your brand colour or a specific icon works better. with icons has a free set of healthcare icons as SVG and PNG in ${N_STYLES} styles, MIT licensed, with no attribution and no sign-up.</span>`)}
${p(`Below: a starter set for clinics, health apps, pharmacies, insurance and patient leaflets, the honest story on the red cross, and how to keep icons readable for people who are worried, unwell or in a hurry. Every icon shown is real and links to its page in the ${L.page('categories/health.html', 'with icons health category')} or elsewhere in ${L.icons('the library')}.`)}

${h2('Which medical icons do I need for a clinic or health app?')}
${p('Most healthcare sites and apps use the same twenty or so ideas. Start with these, and add specialist ones only when you need them.')}
${iconGrid(['stethoscope', 'heart-pulse', 'pill', 'pill-bottle', 'syringe', 'bandage', 'briefcase-medical', 'thermometer', 'hospital', 'hospital-bed', 'ambulance', 'clipboard-plus'], 'duo', 'The everyday healthcare set in the Duo style: doctor, heart rate, medication, prescriptions, vaccines, minor injuries, first aid, temperature, hospital, admissions, emergency, medical records.')}
${iconGrid(['tooth', 'dental-chair', 'eye', 'ear', 'lungs', 'brain', 'bone', 'dna', 'microscope', 'test-tube', 'virus', 'face-mask'], 'duo', 'Specialties and labs: dental, eyes, hearing, breathing, neurology, orthopaedics, genetics, lab tests, infections and masks.')}
${iconGrid(['calendar-plus', 'calendar-check', 'calendar-clock', 'phone-call', 'message-circle', 'shield-plus', 'accessibility', 'baby', 'weight', 'activity', 'crutch', 'hand-sanitizer'], 'duo', 'The patient journey: book, confirmed, reminder, call, message, insurance cover, accessible entrance, maternity, weigh-in, vitals, recovery and hygiene.')}

${h2('Which icon means what in healthcare?')}
${p('An icon earns its place when patients understand it without thinking. Here is what each common icon usually means, and where it works best.')}
${table(['Icon', 'Usually means', 'Good for'], [
  [cell('stethoscope', 'Stethoscope'), 'A doctor, a check-up, a consultation', 'Find a doctor, book a GP, telehealth'],
  [cell('heart-pulse', 'Heart pulse'), 'Heart health, heart rate, cardiology', 'Vitals, wearables, cardiology pages'],
  [cell('pill', 'Pill'), 'Medication in general', 'Medication lists, reminders'],
  [cell('pill-bottle', 'Pill bottle'), 'A prescription, a refill', 'Pharmacy, repeat prescriptions'],
  [cell('syringe', 'Syringe'), 'Vaccines, injections, blood tests', 'Vaccination booking, flu clinics'],
  [cell('briefcase-medical', 'First aid kit'), 'First aid, medical supplies', 'First aid info, supply orders'],
  [cell('hospital', 'Hospital'), 'A hospital or clinic building', 'Locations, maps, “find us”'],
  [cell('ambulance', 'Ambulance'), 'Emergency, urgent care', 'Emergency numbers, A&amp;E or ER info'],
  [cell('tooth', 'Tooth'), 'Dentist, dental care', 'Dental clinics, check-up reminders'],
  [cell('calendar-plus', 'Calendar plus'), 'Book an appointment', 'The main booking button'],
  [cell('shield-plus', 'Shield plus'), 'Cover, protection, insurance', 'Health insurance plans and claims'],
  [cell('dna', 'DNA'), 'Genetics, DNA tests', 'Lab results, genetic counselling'],
], 'Common healthcare icons and their usual meaning. Always pair them with a word.')}

${h2('Can I use the red cross symbol for health?')}
${p('Short answer: generally no, and this catches a lot of people out. The red cross on a white background is not a generic “medical” sign. It is one of three protective emblems (with the red crescent and the red crystal) set out in the Geneva Conventions of 1949 and their Additional Protocols; the red crystal was added in 2005. In armed conflict it marks medical staff, vehicles and hospitals that must not be attacked, so it only works if people trust it.')}
${p('According to the International Committee of the Red Cross (ICRC), any use not expressly allowed by these treaties is a misuse. Countries that signed the Conventions must pass laws to prevent misuse at all times, including commercial use and designs that could be mistaken for the emblem. The ICRC and national societies list pharmacies, medical businesses outside the Movement, first aid kits and commercial products among the common misuses. The American Red Cross adds that the emblem is not a descriptive sign for medical care or first aid, and that tilted, thin or thick versions of the red cross still count.')}
${p('Who may use it? Mainly the medical services of armed forces, and the national Red Cross and Red Crescent societies and the ICRC themselves. Some civilian hospitals can be authorised by their government. A dental practice, a pharmacy app or an insurance landing page is not on that list.')}
${callout('warn', `<p>Avoid a red cross or red plus on a white background anywhere in a health product: logo, app icon, map pin or button. Use a <strong>green cross</strong>, a <strong>plus in your brand colour</strong> (blue, teal, purple), or better, a <strong>specific icon</strong> such as ${L.icon('stethoscope', 'stethoscope')}, ${L.icon('pill', 'pill')} or ${L.icon('tooth', 'tooth')}. Rules and penalties differ by country, so for a logo, check your national law or ask a lawyer. We are not lawyers, and this is not legal advice.</p>`, 'The practical rule')}
${p(`An honest note about our own icons: the ${L.icon('hospital', 'hospital')}, ${L.icon('ambulance', 'ambulance')}, ${L.icon('briefcase-medical', 'first aid kit')} and ${L.icon('hospital-bed', 'hospital bed')} icons include a plus-shaped cross. In the everyday styles it takes whatever colour you give it. A few colourful styles, Soft 3D in particular, paint it red on white by default, which looks a lot like the emblem. If you use those, pick a different palette on the icon page, or choose a style where you set the colour yourself.`)}
${styleRow('briefcase-medical', `The ${L.icon('briefcase-medical', 'first aid kit')} in six styles. Line, Solid and Duo use your own colour. We left ${L.style('soft3d', 'Soft 3D')} out of this row on purpose, because its default cross is red on white.`, { styles: ['line', 'solid', 'duo', 'kawaii', 'glass', 'clay'] })}

${h2('What should pharmacy icons look like?')}
${p('In much of Europe the green cross is the familiar sign over a pharmacy door, and some countries regulate who may display it. In apps and leaflets you rarely need it at all: a pill, a capsule or a labelled pill bottle tells people “medicines” directly, works in every country and avoids any emblem question. Pair the pill bottle with “Refill” or “Prescriptions”, and a calendar or clock icon for dose reminders.')}
${iconGrid(['pill', 'pill-bottle', 'calendar-clock', 'alarm-clock', 'hand-sanitizer', 'face-mask'], 'solid', 'Pharmacy and medication icons in the Solid style: medicine, prescriptions, dose times, reminders, hygiene, masks.')}

${h2('How do I make medical icons clear for patients?')}
${p('People reading a health leaflet or opening a clinic app are often anxious, unwell, in pain, tired, older, or reading in a second language. Icons can really help them scan a page, but only when the meaning is impossible to miss.')}
${ul([
  '<strong>Label everything.</strong> Put a plain word next to every icon: “Book an appointment”, not just a calendar. Few icons are understood by everyone.',
  '<strong>Use everyday words.</strong> “Blood test” beats “phlebotomy”, “X-ray” beats “radiology”, “Medicines” beats “pharmacotherapy”.',
  '<strong>One icon, one meaning.</strong> If the stethoscope means “see a doctor” on the home page, it cannot mean “your health record” in the menu.',
  `<strong>Big enough to see and tap.</strong> 24 px is a sensible minimum in apps, larger in leaflets. Our ${L.post('accessible-icons', 'accessible icons guide')} covers contrast and touch targets.`,
  '<strong>Screen readers need names.</strong> Icon-only buttons need a text label for assistive technology; decorative icons next to text should be hidden from it.',
])}
${art('m-medical-icons-leaflet', 'The same four facts, before and after. A specific icon helps people find the line; the plain label tells them what to do.', { brief: 'An appointment leaflet twice: a dense paragraph in formal language, then the same points as four steps with one icon and one plain label each.' })}
${doDont(
  '<p>Use a specific icon with a plain-language label, calm colours for routine care, red only for genuine emergencies, and the same icon for the same thing everywhere.</p>',
  '<p>Use a red cross as decoration, put an alarming red icon next to a routine reminder, rely on colour alone for “normal” versus “high”, or use icons without words on a leaflet.</p>',
)}

${h2('Which colours should medical icons use: calm or alarming?')}
${p('Colour carries a lot of feeling in healthcare. A red icon next to “Your results are ready” can make someone’s heart drop before they read a word. Some simple habits:')}
${ul([
  '<strong>Routine care:</strong> calm blues, teals and greens for booking, records, reminders and general information.',
  '<strong>Attention needed:</strong> amber or orange, with a clear sentence (“Please call us to discuss your results”).',
  `<strong>Emergency only:</strong> red, with the ${L.icon('ambulance', 'ambulance')} or ${L.icon('alert-triangle', 'warning')} icon and the emergency number in words.`,
  '<strong>Never colour alone:</strong> WCAG, the web accessibility guidelines, asks that colour is not the only way information is shown. Add a word, a shape or a number.',
])}
${art('m-medical-icons-calm-or-alarm', 'Match the tone to the urgency. A check-up reminder in red frightens people for nothing; an emergency notice in quiet grey gets missed. Words and icons carry the message too, not only the colour.', { brief: 'Two messages, a routine reminder and a real emergency, each shown in a tone that fits and one that does not, with words and icons as well as colour.' })}
${table(['Situation', 'Calm icon choice', 'Avoid'], [
  ['Appointment reminder', yes('Calendar, teal or blue'), no('Red alarm or warning icon')],
  ['Results are ready', yes('Clipboard, neutral colour'), no('Red alert before the patient reads')],
  ['Medication due', yes('Pill or clock, brand colour'), meh('Flashing or red unless overdue matters medically')],
  ['Emergency contact', yes('Ambulance or phone, red + number'), no('A tiny icon with no number')],
  ['Generic “health” tag', yes('Stethoscope, heart pulse or green cross'), no('Red cross on white')],
], 'Matching icon colour to the real level of urgency.')}

${h2('How do I use medical icons in a leaflet, slide or app?')}
${steps([
  ['Pick one style', `For apps and forms, ${L.style('line', 'Line')} or ${L.style('duo', 'Duo')} in your brand colour. For friendly leaflets, waiting-room posters or a children’s ward, try a softer style such as ${L.style('kawaii', 'Kawaii')} or ${L.style('plush', 'Plush')}.`],
  ['Get the icons', `Open the ${L.page('categories/health.html', 'health category')}, choose your style and colour, then use Copy image, PNG or SVG download on each icon page.`],
  ['Add them to your document', `Our ${L.guide('word-google-docs', 'Word and Google Docs guide')} and ${L.guide('canva', 'Canva guide')} show how to insert and recolour icons; ${L.guide('powerpoint', 'PowerPoint')} for slides.`],
  ['Write the label first', 'Write the plain-language label, then choose the icon that matches it, not the other way round.'],
  ['Test with a real person', 'Show the page to someone outside your team for five seconds and ask what each icon means. Fix any that need explaining.'],
])}

${h2('Where can I get free medical icons?')}
${p(`with icons gives you every icon in this guide, plus the rest of the ${N_ICONS}-icon library, in ${N_STYLES} styles as SVG and PNG, and as code for React, Vue and other frameworks. The licence is MIT: free for clinics, pharmacies, insurers, health startups and printed leaflets, commercial or not, with no credit line. Read ${L.post('free-icons-commercial-use', 'what “free for commercial use” really means')} if you are checking licences for a client.`)}
${p(`Two honest limits. First, with icons has no brand logos, so NHS, insurer or hospital group logos must come from their owners, under their rules. Second, no icon licence, ours or anyone’s, gives you the right to use a protected emblem like the red cross. If you are designing a clinic logo, ${L.post('free-icon-in-logo', 'using a free icon in a logo')} explains what to watch for, and ${L.post('choosing-the-right-icon', 'choosing the right icon')} helps with tricky meanings.`)}
${cta('Get the free medical icons', `Stethoscope, pill, syringe, tooth, ambulance, appointments and more, in ${N_STYLES} styles. SVG and PNG, MIT licensed, no sign-up, no credit needed.`, ['stethoscope', 'heart-pulse', 'pill', 'syringe', 'tooth', 'calendar-plus'])}
`,
}
