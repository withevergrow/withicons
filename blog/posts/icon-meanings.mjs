import { p, h2, h3, ul, icon, iconGrid, styleRow, table, callout, doDont, cta, art, swapGrid, L, N_ICONS, N_STYLES } from '../lib/blocks.mjs'

// one dictionary row: the icon (linked to its page), what it means, when not to use it
const row = (name, label, means, avoid) => [`${icon(name, 'line', 26)} ${L.icon(name, `<strong>${label}</strong>`)}`, means, avoid]
const COLS = ['Icon', 'What it means', 'Don’t use it for']

export default {
  slug: 'icon-meanings',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-icon-meanings',
  stickers: [['help-circle', 'duo'], ['menu', 'sticker'], ['share-2', 'gloss']],
  title: 'Icon meanings: 63 common icons and what they mean',
  cardTitle: 'Common icons and their meanings',
  h1: 'Common icons and their <em>meanings</em>: a visual dictionary',
  dek: 'Three lines, three dots, a gear, a box with an arrow: here is what the icons on your phone, computer and favourite apps actually mean, grouped by job, with the mix-ups explained.',
  description: 'What does this icon mean? A visual dictionary of 63 common app and computer icons (menu, share, gear, eye, cloud and more), with mix-ups explained.',
  keywords: ['icon meanings', 'common icons and their meanings', 'what does this icon mean', 'computer icons and meanings', 'app icon symbols meaning', 'three dots icon meaning', 'three lines icon meaning', 'share icon meaning'],
  about: ['Icon (computing)', 'User interface', 'Pictogram', 'Iconography'],
  related: ['menu-icons', 'arrow-icons', 'user-icons'],
  tldr: [
    '<strong>Three lines</strong> (the “hamburger”) open the main menu; <strong>three dots</strong> open “more actions” for the thing next to them.',
    '<strong>A gear</strong> means settings for the whole app or account; <strong>sliders</strong> mean adjust what you see now; <strong>a funnel</strong> means filter a list.',
    '<strong>Share has two common shapes:</strong> a box with an arrow pointing up (Apple) and three connected dots (Android and much of the web). Both mean “send this somewhere else”.',
    '<strong>Heart</strong> usually means like, <strong>star</strong> means rate or favourite, <strong>bookmark</strong> means save for later. <strong>An eye</strong> shows something, <strong>an eye with a line</strong> hides it.',
    `Every icon below links to its free page on with icons (MIT, no attribution), where you can copy it or download it as SVG or PNG in ${N_STYLES} styles.`,
  ],
  faq: [
    { q: 'What do the three dots mean on an app?', a: 'Three dots (horizontal or vertical) open a “more” or overflow menu: extra actions for the item they sit next to, such as rename, report or delete. Vertical dots are common on Android and in Google apps; horizontal dots are common on iPhone and the web. They do the same job.' },
    { q: 'What does the icon with three lines mean?', a: 'Three stacked lines, often called the hamburger icon, open the main navigation menu of an app or website. On a phone it usually slides a menu in from the side. It is different from three dots, which show more actions for one item.' },
    { q: 'What does the box with an arrow pointing up mean?', a: 'It is the share icon on iPhone, iPad and Mac. Tap it to send the current page, photo or file to another app, a person, or actions like Print and Copy. On Android and many websites, three dots joined by lines do the same job.' },
    { q: 'What does an eye with a line through it mean?', a: 'It means hidden. Next to a password field it shows that the password is hidden and lets you reveal it; on a layer, file or post it often means the item is hidden from view or from other people.' },
    { q: 'What does the circle with a line at the top mean?', a: 'That is the power symbol. It comes from the binary digits 1 (on) and 0 (off), and the version with the line breaking the circle is the international symbol for standby or power on and off, used on computers, phones and appliances.' },
    { q: 'Why is the save icon a floppy disk?', a: 'Early desktop software saved files to floppy disks, so the disk became the picture for save. Few people use floppies today, but the icon is so widely learned that it still reads as “save”. Many apps now save automatically and show “Saved” instead.' },
  ],
  sources: [
    { title: 'Nielsen Norman Group: Icon Usability (few icons are universally recognised), checked Nov 2026', url: 'https://www.nngroup.com/articles/icon-usability/' },
    { title: 'Nielsen Norman Group: Hamburger Menus and Hidden Navigation Hurt UX Metrics (2016), checked Nov 2026', url: 'https://www.nngroup.com/articles/hamburger-menus/' },
    { title: 'Share icon (Wikipedia), checked Nov 2026', url: 'https://en.wikipedia.org/wiki/Share_icon' },
    { title: 'Slate: Twitter’s favorite button is now the like button, and the star is a heart (November 2015), checked Nov 2026', url: 'https://slate.com/technology/2015/11/twitter-favorite-button-is-now-the-like-button-and-the-star-is-a-heart.html' },
    { title: 'Power symbol (Wikipedia; IEC 60417 and IEEE 1621)', url: 'https://en.wikipedia.org/wiki/Power_symbol' },
    { title: 'Hamburger button (Wikipedia; Norm Cox, Xerox Star)', url: 'https://en.wikipedia.org/wiki/Hamburger_button' },
    { title: 'W3C: Understanding SC 1.1.1 Non-text Content (icons need a text alternative)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html' },
  ],
  body: () => `
${p(`<span class="lede">Most interface icons follow a small shared vocabulary: three lines open the main menu, three dots show more actions, a gear opens settings, a magnifying glass searches, and a box with an arrow (or three joined dots) shares. Below are 63 of the most common app and computer icons, grouped by the job they do, each with what it means and when not to use it. Every icon here is a free ${L.icons('with icons')} icon (MIT licence, no attribution), so you can also copy or download any of them.</span>`)}
${p(`Usability researchers at Nielsen Norman Group found that only a handful of icons, such as home, print and the magnifying glass for search, are close to universally understood. Everything else is learned, so this dictionary gives the meaning most people will expect.`)}
${iconGrid(['menu', 'more-horizontal', 'settings', 'search', 'share-2', 'share', 'heart', 'star', 'bookmark', 'eye-off', 'power', 'bluetooth'], 'line', 'The icons people ask about most. Each tile links to its icon page.')}

${art('m-icon-meanings-phone-labelled', 'Eleven icons on one everyday screen, and what each one tells you before you tap it.', { brief: 'A phone screen with its icons labelled by meaning' })}

${h2('What do navigation icons mean?')}
${p(`Navigation icons move you around: home, back, into a menu or out of a screen. All of them are in the ${L.page('categories/navigation.html', 'navigation category')}.`)}
${table(COLS, [
  row('home', 'Home (house)', 'Go to the start page or main screen of the app or site.', 'A street address (use a map pin).'),
  row('menu', 'Menu (three lines)', 'Open the main navigation, usually a panel that slides in. Nicknamed the “hamburger”.', 'Actions on one item (use three dots).'),
  row('more-horizontal', 'More (three dots)', 'Open an overflow menu of extra actions for the item next to it (the ellipsis or “meatball”).', 'The main site menu.'),
  row('more-vertical', 'More (vertical dots)', 'The same overflow menu, stacked; common on Android (the “kebab”).', 'Dragging to reorder (that is a grip handle).'),
  row('search', 'Search (magnifying glass)', 'Find something by typing words.', 'Zooming in (use zoom-in, a glass with a plus).'),
  row('arrow-left', 'Back (arrow left)', 'Return to the previous screen.', 'Undo an edit (use undo, a curved arrow).'),
  row('close', 'Close (X)', 'Close this window, dialog, tab or banner. Nothing is deleted.', 'Delete (use trash) or “wrong answer” without a label.'),
  row('chevron-down', 'Expand (chevron)', 'Open a dropdown or show hidden content below.', 'Download (use the arrow into a tray).'),
  row('external-link', 'Open externally (arrow leaving a box)', 'The link opens in a new tab, window or another app.', 'Sharing (use a share icon).'),
  row('map-pin', 'Location (pin)', 'A place on a map, an address, “you are here”.', 'Pinning an item to the top of a list (use a push pin).'),
], 'Navigation icons and their meanings.')}

${h2('What do action icons mean?')}
${p(`Action icons change what you are working on: add, edit, copy, send or remove. Most live in the ${L.page('categories/actions.html', 'actions category')}.`)}
${table(COLS, [
  row('plus', 'Add (plus)', 'Create something new or add an item.', 'Zooming in or “more information”.'),
  row('edit', 'Edit (pencil on a square)', 'Change this item: rename, rewrite, update.', 'Drawing tools (use the pencil alone).'),
  row('pencil', 'Pencil', 'Write, draw or annotate; often a shortcut for edit.', 'A school or stationery category (it will read as “edit”).'),
  row('trash', 'Delete (bin)', 'Remove the item; many apps keep it in a bin first.', 'Closing a window (use X).'),
  row('copy', 'Copy (two sheets)', 'Copy the text or item to the clipboard, or duplicate it.', 'Paste.'),
  row('paste', 'Paste (clipboard with a page)', 'Insert what you copied.', 'Copy, or a checklist.'),
  row('save', 'Save (floppy disk)', 'Keep your changes in this file or app.', 'Download a copy to your device.'),
  row('download', 'Download (arrow into a tray)', 'Put a copy of this file on your device.', 'Save changes, or import.'),
  row('upload', 'Upload (arrow out of a tray)', 'Send a file from your device to the app or cloud.', 'Share with people (that is share).'),
  row('share', 'Share (three joined dots)', 'Send this to people or other apps. Common on Android and the web.', 'Network diagrams or “connections” without a label.'),
  row('share-2', 'Share (box with arrow up)', 'The system share sheet on iPhone, iPad and Mac.', 'Upload or export to a file.'),
  row('refresh', 'Refresh (circular arrows)', 'Reload the content, retry, or sync again.', 'Undo, or repeat a song (use repeat).'),
  row('undo', 'Undo (curved arrow)', 'Reverse your last change.', 'Going back a page.'),
  row('filter', 'Filter (funnel)', 'Show only items that match some conditions.', 'Settings.'),
  row('sort', 'Sort (arrow and bars)', 'Change the order of a list: newest, A to Z, price.', 'Filtering.'),
  row('link', 'Link (chain)', 'Copy or insert a web link, or show that two things are connected.', 'Attachments (use a paperclip).'),
  row('send', 'Send (paper plane)', 'Send this message or email now.', 'Share a page (use share).'),
  row('printer', 'Print (printer)', 'Print or open print options.', 'Fax or scan without a label.'),
], 'Action icons and their meanings.')}

${h2('What do status and alert icons mean?')}
${p(`Status icons say how things are going: fine, worth knowing, risky or broken. Shape carries the meaning; colour helps, but never rely on it alone. More in our ${L.post('accessible-icons', 'accessible icons guide')}.`)}
${table(COLS, [
  row('check-circle', 'Success (tick in a circle)', 'Done, saved, correct, completed.', 'A neutral checkbox (use a square box).'),
  row('info-circle', 'Info (i in a circle)', 'More information or a neutral note. Nothing is wrong.', 'Warnings.'),
  row('alert-triangle', 'Warning (triangle with !)', 'Be careful: something may go wrong or needs your attention.', 'Errors that already happened (use the circle).'),
  row('alert-circle', 'Error (circle with !)', 'Something went wrong, or a required field is missing.', 'Tips or helpful extras.'),
  row('help-circle', 'Help (question mark)', 'Help, an explanation or a support page.', 'Unknown status in a table without a label.'),
  row('x-circle', 'Failed (X in a circle)', 'Failed, cancelled, not allowed, or clear this field.', 'Closing a window.'),
  row('loader', 'Loading (spinner)', 'Wait: something is in progress.', 'Refresh (people will click it and wait).'),
  row('bell', 'Notifications (bell)', 'Alerts and updates; a dot or number on it means new ones.', 'Messages you need to answer (use inbox or chat).'),
  row('bell-off', 'Muted (bell with a line)', 'Notifications are turned off.', 'Deleting notifications.'),
], 'Status and alert icons and their meanings.')}

${h2('What do people, favourite and settings icons mean?')}
${table(COLS, [
  row('user', 'User (person)', 'Your account, profile or sign-in.', 'A group or team (use users).'),
  row('users', 'Users (two people)', 'A group, team, members, contacts.', 'One person’s profile.'),
  row('log-out', 'Log out (arrow leaving a door)', 'Sign out of the account.', 'Exit full screen or close a window.'),
  row('settings', 'Settings (gear)', 'Settings for the whole app, device or account. Also called a cog.', 'Filtering or adjusting a single view.'),
  row('sliders', 'Adjust (sliders)', 'Fine-tune what you see now: display options, filters, audio levels.', 'Account settings.'),
  row('heart', 'Like (heart)', 'I like or love this; sometimes a favourites list.', 'Health or medical content without a label.'),
  row('star', 'Favourite or rate (star)', 'Rate it, or add it to favourites or starred items.', 'Likes, if you already use hearts.'),
  row('bookmark', 'Bookmark (ribbon)', 'Save this to come back to later.', 'Tags or labels (use a tag).'),
  row('thumbs-up', 'Thumbs up', 'Approve, agree, “this was helpful”.', 'Global audiences without a label: it is rude in a few places.'),
], 'People, favourite and settings icons and their meanings.')}

${h2('What do security and privacy icons mean?')}
${table(COLS, [
  row('lock', 'Locked (padlock)', 'Secure, private, encrypted, or you need permission.', 'Paid content without a label (people will read “broken”).'),
  row('unlock', 'Unlocked (open padlock)', 'Unlocked, editable, or open to others.', 'Decoration.'),
  row('eye', 'Show (eye)', 'Visible, show password, preview, or number of views.', 'Spying or tracking.'),
  row('eye-off', 'Hide (eye with a line)', 'Hidden, hide password, not visible to others.', 'Blocked or banned.'),
  row('key', 'Key', 'Passwords, passkeys, API keys, access.', 'Locking something (use lock).'),
  row('shield-check', 'Protected (shield with tick)', 'Secured, verified, protected by a security feature.', 'Insurance claims without a label.'),
  row('fingerprint', 'Fingerprint', 'Sign in or confirm with your fingerprint or biometrics.', 'Identity in general.'),
], 'Security and privacy icons and their meanings.')}
${p('Many icons come in on and off pairs. The usual pattern: a line through the icon means off, hidden or muted, and the padlock simply opens.')}
${swapGrid([['eye', 'eye-off'], ['bell', 'bell-off'], ['lock', 'unlock'], ['wifi', 'wifi-off']], 'line', 'Tap a tile to switch it, tap again to switch back: show and hide, alerts on and muted, locked and unlocked, online and offline.')}

${h2('What do device and connection icons mean?')}
${p(`These are the computer icons you see in status bars and system menus. Find them in the ${L.page('categories/devices.html', 'devices category')}.`)}
${table(COLS, [
  row('wifi', 'Wi-Fi (fan of arcs)', 'Wireless network; more filled arcs mean a stronger signal.', 'Mobile data (that is bars or 4G/5G).'),
  row('wifi-off', 'No Wi-Fi', 'Disconnected from the network or offline.', 'Airplane mode.'),
  row('bluetooth', 'Bluetooth (angular B)', 'Bluetooth on, or pair a headset, speaker or keyboard.', 'Other wireless links: it is the Bluetooth SIG’s trademark.'),
  row('battery', 'Battery', 'Battery level; a bolt means charging.', 'Energy saving modes without a label.'),
  row('battery-low', 'Low battery', 'Charge soon.', 'Low signal.'),
  row('cloud', 'Cloud', 'Stored online, synced, or the weather.', 'Upload (use cloud-upload, a cloud with an arrow).'),
  row('cloud-off', 'Cloud off', 'Not synced, offline, sync is paused.', 'Bad weather.'),
  row('laptop', 'Laptop', 'A computer or desktop app, “this device”.', 'A phone or tablet.'),
  row('power', 'Power (circle broken by a line)', 'Turn on or off, shut down, standby.', 'Log out of an account.'),
  row('volume-off', 'Muted (speaker with a cross)', 'Sound is off.', 'Microphone muted (use a microphone with a line).'),
], 'Device and connection icons and their meanings.')}
${p('Two facts people often ask about: the power symbol comes from binary: a line for 1 (on) and a circle for 0 (off), standardised internationally in IEC 60417, and the three-line menu icon dates back to the Xerox Star workstation around 1981, where designer Norm Cox drew it as a simple list.')}

${h2('Which icons get confused most?')}
${p(`A few pairs trip everyone up, even big apps. Here are the short answers; our ${L.post('choosing-the-right-icon', 'guide to choosing the right icon')} goes deeper.`)}
${art('m-icon-meanings-look-alikes', 'The heart, star and bookmark look like neighbours but do different jobs. The two share icons look different but do the same one.', { brief: 'Heart, star, bookmark and the two share icons side by side with short meanings' })}
${h3('Heart vs star vs bookmark')}
${p('A heart says “I like this”, a star says “rate it” or “add to favourites”, and a bookmark says “save it for later”. They swap meanings between apps: in November 2015 Twitter replaced its star “favourite” with a heart “like”, and many users complained.')}
${iconGrid(['heart', 'star', 'bookmark', 'thumbs-up'], 'solid', 'Like, favourite or rate, save for later, approve. In Solid, the style many apps use for the “on” state.')}
${h3('The two share icons')}
${p(`There is no single standard share icon. Apple uses a box with an arrow pointing up; Android and many websites use three joined dots. People look for their own phone’s version, so for a mixed audience, write “Share” next to it. with icons has both: ${L.icon('share-2', 'the box-and-arrow share')} and ${L.icon('share', 'the three-dot share')}.`)}
${iconGrid(['share-2', 'share', 'upload', 'external-link', 'send'], 'line', 'Two share icons, then upload, open externally and send: similar arrows, different jobs.')}
${h3('The floppy disk for save')}
${p('Plenty of people have never used a floppy disk, yet the icon still reads as “save” because software taught it for decades. If your app saves automatically, skip the button and show “Saved” instead. And keep save (changes here) apart from download (a copy on your device).')}
${doDont(
  '<p>Use the shape most people already know, keep one meaning per icon across your whole product, and add a text label or tooltip whenever there is room.</p>',
  '<p>Invent a clever new symbol for a common action, use the same icon for two jobs, or rely on colour alone to say “error” or “success”.</p>',
)}

${h2('Do icons mean the same thing everywhere?')}
${p('Mostly, but not always. A thumbs-up is rude in a few places, a tick can mean “wrong” in some school systems, and iPhone and Android draw share and more differently. The safe habit: pair icons with words. A label removes the guesswork for everyone, including screen reader users, who hear the icon’s name instead of seeing it.')}
${callout('tip', `<p>Using icons in a website or app? Give every icon-only button an accessible name (for example <code>aria-label="Share"</code>), so screen readers say what it does. Our ${L.post('icon-button-size-and-labels', 'icon button size and labels guide')} shows the details.</p>`)}

${h2('Where can I get these icons for free?')}
${p(`Every icon here has its own page on with icons: copy it as an image, download a PNG in any colour and size, download the SVG, or copy the code. Each comes in ${N_STYLES} matching styles, from the plain ${L.style('line')} used above to ${L.style('solid')} for selected states and playful looks for slides. Want to drop them into a deck? The ${L.guide('powerpoint', 'PowerPoint guide')} and ${L.guide('google-slides', 'Google Slides guide')} show how in a few clicks.`)}
${styleRow('settings', `The ${L.icon('settings')} gear in six styles. The meaning stays; only the look changes.`, { styles: ['line', 'solid', 'duo', 'gloss', 'kawaii', 'sticker'] })}
${cta('Find the icon you need', `${N_ICONS} free icons in ${N_STYLES} styles, searchable by everyday words (“bin” finds trash, “gear” finds settings). MIT licensed, no credit, no sign-up.`, ['menu', 'share-2', 'settings', 'eye-off', 'bell', 'heart'])}
`,
}
