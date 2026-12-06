# Game of Forces

Physics, simplified through sport. Live at https://gameofforce.vercel.app/

The site is made of **series**:

- **LAPTHESIS**: Formula 1 technical upgrades before every Grand Prix.
- **The Winning Formula**: the multi-sport newsletter (where sports meet science). Its posts use `badge: "Issue 1"` and `sport: "Cricket"` instead of a round number.

It's plain HTML, CSS and JavaScript with no build step, so Vercel serves it as is.

> **Keep every file at the top level of this folder, with no subfolders.** Vercel Drop uploaded only top-level files for this site, so anything in a subfolder went missing.

## Files

| File | What it is |
|---|---|
| `posts.js` | **Your series and all your posts.** This is the only file you edit to publish. |
| `index.html` | Game of Forces home: the series and the latest posts from all of them |
| `lapthesis.html` | The LAPTHESIS series page (live at `/lapthesis`): latest post, search, team and season filters |
| `winning-formula.html` | The Winning Formula page (live at `/winning-formula`): latest article, search, sport filter |
| `post.html` | Single post page (used by every series) |
| `about.html` | About page |
| `style.css` | All styling (brand colours are at the top) |
| `app.js` | Renders the pages from `posts.js` |
| `img-*.png` | Post images, named `img-<post>-<name>.png` |
| `vercel.json` | Turns on clean URLs (`/lapthesis` instead of `/lapthesis.html`) |

## Writing a new post

1. Open `posts.js`.
2. Copy one `{ ... }` post block and paste it at the top of the `window.POSTS = [` list.
3. Set `section: "lapthesis"` (or another series), and change the `slug` (it must be unique), the details, the `upgrades` rows and the `body`.
4. Save the post's images in this folder as, say, `img-2026-qatar-map.png`, and reference them in the body like `![caption](img-2026-qatar-map.png)`.
5. Redeploy (see below).

## Starting a new series (another sport)

1. In `posts.js`, add an entry to `window.SECTIONS` with a key (say `football`), a name, sport, tagline, accent colour and `path: "football.html"`.
2. Copy `lapthesis.html` to `football.html`, change `data-section="lapthesis"` to `data-section="football"` in it, and rewrite the hero text.
3. Add a `<a href="football.html">` link to the `<nav>` of each page.
4. Give its posts `section: "football"`.

## Previewing locally

Double-click `index.html` to open it in your browser. No server is needed.

## Deploying to Vercel

The site is deployed with **Vercel Drop**: at vercel.com/drop (or your project's deploy page), upload `game-of-forces.zip` or this whole folder. Before you confirm, check that the upload lists all the files (about 50).

For automatic deploys on every change later, push this folder to a GitHub repo and import it in Vercel (**Add New → Project**, Framework Preset **Other**, no build command).
