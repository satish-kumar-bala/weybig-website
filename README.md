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
2. GitHub builds the site for every pull request ("Build check"). A red check means the site does
   not build; fix it before review.
3. After review the pull request is merged. Nobody pushes to `main` directly.
4. The site owner deploys merged `main` from their own PC:

```bash
git checkout main && git pull
npm ci && npm run build
python tools/deploy.py check     # what differs from the live site (changes nothing)
python tools/deploy.py deploy    # asks for the FTP password, uploads only what changed
```

`deploy` refuses unless the folder is on `main`, has no unsaved changes and matches GitHub.
It uploads only changed files, never deletes anything on the server, and checks each file live.
The FTP password is typed when asked and never saved.

The `/admin` pages are not part of this repo.

## Contact

contact@weybig.com
