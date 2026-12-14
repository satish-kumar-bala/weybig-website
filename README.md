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

## How a change goes live

1. Make a branch and open a pull request into `main`.
2. GitHub builds the site for every pull request ("Build and deploy" check). A red check means the
   site does not build; fix it before review.
3. After review the pull request is merged. Nobody pushes to `main` directly.
4. On every merge GitHub builds again and uploads only the files that changed to weybig.com,
   then checks each one live. Nothing is ever deleted on the server.

`tools/deploy.py check` compares a local build with the live site without changing anything.

The `/admin` pages are not part of this repo.

## Contact

contact@weybig.com
