# reactnative.by

Personal site of Evgen Prushak, Fullstack engineer and React Native specialist.
React, React Router, TypeScript and Vite. The build renders both pages to plain HTML, so search engines, link previews and
visitors without JavaScript get the whole text.

| Path | What it is |
| --- | --- |
| `index.html` | Russian page, `https://reactnative.by/`: description, share card and structured data |
| `en/index.html` | The same for the English page, `https://reactnative.by/en/` |
| `src/content/` | All texts and page titles: `ru.tsx`, `en.tsx`, and `shared.ts` for links, stacks and screens |
| `src/App.tsx` | The page and its routes, `/` and `/en/` |
| `src/components/` | React components |
| `src/style.css` | All styles; colours, sizes and spacing are variables at the top |
| `src/render.tsx`, `tools/prerender.mjs` | Put the rendered pages, their titles and the styles into the built HTML |
| `public/` | Files published as they are: images, font, CV, sitemap, domain |
| `public/images/work/` | Project screens |
| `public/fonts/` | Onest (SIL Open Font License), Latin and Cyrillic in one file |
| `public/google*.html`, `public/yandex_*.html` | Prove ownership to Google Search Console and Yandex Webmaster. Keep them, or access is lost |
| `tools/check.mjs` | Pre-publish check, with size limits |
| `.github/workflows/deploy.yml` | Builds, checks and publishes every push to `main` |

## How a page loads

1. The HTML arrives with the text and the styles inside, so the first paint needs no other file. The build puts the hash of the
   styles into the security policy.
2. React starts after the `load` event, so its scripts do not compete with the images and the font. Until then every link works
   as an ordinary link.
3. React then fetches the texts of the other language, and React Router switches to it without loading a page. If the download
   fails, the link opens the page the usual way.
4. If React fails after the visitor has done something, the browser loads the page again. This happens when a browser translator
   has rewritten the text and the visitor then switches the language.

Until Onest arrives, the text is set in Arial or, on Android, in Roboto, both stretched to the metrics of Onest so that the text
does not jump. Text widths use `--ch`, the width of "0" in Onest, for the same reason. After a change of the font, update these
numbers in `src/style.css`.

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:5173 and http://localhost:5173/en/.

## Check before publishing

```bash
npm run build
npm run check              # files, anchors, images, sizes, texts and tags for search engines, both languages in step
npm run check -- --links   # the same, plus every external link
npm run preview            # the built site, http://localhost:4173
```

## Edit

- Texts are in `src/content/ru.tsx` and `src/content/en.tsx`. The build fails if a text exists in only one language.
- To add a project, add its id to `ProjectId` in `src/content/types.ts`, its links and stack to `shared.ts`, and its texts
  to both languages.
- Project screens are 4:5 (800×1000), website shots are 16:10 (1440×900). Export app screens as AVIF 400, 600 and 800 px
  wide plus WebP 800, website shots as AVIF 720 and 1440 plus WebP 1440, for example with `npx sharp-cli`.
- The font file holds Latin, Russian, Belarusian and Ukrainian letters and common punctuation only.

## Publish

Push to `main`. GitHub Actions builds and checks the site, puts it into the `gh-pages` branch, which GitHub Pages serves, and
waits until https://reactnative.by serves the new version. If the build or a check fails, the live site stays as it was.

- Do not edit `gh-pages` by hand: the next push to `main` overwrites it.
- https://reactnative.by/version.txt shows the commit that is live.
- To publish again without a new commit, open Actions, Deploy, Run workflow.
