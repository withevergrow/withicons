import { p, h2, ul, icon, iconGrid, motionGrid, art, styleRow, sizeRamp, table, callout, steps, doDont, cta, L, N_ICONS, N_STYLES, N_SVGS } from '../lib/blocks.mjs'

const sym = (name, label) => `${icon(name, 'duo', 30)} <strong>${label}</strong>`

export default {
  slug: 'weather-icons',
  category: 'basics',
  date: '2026-12-23',
  hero: 'h-weather-icons',
  stickers: [['cloud-sun', 'soft3d'], ['snowflake', 'sticker'], ['cloud-lightning', 'clay']],
  title: 'Weather icons: what every forecast symbol means (free SVG set)',
  cardTitle: 'Weather icons, explained',
  h1: 'Weather icons: what every <em>forecast symbol</em> means',
  dek: 'Sun, cloud, drizzle, showers, sleet, fog: a friendly visual key to the weather symbols you see in apps and on the news, plus how to pick and use free weather icons for your own forecast, widget or slide.',
  description: 'A visual key to weather icons: what sun, cloud, rain, drizzle, showers, snow, sleet, fog, wind and storm symbols mean, day and night versions, and a free SVG set.',
  keywords: ['weather icons', 'weather icon meanings', 'weather symbols', 'free weather icons', 'weather app icons', 'weather icons svg', 'forecast symbols', 'partly cloudy icon', 'weather symbols meaning'],
  about: ['Weather forecasting', 'Weather symbol', 'Icon', 'Pictogram'],
  related: ['choosing-the-right-icon', 'icons-in-presentations', 'dark-mode-icons'],
  tldr: [
    '<strong>Weather icons read from the top down:</strong> the sky (sun, moon, cloud) first, then what falls out of it (drops for rain, dashes for drizzle, flakes for snow, balls for hail, a bolt for thunder).',
    '<strong>Every daytime symbol has a night twin.</strong> Swap the sun for a moon after sunset: a clear night is a moon, partly cloudy at night is a moon behind a cloud.',
    '<strong>An icon is a summary, not the forecast.</strong> Always print the temperature and the chance of rain next to it; a rain cloud with “20%” and one with “90%” are very different days.',
    `<strong>Free weather icons:</strong> with icons has a full weather set (sun to tornado) in ${N_STYLES} styles as SVG and PNG, MIT licensed, no credit or sign-up needed. Meteocons (MIT) is a good animated alternative.`,
    '<strong>Keep colour as a bonus, not the message.</strong> Shapes and a text label must carry the meaning, so the icons still work in black and white and for colour-blind readers.',
  ],
  faq: [
    { q: 'What do the weather symbols mean?', a: 'A sun means clear, dry weather; a sun partly behind a cloud means partly cloudy or sunny spells; a plain cloud means overcast; a cloud with drops means rain, with short dashes drizzle, with flakes snow, with round balls hail, with a lightning bolt thunderstorms; lines under a cloud mean fog or mist; curved lines mean wind. A moon replaces the sun at night.' },
    { q: 'What is the difference between the rain and showers icons?', a: 'Rain is steadier and longer, usually from a wide layer of cloud. Showers start and stop quickly and come with sunny breaks in between, so many apps draw them as a sun peeking out from a rain cloud. Drizzle is very light rain with tiny drops, usually drawn with short dashes or dots.' },
    { q: 'Does a rain icon with 40% mean it will rain 40% of the day?', a: 'No. In US National Weather Service forecasts, a 40% chance of precipitation means a 40% chance that at least 0.01 inch of rain falls at any given point in the area during the forecast period. It says nothing about how long or how hard it rains.' },
    { q: 'Where can I get free weather icons in SVG?', a: `with icons has a free weather category (sun, partly cloudy, rain, drizzle, showers, thunderstorm, snow, hail, fog, wind, tornado, moon, temperature and more) in ${N_STYLES} styles, as SVG and PNG, under the MIT licence with no attribution. Meteocons by Bas Milius is another free MIT set with animated versions.` },
    { q: 'Is there a weather icon for the UV index or humidity?', a: 'Most sets, including with icons, have no single official UV symbol. Use a sun icon with the UV number beside it, coloured by the WHO scale (green low, yellow moderate, orange high, red very high, violet extreme). For humidity, a water droplet with a percentage is the common convention.' },
  ],
  sources: [
    { title: 'Met Office: Weather symbols guide', url: 'https://www.metoffice.gov.uk/guide/weather/symbols' },
    { title: 'Met Office DataPoint: weather type code definitions (separate codes for clear night and sunny day)', url: 'https://www.metoffice.gov.uk/services/data/datapoint/code-definitions' },
    { title: 'US National Weather Service: forecast terms and probability of precipitation', url: 'https://www.weather.gov/ppg/forecast_terms' },
    { title: 'World Health Organization: Global Solar UV Index categories and colour codes', url: 'https://www.who.int/news/item/22-07-2002-helping-people-reduce-their-risks-of-skin-cancer-and-cataract' },
    { title: 'Meteocons by Bas Milius (MIT licence)', url: 'https://github.com/basmilius/weather-icons' },
    { title: 'W3C: Understanding WCAG 2.2, Use of Color', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' },
    { title: 'with icons licence (MIT), checked Dec 2026', url: 'https://withicons.com/license.html' },
  ],
  body: () => `
${p(`<span class="lede">Weather icons are tiny pictures that sum up a forecast: a sun for clear skies, a cloud for overcast, drops for rain, flakes for snow, a bolt for thunder, and a moon in place of the sun at night. Read them from the top down (the sky first, then whatever falls from it) and always check the temperature and chance of rain printed next to them. If you need weather icons for your own app, widget or slide, with icons has a full free set as SVG and PNG, MIT licensed, with no credit and no sign-up.</span>`)}
${p(`This guide is a visual key. Each symbol below is a real icon from the ${L.page('categories/weather.html', 'with icons weather category')}, so you can see exactly what it looks like, click through to its page, and download it. Further down: day and night versions, colour habits, how weather apps lay them out, and a quick recipe for a forecast widget or slide.`)}

${h2('What do the weather symbols mean?')}
${p('Almost every weather app, TV forecast and website uses the same basic vocabulary. The details change from brand to brand, but the grammar is shared: something in the sky, and sometimes something falling out of it.')}
${table(['Symbol', 'What it means in a forecast'], [
  [sym('sun', 'Sunny / clear'), 'Clear sky, dry. At night the same weather is shown as a moon.'],
  [sym('cloud-sun', 'Partly cloudy'), 'Some cloud, some sun. Also used for “sunny intervals” or “mostly sunny”.'],
  [sym('cloud', 'Cloudy / overcast'), 'The sky is mostly or fully covered. No rain expected.'],
  [sym('cloud-drizzle', 'Drizzle'), 'Very light rain with tiny drops. Damp, rarely heavy.'],
  [sym('cloud-rain', 'Rain'), 'Steadier, longer rain, often for hours from a wide layer of cloud.'],
  [sym('cloud-sun-rain', 'Showers'), 'Rain that starts and stops, with sunny breaks between bursts.'],
  [sym('cloud-lightning', 'Thunderstorm'), 'Thunder and lightning, usually with heavy showers.'],
  [sym('cloud-snow', 'Snow'), 'Snowfall. More flakes on some sets means heavier snow.'],
  [sym('cloud-hail', 'Hail / sleet'), 'Balls of ice falling, usually from thunderstorms. See the sleet note below.'],
  [sym('cloud-fog', 'Fog / mist'), 'Low cloud at ground level. Poor visibility on the roads.'],
  [sym('wind', 'Windy'), 'Strong wind or gusts. Apps add the speed and direction as text.'],
  [sym('cloud-rain-wind', 'Wind and rain'), 'Rain driven sideways: squalls, stormy weather.'],
  [sym('tornado', 'Tornado'), 'A tornado watch or warning. Treat it as an alert, not a mood.'],
], `The core weather symbols, drawn in the ${L.style('duo', 'Duo style')}. Labels follow common forecast wording.`)}
${callout('note', '<p>“Sleet” is a false friend. In the UK and Ireland it usually means rain and snow falling together. In the US it means small ice pellets. If your audience is international, write the word you mean (for example “rain and snow mix”) under the icon.</p>', 'Sleet means two different things')}

${h2('What is the difference between rain, drizzle and showers icons?')}
${p('These three are the most mixed up, and they mean quite different days out:')}
${ul([
  `<strong>Drizzle</strong> (${L.icon('cloud-drizzle', 'cloud-drizzle')}): tiny drops, usually drawn as short dashes or dots. You get damp, not soaked.`,
  `<strong>Rain</strong> (${L.icon('cloud-rain', 'cloud-rain')}): longer lines, a heavier and more continuous fall. Plan for it to last.`,
  `<strong>Showers</strong> (${L.icon('cloud-sun-rain', 'cloud-sun-rain')}): a sun peeking out from behind the rain cloud. Bursts of rain with dry, bright spells in between. Good news for a walk if you can wait ten minutes.`,
])}
${iconGrid(['cloud-drizzle', 'cloud-rain', 'cloud-sun-rain', 'cloud-rain-wind', 'cloud-lightning', 'cloud-hail', 'cloud-snow', 'sun-snow'], 'line', 'Wet weather, lightest to wildest, in the default line style. Each tile opens its icon page.')}

${h2('How are day and night weather icons different?')}
${p('Weather services keep separate symbols for day and night, because a sun at 11 pm looks wrong. The UK Met Office, for example, gives “clear night” and “sunny day” their own codes. The rule is simple: after sunset, swap the sun for a moon and keep everything else.')}
${art('m-weather-icons-day-night', `The same weather at 2 pm and 11 pm. Only the sun changes: ${L.icon('cloud-sun', 'cloud-sun')} becomes ${L.icon('cloud-moon', 'cloud-moon')}, ${L.icon('cloud-sun-rain', 'cloud-sun-rain')} becomes ${L.icon('cloud-moon-rain', 'cloud-moon-rain')}, and the cloud and rain stay put.`, { brief: 'Two rows of the same three conditions, clear, partly cloudy and showers: a light sky panel for day with sun icons, a dark panel for night with moon icons, a word under each.' })}
${iconGrid(['sunrise', 'sunset', 'moon-star', 'sun-moon'], 'duo', 'Icons for the edges of the day: sunrise, sunset, a starry night, and the half sun, half moon.')}
${p(`There is a ${L.icon('moon-star', 'moon with a star')} too, which works nicely for “clear and starry” or a bedtime screen, and a ${L.icon('sun-moon', 'half sun, half moon')} that most people read as a light or dark mode switch rather than weather. Keep that one for theme toggles.`)}

${h2('Which icons show temperature, humidity, wind and UV?')}
${p('A forecast is more than the sky. These supporting icons sit next to the numbers in a detailed view:')}
${table(['Icon', 'Shows', 'Put next to it'], [
  [sym('thermometer', 'Temperature'), 'Current or feels-like temperature', '“12°C” or “54°F”, with high and low'],
  [sym('thermometer-sun', 'Heat'), 'Hot weather, heat warnings', 'The high and any heat advisory'],
  [sym('thermometer-snowflake', 'Cold'), 'Frost, freezing temperatures', 'The low, “frost likely”'],
  [sym('droplets', 'Humidity'), 'Moisture in the air', 'A percentage, such as “78%”'],
  [sym('umbrella', 'Chance of rain'), 'Probability of precipitation', '“60%” for the period shown'],
  [sym('wind', 'Wind'), 'Speed and gusts', '“20 km/h, gusts 45”, plus direction'],
  [sym('sun', 'UV index'), 'Sunburn risk', 'The UV number in its WHO colour'],
  [sym('gauge', 'Pressure'), 'Air pressure', '“1013 hPa” and rising or falling'],
], 'Supporting weather icons. The number does the informing; the icon helps people find it fast.')}
${p(`Honest note: with icons has no dedicated UV index icon, and neither do many sets. The common pattern is a ${L.icon('sun', 'sun')} with the UV number beside it, coloured using the World Health Organization scale: green for low (0 to 2), yellow for moderate (3 to 5), orange for high (6 to 7), red for very high (8 to 10) and violet for extreme (11 and above).`)}
${callout('tip', '<p>“40% chance of rain” does not mean it will rain for 40% of the day, or over 40% of the town. In US National Weather Service forecasts it means a 40% chance that at least 0.01 inch of rain falls at any given spot during the period. A rain icon with a low percentage is a “maybe”, not a promise.</p>', 'Read the percentage, not just the cloud')}

${h2('What colours do weather icons usually use?')}
${p('There is no official colour code for forecast icons, but most apps follow the same habits, because they match what we see outside:')}
${ul([
  '<strong>Sun:</strong> yellow or orange. <strong>Moon:</strong> pale yellow, lilac or grey.',
  '<strong>Clouds:</strong> white or light grey; darker grey as the weather gets worse.',
  '<strong>Rain and drizzle:</strong> blue drops. <strong>Snow:</strong> white or icy blue.',
  '<strong>Lightning:</strong> yellow. <strong>Warnings:</strong> yellow, orange and red for rising severity.',
])}
${p(`Colour helps, but it should never be the only clue. Accessibility guidance (WCAG’s “use of colour” rule) asks that information never depends on colour alone. Weather icons already pass if the shape tells the story (drops versus flakes versus bolt) and a word or number sits next to them. Our ${L.post('dark-mode-icons', 'guide to icons in dark mode')} covers keeping clouds visible on dark backgrounds, where white clouds can vanish.`)}
${styleRow('cloud-sun', `The ${L.icon('cloud-sun', 'partly cloudy icon')} in eight of its ${N_STYLES} styles. The colourful ones paint sun yellow and cloud white or blue; ${L.style('line', 'Line')} and ${L.style('solid', 'Solid')} take your text colour.`, { styles: ['line', 'solid', 'duo', 'soft3d', 'clay', 'glass', 'sticker', 'kawaii'] })}

${h2('How do weather apps show icons?')}
${p('Look at any popular weather app and you will find the same three layouts:')}
${ul([
  '<strong>Now:</strong> one big icon, the current temperature in huge type, and a one-line summary (“Showers clearing later”).',
  '<strong>Hourly strip:</strong> a row of small icons, one per hour, each with a temperature under it and sometimes a rain percentage. Night hours switch to moon icons.',
  '<strong>Daily list:</strong> one icon per day, with the high and low as a bar or two numbers. Here the icon usually shows the day’s “worst” or most typical weather.',
])}
${art('m-weather-icons-five-day', 'A daily forecast that answers everything at a glance: icon, word, high, low and chance of rain. Wednesday and Thursday both show rain, but 40% and 90% are very different plans. Example numbers.', { brief: 'A five-day forecast card, Monday to Friday, with one icon a day, the condition in words, high, low and chance of rain.' })}
${p('The hourly strip is where icons work hardest. They are small (often 20 to 28 pixels), so simple, chunky shapes win. Fine details like tiny drizzle dots and snowflakes start to look alike at small sizes, which is one more reason to keep a label or number beside each one.')}
${sizeRamp(['sun', 'cloud-sun', 'cloud-rain', 'cloud-snow', 'cloud-lightning'], [16, 20, 24, 32, 48], 'solid', `Five forecast icons at 16 to 48 px in the Solid style, which holds up best in a tight hourly strip. More on picking sizes in our ${L.post('icon-sizes-guide', 'icon sizes guide')}.`)}

${h2('How do I build a weather widget or forecast slide?')}
${steps([
  ['Pick one style for the whole forecast', `Mixing a 3D sun with a line cloud looks messy. For an app, ${L.style('line', 'Line')} or ${L.style('solid', 'Solid')} at small sizes; for a slide or a kids’ classroom chart, a friendly style such as ${L.style('soft3d', 'Soft 3D')}, ${L.style('clay', 'Clay')} or ${L.style('sticker', 'Sticker')}.`],
  ['Grab the icons you need', `Open the ${L.page('categories/weather.html', 'weather category')}, choose your style, and use Copy image, SVG or PNG download on each icon page. You usually need about ten: sun, moon, partly cloudy (day and night), cloud, drizzle, rain, showers, thunderstorm, snow and fog.`],
  ['Map your data to icons', 'Weather data providers send a condition code or word (“light rain”, “overcast”). Write a short table that turns each one into an icon name, with a day and a night version where it matters.'],
  ['Put the numbers next to the icon', 'Temperature biggest, then chance of rain. Add the condition in words for screen readers and for anyone unsure what a symbol means.'],
  ['Check it at real size and in dark mode', 'Look at the hourly strip at its actual size on a phone, on light and dark backgrounds. If two icons look alike, add the word.'],
])}
${p(`Making slides rather than an app? Our ${L.guide('powerpoint', 'PowerPoint guide')} and ${L.guide('google-slides', 'Google Slides guide')} show how to drop icons in and recolour them, and ${L.post('icons-in-presentations', 'how to use icons in presentations')} covers layout. For a whole set of meanings beyond weather, ${L.post('choosing-the-right-icon', 'choosing the right icon')} is the companion read.`)}
${doDont(
  '<p>Use one style, show day and night versions, keep the temperature and rain chance next to every icon, and write the condition in words for screen readers.</p>',
  '<p>Show a sun at midnight, use colour as the only difference between rain and snow, mix icons from three sets, or let a tiny icon carry a severe weather warning on its own.</p>',
)}

${h2('Where can I get free weather icons in SVG?')}
${p(`The with icons ${L.page('categories/weather.html', 'weather category')} has every symbol in this guide, each in ${N_STYLES} styles (${N_SVGS} SVGs across the whole library), as SVG, PNG and code for React, Vue and more. It is MIT licensed: free for personal and commercial apps, no credit line, no account. Search understands everyday words too, so “rainy”, “overcast” or “twister” find the right icon.`)}
${p(`Want animated weather icons? Meteocons by Bas Milius is a lovely free set under the MIT licence (keep its copyright notice in your source files), with animated SVG versions. Several of our weather icons also have their own optional motion: see ${L.page('free/animated-icons.html', 'free animated icons')}. Note that with icons has no weather service brand logos, so for a provider credit use the provider’s own artwork and follow their rules.`)}
${motionGrid(['sun', 'cloud-rain', 'wind', 'cloud-lightning', 'cloud-snow'], 'duo', 'Each icon’s own loop: turning rays, falling rain, gusts, a flashing bolt, drifting snow. They stay still if your device asks for reduced motion.', { trigger: 'loop' })}
${iconGrid(['sunrise', 'sunset', 'rainbow', 'snowflake', 'umbrella', 'thermometer-sun', 'thermometer-snowflake', 'tornado'], 'clay', 'A few extras from the weather set in the Clay style, nice for slides and newsletters.')}
${cta('Get the free weather icons', `Sun to tornado, day and night, in ${N_STYLES} styles. ${N_ICONS} icons in all, SVG and PNG, MIT licensed, no sign-up, no credit needed.`, ['sun', 'cloud-sun', 'cloud-rain', 'snowflake', 'cloud-lightning', 'moon'])}
`,
}
