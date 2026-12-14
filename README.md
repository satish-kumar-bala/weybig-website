# weybig.com website

The public website of [Weybig](https://weybig.com): product pages, waitlists, events and the
Scouter snooker games.

Built with React and Vite. Every page also gets its own static HTML file (title, description,
share picture) so search engines and link previews see real content.

## Run it

```bash
npm install
npm run dev        # local preview
npm run build      # production build into dist/
```

## Layout

| Folder | What is in it |
|---|---|
| `src/pages/` | one file per page |
| `src/components/` | header, footer and shared pieces |
| `src/seo/routes.js` | title, description and share picture for every page |
| `tools/build.js`, `tools/seo-build.js` | the build: Vite, then one HTML file per page plus sitemap, robots.txt and llms.txt |
| `public/` | pictures, the Pot Rush 3D game build, `.htaccess` |

## Contact

contact@weybig.com
