# Working on This Website

A portfolio built with Vue 3, Vue Router and Vite, hosted on GitHub Pages. Moving between pages doesn't reload the browser, and the build also writes a complete HTML file for each page, so direct links and search engines work.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev       # preview with live reload at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things are

| Path | What's in it |
|---|---|
| `src/content.js` | All text: bio, papers, grants, services, courses, posts |
| `src/views/` | One file per page |
| `src/components/` | Shared parts: navigation, search, page sections, paper list |
| `src/lib/` | Search, citations and other shared logic |
| `src/router.js` | Page addresses, titles and descriptions |
| `src/style.css` | Design: colours, type and layout |
| `public/assets/` | Photo, CV, icons and share image |
| `scripts/prerender.mjs` | Writes the finished HTML for each page after a build |

## Editing content

**All text lives in `src/content.js`.** You rarely need to touch the components. Write links to other pages as `research#p-<id>` or `development#products`.

- **Add a blog post:** put a new item at the top of `posts: [...]` with `id`, `date`, `tag` and `title`, plus optional `summary`, `url` and `body` (a list of paragraphs, which gives the post its own page at `/blog/<id>`). The tag filters update automatically.
- **Add a paper:** add an entry to `publications: [...]`.
  - `type` is `journal`, `conference`, `review` or `thesis`.
  - Optional fields: `q: "Q1"` (Web of Science quartile), `ifv` (impact factor), `doi` or `url`, `award`, `status` (for papers under review), `tags`.
  - Add `card: true` to feature the paper on the home page.
  - The counts, chart, impact-factor total, search and BibTeX all update by themselves.
- **Totals:** write `%IF%`, `%Q1%` or `%PUBS%` in any text to insert the cumulative impact factor, the number of Q1 papers or the number of published papers, counted from `publications`.
- **Photo:** `public/assets/images/profile.jpg` (4:5). **CV:** `public/assets/cv.pdf`. **Favicons:** `public/assets/images/favicon/`.
- **Colour:** change `--accent` at the top of `src/style.css`. Dark mode has its own set just below.
- **Style:** keep it plain. Headings, buttons, links, labels and short descriptions use title case, with small words such as "and", "or", "of" and "for" in lowercase; full sentences and published paper titles stay as they are. Links are underlined text, there is one solid button style, and headings, buttons and lists have no arrows, badges, numbering or entrance animations.

## Search

- Press **⌘K / Ctrl K**, or click the magnifier, to search the whole site. It covers papers, grants, development projects, courses, student projects, skills, honours and blog posts.
- Matching ignores accents, so "dogru" finds "Doğru".
- On the Research page, **/** focuses the paper search. Filters are kept in the URL, so links like `/research?topic=LLM&q1=1` can be shared.

## Publish

The source is on the `vue` branch. The `main` branch holds only the built site, which GitHub Pages serves, plus `README.md`. Don't edit it by hand.

```bash
git add -A && git commit -m "Describe the change"
git push                 # saves the source on the vue branch
npm run publish-site     # builds and puts the site live
```
