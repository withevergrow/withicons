import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// An A4 worksheet seen from above: a header band with a duo microscope, "Science: Plants" and Name / Date lines, then three
// numbered questions with small instruction icons (write, read, think) and answer lines, and a kawaii star in the corner.
const SW = 610, SH = 862, SX = 495, SY = 69
const QS = [['pencil', 'Write', 'Name the parts of a plant.'], ['book-open', 'Read', 'Read page 12 about roots.'], ['lightbulb', 'Think', 'Why do plants need light?']]
const lines = n => Array.from({ length: n }, () => '<i></i>').join('')

export default {
  alt: 'A printed science worksheet with a microscope icon in the header, the title Science: Plants, Name and Date lines, three questions each marked with a small pencil, book or lightbulb icon and answer lines, and a cute star sticker in the corner',
  bg: `radial-gradient(${rgba(INK, 0.08)} 2px, transparent 2.5px) 0 0 / 34px 34px, linear-gradient(160deg, #EFF7F3, #E2F0E9)`,
  art: () => [
    at(`<div class="ws">
      <div class="ws-head"><span class="ws-ic">${icon('microscope', 'duo', 92, C.duo.text)}</span><div><b>Science: Plants</b><div class="ws-nd"><span>Name</span><i></i><span>Date</span><i></i></div></div></div>
      ${QS.map(([n, tag, q], k) => `<div class="ws-q"><span class="ws-qi">${icon(n, 'line', 40, INK)}<em>${tag}</em></span><div><p><strong>${k + 1}.</strong> ${q}</p><div class="ws-l">${lines(2)}</div></div></div>`).join('')}
    </div>`, { x: SX, y: SY, w: SW, h: SH }),
    at(icon('star', 'kawaii', 150), { x: SX + SW - 110, y: SY + SH - 150, rot: 12 }),
  ].join(''),
  css: `
.ws { box-sizing: border-box; height: 100%; padding: 46px 48px; background: #fff; border-radius: 8px; box-shadow: 0 2px 0 rgba(17,19,24,.05), 0 50px 90px -40px rgba(20,70,50,.45); font-family: var(--font-display); color: ${INK}; }
.ws-head { display: flex; gap: 24px; align-items: center; padding-bottom: 28px; border-bottom: 3px solid ${rgba(INK, 0.12)}; }
.ws-ic { flex: none; width: 128px; height: 128px; border-radius: 28px; background: ${C.duo.soft}; display: grid; place-items: center; }
.ws-head b { font: 800 44px/1 var(--font-display); letter-spacing: -.03em; }
.ws-nd { display: flex; align-items: flex-end; gap: 10px; margin-top: 22px; font: 600 22px/1 var(--font-display); color: #5A606D; }
.ws-nd i { flex: 1; min-width: 90px; border-bottom: 2.5px solid ${rgba(INK, 0.3)}; }
.ws-q { display: flex; gap: 22px; margin-top: 36px; }
.ws-qi { flex: none; width: 84px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.ws-qi em { font: 700 18px/1 var(--font-display); font-style: normal; color: #5A606D; }
.ws-q > div { flex: 1; }
.ws-q p { margin: 6px 0 0; font: 600 28px/1.25 var(--font-display); }
.ws-l i { display: block; height: 46px; border-bottom: 2.5px dashed ${rgba(INK, 0.22)}; }
`,
}
