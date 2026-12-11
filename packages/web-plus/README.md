# @withicons/web-plus

The icon data of the newest with icons styles (`clay`, `bento`, `suite`, `dock`, `liquid`, `chrome`, `brutal`, `utsav`, `rangoli`, `halloween`, `christmas`, `lunar`, `valentine`) for
[`@withicons/web`](https://www.npmjs.com/package/@withicons/web), which installs it and loads it by itself: from a CDN,
`<with-icon variant="clay">` fetches `@withicons/web-plus@<same version>/dist/icons/clay/<name>.js`; in a bundled
app the chunks come from this package. They live here because jsDelivr serves at most 150 MB per package. Nothing to
import by hand. Self-hosting `@withicons/web`'s `dist/`? Copy this package's `dist/` into the same folder.
The `soft3d` data lives in [`@withicons/soft3d`](https://www.npmjs.com/package/@withicons/soft3d) (`dist/web/`), which `@withicons/web` installs and loads the same way.

MIT licensed. [withicons.com](https://withicons.com) · [GitHub](https://github.com/withevergrow/withicons) · Powered by [Evergrow](https://withevergrow.com).
