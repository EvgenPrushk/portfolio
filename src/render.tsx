import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { en } from './content/en';
import { ru } from './content/ru';
import type { Content } from './content/types';

const page = (content: Content) => ({
  title: content.title,
  html: renderToString(
    <StaticRouter location={content.home}>
      <App content={content} />
    </StaticRouter>,
  ),
});

/** Title and React HTML of each built page. Used by tools/prerender.mjs. */
export const pages = { 'index.html': page(ru), 'en/index.html': page(en) };
