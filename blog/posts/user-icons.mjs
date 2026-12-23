import { p, h2, ul, art, icon, iconGrid, styleRow, sizeRamp, table, yes, no, meh, callout, doDont, cta, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

const cell = (name, label) => `${icon(name, 'line', 28)} <strong>${label}</strong>`

export default {
  slug: 'user-icons',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-user-icons',
  stickers: [['user-circle', 'gloss'], ['users', 'clay'], ['avatar-person', 'kawaii']],
  title: 'User icon guide: profile, account, avatar and people icons (free)',
  cardTitle: 'Which user icon to use',
  h1: 'Which <em>user icon</em> should you use? Profile, account, avatar and team icons explained',
  dek: 'One little person can mean "sign in", "my account", "a contact" or "the team". Here is which user icon fits each job, how to keep figures neutral and inclusive, and when a photo or initials beat any icon.',
  description: 'Which user icon to use for sign-in, account menus, contacts, teams and default avatars, plus neutral figures, sizes and labels. Free SVG and PNG, MIT, no credit.',
  keywords: ['user icon', 'profile icon', 'person icon', 'avatar icon', 'account icon', 'people icon', 'free user icon', 'default avatar icon', 'add user icon', 'team icon'],
  about: ['Icon (computing)', 'User profile', 'Avatar (computing)', 'User interface design'],
  related: ['icon-meanings', 'accessible-icons', 'icon-button-size-and-labels'],
  tldr: [
    `<strong>A head-and-shoulders figure is the user icon.</strong> Use the plain ${L.icon('user')} for "a person" or sign-in, ${L.icon('user-circle')} for "my account" and the default avatar, and ${L.icon('users')} for teams, groups and contacts lists.`,
    '<strong>Add a small badge for actions:</strong> plus to add or invite someone, minus or x to remove, a check for verified, a gear for account settings.',
    '<strong>Keep the default figure neutral.</strong> No hair, clothes or gender cues on a placeholder. Save gendered or detailed avatars for when people choose them themselves.',
    '<strong>A real photo or initials beat any icon</strong> once you know who the person is. The icon is for "nobody yet" and for actions.',
    `<strong>Get them free:</strong> with icons has user, people and avatar icons in all ${N_STYLES} styles as SVG and PNG, MIT licensed, no sign-up, no credit line.`,
  ],
  faq: [
    { q: 'What is the difference between a user icon and a profile icon?', a: 'Mostly context. A plain user icon (a head and shoulders) means "a person" or "sign in". A profile or account icon is usually the same figure inside a circle, sitting in the top corner of an app, and means "your account and settings". Once someone is signed in, many apps replace it with their photo or initials.' },
    { q: 'Which icon should I use for a login or sign-in button?', a: 'Use a plain user icon or a log-in arrow next to the words "Sign in". The words matter more than the picture: a lone person icon can mean sign in, account or contacts, so keep the text label visible, at least on desktop.' },
    { q: 'What is the best default avatar icon?', a: 'A neutral person inside a circle, with no hair, clothing or gender cues, in a soft grey or brand tint. It says "no photo yet" without guessing who the person is. Replace it with the person’s photo or initials as soon as you have them.' },
    { q: 'Which icon means team or group?', a: 'Two or three overlapping figures, like the users icon. Use it for teams, members, groups and shared spaces. For a contacts list or address book, an address book or contact card icon is clearer than a crowd of people.' },
    { q: 'Where can I download a free user icon with no attribution?', a: 'with icons offers the user icon and its variants (user-circle, users, user-plus and more) as free SVG and PNG in every style under the MIT licence, with no sign-up and no credit line. Lucide (ISC), Heroicons (MIT), Tabler (MIT) and Material Symbols (Apache 2.0) also have free user icons.' },
    { q: 'Should a user icon be male or female?', a: 'For a default or generic figure, neither. A neutral head-and-shoulders shape works for everyone. If people can pick an avatar, offer a wide range (different hair, headwear, ages, skin tones through colour, a wheelchair user) and let them choose.' },
  ],
  sources: [
    { title: 'W3C: Understanding WCAG 2.2 SC 1.1.1 Non-text Content', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html' },
    { title: 'W3C: Understanding WCAG 2.2 SC 2.5.8 Target Size (Minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
    { title: 'MDN: aria-label', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label' },
    { title: 'Nielsen Norman Group: Icon Usability', url: 'https://www.nngroup.com/articles/icon-usability/' },
    { title: 'Lucide licence (ISC)', url: 'https://lucide.dev/license' },
    { title: 'Material Design Icons licence (Apache 2.0)', url: 'https://github.com/google/material-design-icons/blob/master/LICENSE' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">A user icon is the small head-and-shoulders figure that stands for a person in an interface: it means "sign in", "my account", "a contact" or, with two or three figures, "a team". Use the plain ${L.icon('user', 'user icon')} for a person, ${L.icon('user-circle', 'user-circle')} for the account menu and default avatar, and ${L.icon('users', 'users')} for groups. You can download all of them free from with icons as SVG or PNG, in ${N_STYLES} styles, under the MIT licence with no attribution and no sign-up.</span>`)}
${p(`That is the short answer. The longer one is about picking the right variant for each job, keeping your default figure neutral, and knowing when to drop the icon for a real photo. Everything below uses the real icons from our ${L.page('categories/users.html', 'users category')} and ${L.page('categories/avatars.html', 'avatars category')}, so every tile links to a page where you can copy or download it.`)}

${h2('What does a user icon mean?')}
${p('People read a lone figure as "a person", and then fill in the rest from where it sits. In the top-right corner of a website it means your account. Next to a text box it means "type your username". In a sidebar it often means contacts or members. That flexibility is why the user icon is everywhere, and also why it can confuse: the same picture can stand for three different things on one screen.')}
${p(`Nielsen Norman Group’s research on icon usability makes the general point well: very few icons are understood without a label, and a text label next to the icon removes the guesswork. A person icon is better known than most, but "sign in" versus "account" versus "contacts" still needs words. Our ${L.post('choosing-the-right-icon', 'guide to choosing the right icon')} covers this for other common mix-ups.`)}
${iconGrid(['user', 'user-circle', 'user-round', 'users', 'users-round', 'person-standing', 'contact-round', 'id-card'], 'line', 'The core people icons in line style: user, user-circle, user-round, users, users-round, person-standing, contact-round and id-card.')}

${h2('User vs profile vs account vs avatar icon: what is the difference?')}
${p('These words get used as if they were the same, and search engines treat them that way too. In practice each one points to a slightly different picture and job:')}
${table(['Icon', 'What people call it', 'Best used for'], [
  [cell('user', 'user'), 'user icon, person icon', 'A person in general, sign-in fields, "assigned to", author.'],
  [cell('user-circle', 'user-circle'), 'profile icon, account icon', 'The account menu in the header, "my profile", the default avatar placeholder.'],
  [cell('avatar-person', 'avatar-person'), 'avatar icon, profile picture', 'A friendly placeholder picture where a photo would go, comment threads, demo data.'],
  [cell('users', 'users'), 'people icon, group icon, team icon', 'Teams, members, groups, shared workspaces, "people" sections.'],
  [cell('address-book', 'address-book'), 'contacts icon', 'A contacts list or address book (clearer than a crowd).'],
  [cell('id-card', 'id-card'), 'ID icon, member card', 'Identity checks, membership, badges, "personal details" forms.'],
  [cell('user-cog', 'user-cog'), 'account settings icon', 'Profile and account settings, admin of a user.'],
  [cell('log-in', 'log-in'), 'sign-in icon', 'The sign-in action itself, next to the words "Sign in".'],
], 'Which person icon for which job. Names link to each icon page.')}
${p(`The search on ${L.icons('with icons')} understands all of these everyday words. Type "profile", "account", "pfp", "member" or "people" and you land on the right figure.`)}

${h2('Which icon should I use for sign in, account menu, contacts and teams?')}
${ul([
  `<strong>Sign in button:</strong> the words "Sign in" plus ${L.icon('log-in')} or the plain ${L.icon('user')}. Once someone is signed in, swap it for their photo or initials.`,
  `<strong>Account menu (top corner):</strong> ${L.icon('user-circle')} while signed out or with no photo. It is the convention people expect in that spot.`,
  `<strong>Username field:</strong> a small ${L.icon('user')} inside the field, purely decorative, with a real visible label above it.`,
  `<strong>Contacts:</strong> ${L.icon('address-book')} or ${L.icon('contact-round')} for the list, ${L.icon('user')} for a single contact row.`,
  `<strong>Teams and members:</strong> ${L.icon('users')}, and ${L.icon('users-plus')} for "invite people".`,
  `<strong>Account settings:</strong> ${L.icon('user-cog')}, so it does not get confused with app-wide settings (a plain gear).`,
])}

${art('m-user-icons-app-screen', 'One screen, five different jobs. Because each icon has its own job, nobody has to guess which little person does what.', { brief: 'An app screen annotated with where each user icon belongs' })}

${h2('Which icons mean add user, remove user and verified user?')}
${p('A small badge on the figure turns it into an action. These badges are close to universal, so they work across products:')}
${iconGrid(['user-plus', 'user-minus', 'user-x', 'user-check', 'user-search', 'user-pen', 'user-lock', 'user-star', 'user-clock', 'user-heart', 'user-key', 'users-x'], 'duo', 'Badged user icons: add, remove, block or delete, verified, find, edit, locked, favourite, pending, follow, access, and remove a group.')}
${ul([
  '<strong>Plus:</strong> add a person, invite, follow, "new contact".',
  '<strong>Minus:</strong> remove from a group or list, without deleting the account.',
  '<strong>X:</strong> delete, block or decline. Pair it with a confirmation, because people tap it by mistake.',
  '<strong>Check:</strong> verified, approved or "joined". Not the same as "online", which is usually a small green dot.',
  '<strong>Clock:</strong> invite pending, waiting for approval.',
])}
${callout('tip', `Keep badges in the same corner for every variant (we put them bottom right), and use the same style for all of them. Mixing a line ${L.icon('user-plus')} with a filled user-minus looks like two different products.`)}

${h2('What makes a good default avatar placeholder?')}
${p('The default avatar is the picture someone sees before they upload a photo, and often the one everyone else sees forever. It should say "no photo yet" and nothing more. That means:')}
${ul([
  '<strong>Neutral shape.</strong> A head and shoulders, no hair, no clothes, no gender cues. A tie or a long fringe on a placeholder makes a guess about someone you know nothing about.',
  '<strong>Calm colour.</strong> A soft grey or a light brand tint, so it does not compete with real photos next to it.',
  '<strong>Same frame as photos.</strong> If photos are round, the placeholder is round, at the same size, so lists line up.',
  '<strong>Easy to replace.</strong> Make "add a photo" one click from the placeholder itself.',
])}
${iconGrid(['avatar-person', 'avatar-person-glasses', 'avatar-person-headphones', 'avatar-person-wheelchair', 'avatar-woman-hijab', 'avatar-man-turban', 'avatar-woman-braids', 'avatar-man-afro', 'avatar-older-woman', 'avatar-older-man', 'avatar-cat', 'avatar-robot'], 'kawaii', 'Avatars people can choose themselves, in Kawaii style: neutral figures, different headwear, hair and ages, a wheelchair user, and a cat and a robot for people who would rather not be a person at all.')}
${p(`Our ${L.page('categories/avatars.html', 'avatars category')} has neutral figures alongside people with different hair, headwear and ages, plus animals, monsters and a robot. Offer them as a choice, never as an automatic guess from someone’s name. Skin tone can follow the user’s pick too, because the multi-colour styles take palettes.`)}

${h2('How do I keep person icons inclusive and neutral?')}
${doDont(
  '<p>Use a neutral figure for generic people, groups and placeholders. Offer a wide range of avatars when people choose their own. Show mixed groups in illustrations. Let people pick or skip, and respect that choice everywhere.</p>',
  '<p>Default to a man in a tie for "user" and a woman for "support". Guess gender from a first name. Use pink and blue to mean women and men. Make the only "team" picture three identical men.</p>',
)}
${p(`Gender icons for forms are a separate question: if you really need to ask, a text list with an open option works better than pictures. Our ${L.post('accessible-icons', 'accessible icons guide')} has more on contrast, labels and colour.`)}

${h2('When should I use a photo or initials instead of a user icon?')}
${p('As soon as you know who the person is. A generic figure is perfect for "nobody yet", for actions and for navigation. It is weak at telling people apart: a comment thread where every author is the same grey figure is hard to scan.')}
${table(['Option', 'Tells people apart', 'Works with no upload', 'Best for'], [
  ['Real photo', yes('Best'), no('Needs an upload'), 'Profiles, team pages, chats, anything personal.'],
  ['Initials on a colour', yes('Good'), yes('Yes, from the name'), 'Lists, comments and mentions when there is no photo.'],
  ['Chosen avatar icon', meh('Somewhat'), yes('Yes'), 'Games, kids’ apps, communities, people who prefer privacy.'],
  ['Generic user icon', no('No'), yes('Yes'), 'Signed-out state, placeholders, actions, navigation.'],
], 'Photo, initials or icon: what each one is good at.')}
${p('A common, sensible fallback chain: show the photo if there is one, else initials on a colour picked from the user’s ID (so it stays the same), else the neutral user-circle.')}
${art('m-user-icons-fallback-chain', 'The same circle, three cases: photo first, then initials, then the neutral placeholder. The avatar with braids stands in for a real photo here.', { brief: 'Photo, then initials, then neutral user-circle placeholder' })}

${h2('What size should a user icon be?')}
${p(`Use the same size as the other icons around it: 16 to 20 px inline with text, 24 px in toolbars and headers, 32 to 48 px for placeholders in lists and cards. Avatars on a profile page can go much bigger, and that is where the creative styles shine. Our ${L.post('icon-sizes-guide', 'icon sizes guide')} explains the full ramp.`)}
${sizeRamp(['user', 'user-circle', 'users'], [16, 20, 24, 32, 48], 'line', 'user, user-circle and users at 16, 20, 24, 32 and 48 px. Below 20 px the group icon gets busy: use the single figure there.')}
${p(`If the icon is a button on its own (an account button with no visible text), give it a tap area of at least 24 by 24 CSS pixels (the WCAG 2.2 minimum) and a name screen readers can say, such as "Account". If the icon sits next to its text label, mark the icon as decorative so the label is not read twice. The ${L.post('icon-button-size-and-labels', 'icon button guide')} shows both.`)}

${h2('Which style of user icon should I pick?')}
${p(`For the interface itself, use ${L.style('line')} for the resting state and ${L.style('solid')} for the active one (the selected "Profile" tab, for example). For onboarding screens, empty states and slides, a richer style adds warmth. Every icon comes in all ${N_STYLES} styles, ${N_SVGS} SVGs in total, so the user icon in your app and the one on your launch slide can match.`)}
${styleRow('user-circle', `The ${L.icon('user-circle')} icon across styles. Same drawing, same meaning, different mood.`, { styles: ['line', 'solid', 'duo', 'gloss', 'clay', 'glass', 'kawaii', 'sticker'] })}

${h2('Where can I get a free user icon?')}
${p(`Every user, people and avatar icon in with icons is free under the MIT licence: use it in apps, websites, slides and products you sell, with no credit line and no account. Each icon page has Copy image, PNG download (pick the size and colour), SVG download and Copy SVG code, and developers can install the React, Vue, Svelte, Angular or web component packages. The ${L.guide('html', 'HTML guide')} shows the quickest way onto a web page.`)}
${p(`Other good free sources, honestly: Lucide (ISC licence), Heroicons (MIT), Tabler Icons (MIT), Phosphor (MIT) and Google’s Material Symbols (Apache 2.0) all include solid user and people icons. Pick one set and stay with it, so your user icon matches the rest of your interface. Our ${L.post('best-free-icon-libraries', 'best free icon libraries')} post compares them.`)}
${cta('Get the user icon free', `Browse the ${N_ICONS} free icons, or go straight to the users and avatars categories. SVG and PNG in ${N_STYLES} styles, MIT licensed, no sign-up, no credit needed.`, ['user', 'user-circle', 'users', 'user-plus', 'avatar-person', 'id-card'])}
${p(`Go straight to the ${L.page('categories/users.html', 'users icons')} or the ${L.page('categories/avatars.html', 'avatar icons')}.`)}
`,
}
