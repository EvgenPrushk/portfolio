# reactnative.by

Personal site of Evgen Prushak, Fullstack engineer and React Native specialist.
Plain HTML, CSS and one small script. No build step and no dependencies.

| Path | What it is |
| --- | --- |
| `index.html` | Russian page, `https://reactnative.by/` |
| `en/index.html` | English page, `https://reactnative.by/en/` |
| `style.css` | All styles; colours, sizes and spacing are variables at the top |
| `script.js` | Highlights the current section in the navigation |
| `images/work/` | Project screens |
| `fonts/` | Onest (SIL Open Font License), Latin and Cyrillic in one file |
| `tools/check.mjs` | Pre-publish check |
| `google*.html`, `yandex_*.html` | Prove ownership to Google Search Console and Yandex Webmaster. Keep them, or access is lost |

## Preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Check before publishing

```bash
node tools/check.mjs           # files, anchors, images, both languages in step
node tools/check.mjs --links   # the same, plus every external link
```

## Edit

- Change both pages together. The check fails if their structure differs.
- To add a project, copy an `<article class="case">` block in both pages and give it a new `id`.
- Project screens are 4:5 (800×1000), website shots are 16:10 (1440×900). Export each one as AVIF in two widths
  plus one WebP, for example with `npx sharp-cli`.
- The font file holds Latin, Russian, Belarusian and Ukrainian letters and common punctuation only.

## Publish

GitHub Pages serves the `gh-pages` branch.
