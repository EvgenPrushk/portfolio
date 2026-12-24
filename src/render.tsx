import { renderToString } from 'react-dom/server';
import { App } from './App';
import { en } from './content/en';
import { ru } from './content/ru';

/** HTML for the React root of each built page. Used by tools/prerender.mjs. */
export const pages = {
  'index.html': renderToString(<App content={ru} />),
  'en/index.html': renderToString(<App content={en} />),
};
