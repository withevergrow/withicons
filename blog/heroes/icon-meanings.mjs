import { at, tile, icon, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork: an open dictionary lying on a warm desk colour. Each page lists icon "entries": a real with icons glyph,
// a bold headword and a dotted rule (the definition is the reader's job, so no long text). A highlighter swipe marks the
// "Share" entry, and a big duo help-circle floats above like a thought.
const D = C.duo
const entry = (name, word, hi = false) => `<div class="dc-e${hi ? ' is-hi' : ''}">${icon(name, 'line', 54, INK)}<b>${word}</b><i></i></div>`
const LEFT = [['menu', 'Menu'], ['more-horizontal', 'More'], ['settings', 'Settings'], ['search', 'Search'], ['bell', 'Alerts']]
const RIGHT = [['share-2', 'Share', true], ['bookmark', 'Save'], ['eye-off', 'Hidden'], ['power', 'Power'], ['trash', 'Delete']]

export default {
  alt: 'Artwork of an open dictionary whose entries are with icons: menu, more, settings, search and alerts on the left page, share (highlighted), save, hidden, power and delete on the right, with a large question mark icon, a heart and a star floating beside it',
  bg: `radial-gradient(60% 60% at 58% 42%, #FFF8EC 0%, transparent 70%), linear-gradient(160deg, #FFE7C2 0%, #F8D3A6 100%)`,
  art: () => [
    at(`<div class="dc"><div class="dc-p dc-p--l">${LEFT.map(e => entry(...e)).join('')}</div><div class="dc-p dc-p--r">${RIGHT.map(e => entry(...e)).join('')}</div></div>`, { x: 700, y: 190, rot: -3 }),
    at(`<div class="dc-q">${icon('help-circle', 'duo', 220, D.text)}</div>`, { x: 430, y: 240, rot: -8 }),
    tile('heart', 'solid', { x: 220, y: 170, size: 120, tone: 'card', rot: -10 }),
    tile('star', 'solid', { x: 250, y: 440, size: 104, tone: 'soft', rot: 8 }),
    at(`<span class="dc-tab">${icon('book-open', 'solid', 40, '#fff')}</span>`, { x: 1330, y: 150, rot: 6 }),
  ].join(''),
  css: `
.dc { display: flex; filter: drop-shadow(0 40px 40px rgba(120,60,10,.35)); }
.dc-p { position: relative; width: 340px; height: 580px; box-sizing: border-box; padding: 54px 34px; background: #FFFDF8; display: flex; flex-direction: column; gap: 26px; }
.dc-p--l { border-radius: 26px 6px 6px 26px; background: linear-gradient(90deg, #FFFDF8 80%, #EFE7D8 100%); }
.dc-p--r { border-radius: 6px 26px 26px 6px; background: linear-gradient(270deg, #FFFDF8 80%, #EFE7D8 100%); }
.dc-h { font: 700 22px/1 var(--font-mono); color: ${rgba(INK, 0.45)}; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 6px; }
.dc-e { position: relative; display: grid; grid-template-columns: 54px 1fr; grid-template-rows: auto 14px; column-gap: 18px; align-items: center; }
.dc-e b { font: 800 40px/1 var(--font-display); color: ${INK}; letter-spacing: -.03em; }
.dc-e i { grid-column: 2; border-bottom: 4px dotted ${rgba(INK, 0.22)}; }
.dc-e.is-hi::before { content: ''; position: absolute; left: -14px; right: 34px; top: -8px; height: 72px; border-radius: 10px; background: ${rgba('#FFD23F', 0.75)}; rotate: -1.5deg; z-index: -1; }
.dc-e.is-hi { isolation: isolate; }
.dc-q { filter: drop-shadow(0 24px 24px rgba(120,60,10,.28)); }
.dc-tab { display: grid; place-items: center; width: 80px; height: 110px; border-radius: 0 0 16px 16px; background: ${D.c}; }
`,
}
