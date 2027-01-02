# reactnative.by

Personal site of Evgen Prushak, React Native engineer.
React, React Router, TypeScript and Vite. The build renders every page to plain HTML, so search engines, link previews and
visitors without JavaScript get the whole text.

| Path | What it is |
| --- | --- |
| `index.html`, `en/index.html` | Templates of the Russian and English pages |
| `src/content/` | All texts: `ru.tsx`, `en.tsx`, `cv.tsx` for the CVs, and `shared.ts` for links, stacks and screens |
| `src/texts/` | Long texts, one file per language: the cookie page and the articles. A browser loads one only when it is opened |
| `src/App.tsx` | The routes: `/` and `/en/` for the home page, `/investgo/` and `/en/investgo/` for a case, `/cookie/` for a text |
| `src/components/` | `Home.tsx`, `CasePage.tsx`, `TextPage.tsx`, the header and shared pieces |
| `src/metrika.ts`, `src/components/Consent.tsx` | Ask the visitor, and count the visit in Yandex Metrica only after a yes |
| `src/style.css` | All styles; colours, text sizes and spacing are variables at the top |
| `src/render.tsx`, `tools/prerender.mjs` | Put the rendered pages, titles, share tags, structured data and styles into the built HTML, and write the sitemap |
| `src/print.tsx`, `tools/print.mjs`, `tools/print/` | Make the CVs and the share images from the same texts |
| `public/` | Files published as they are: images, font, CVs, domain |
| `public/images/work/` | Project screens |
| `public/fonts/OFL.txt` | The licence of Onest, also for the static files in `tools/print/` |
| `public/google*.html`, `public/yandex_*.html` | Prove ownership to Google Search Console and Yandex Webmaster. Keep them, or access is lost |
| `public/robots.txt` | Keeps the old address of the CV and links with tracking parameters out of search |
| `public/indexnow.txt` | The key with which a deploy tells Yandex and Bing what has changed. It is public by design |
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
   has rewritten the text and the visitor then switches the language. Keep `onUncaughtError` in `src/mount.tsx`.

Until Onest arrives, the text is set in Arial or, on Android, in Roboto, both stretched to the metrics of Onest so that the text
does not jump. Text widths use `--ch`, the width of "0" in Onest, for the same reason. After a change of the font, update these
numbers in `src/style.css`.

## Visit statistics

Analytics cookies need the visitor's consent in Belarus, so Yandex Metrica starts only after the visitor presses "Allow". Before
that, and after "Decline", nothing is sent to Yandex. The question waits while it would cover the main button of the first screen.

The answer and its date are kept in `localStorage` under `metrika`. It is valid for a year, or until the cookie page changes: after
a change in substance, set a new date in `cookieText` in `src/content/shared.ts`, and the site asks everybody again. The button in
the footer asks at any time. A refusal stops Metrica and removes its cookies without loading the page again. `stopMetrika()` also
empties the queue, or a visit is sent after the refusal when the script of Metrica is still loading.

Switching the language does not load a page, so `countPage()` in `src/App.tsx` reports it. The servers of Metrica are listed in the
security policy of both templates.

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
- After a change of a name, a title or a job, edit `src/content/cv.tsx` too and run `CV_PHONE='<number>' npm run print`. It needs
  macOS with Google Chrome, writes both CVs and both share images to `public/`, and stops if a CV is longer than one page. The
  phone number is not in the code, because this repository is public.
- To add a case, add its id to `CaseId` in `src/content/types.ts`, its links, screens and stack to `shared.ts`, and its texts to
  both languages. Its two pages, the sitemap and the share tags follow by themselves.
- To add an article, add its id to `TextId` in `types.ts` and to `articles` in `shared.ts`, its title and description to both
  languages, and its body to `src/texts/`, then list the two files in `src/mount.tsx` and `src/render.tsx`. The types show what is
  missing.
- After a new case or article, run `npm run print`: every one of them has its own share image.
- The main contact is Telegram in Russian and email in English, see `mainContact` and `networks`.
- App screens are 5:8: AVIF 320, 480, 720 and 960 px wide plus WebP 960. Website shots are 16:10: AVIF 720 and 1440 plus WebP
  1440. `npx sharp-cli` can export them.
- Every number on the site has a source: the store page beside it, or a note with the way it was measured.
- The font file holds Latin, Russian, Belarusian and Ukrainian letters and common punctuation only.
- `/Evgen_Prushak_Fullstack.pdf` is the old address of the Russian CV. The build keeps it alive for links sent earlier.

## Publish

Push to `main`. GitHub Actions builds and checks the site, puts it into the `gh-pages` branch, which GitHub Pages serves, and
waits until https://reactnative.by serves the new version. Then it sends the changed pages to Yandex, which shares them with
Bing and the other IndexNow search engines. If the build or a check fails, the live site stays as it was.

- Do not edit `gh-pages` by hand: the next push to `main` overwrites it.
- https://reactnative.by/version.txt shows the commit that is live.
- To publish again without a new commit, open Actions, Deploy, Run workflow.
