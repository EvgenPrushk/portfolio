import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { en } from './content/en';
import { ru } from './content/ru';
import {
  articles,
  cases,
  cookieText,
  email,
  imageFile,
  isCase,
  links,
  origin,
  pageInfo,
  shareImage,
  type Case,
  type TextInfo,
} from './content/shared';
import type { Content } from './content/types';
import type { Texts } from './texts';
import CookieEn from './texts/cookie.en';
import CookieRu from './texts/cookie.ru';
import ReanimatedEn from './texts/reanimated-jest-worker-id.en';
import ReanimatedRu from './texts/reanimated-jest-worker-id.ru';

const texts: Texts = {
  'ru/cookie': CookieRu,
  'en/cookie': CookieEn,
  'ru/reanimated-jest-worker-id': ReanimatedRu,
  'en/reanimated-jest-worker-id': ReanimatedEn,
};

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const json = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

const person = (content: Content) => ({
  '@type': 'Person',
  name: content.name,
  alternateName: (content === en ? ru : en).name,
  jobTitle: content.role.replaceAll('\u00a0', ' '),
  description: content.description,
  image: origin + imageFile('portrait'),
  url: `${origin}/`,
  email: `mailto:${email}`,
  address: { '@type': 'PostalAddress', addressLocality: content === en ? 'Minsk' : 'Минск', addressCountry: 'BY' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: content === en ? 'Belarusian National Technical University' : 'Белорусский национальный технический университет',
  },
  knowsLanguage: ['ru', 'en'],
  knowsAbout: ['React Native', 'React', 'TypeScript', 'Next.js', 'Node.js', 'Swift'],
  sameAs: [links.github, links.linkedin, links.telegram],
});

function structuredData(content: Content, page: Case | TextInfo | undefined, path: string) {
  const context = 'https://schema.org';
  if (page) {
    const item = (position: number, name: string, address: string) => ({
      '@type': 'ListItem',
      position,
      name,
      item: origin + address,
    });
    const name = isCase(page) ? page.name : content.texts[page.id].title.replaceAll('\u00a0', ' ');
    const breadcrumbs = json({
      '@context': context,
      '@type': 'BreadcrumbList',
      itemListElement: [item(1, content.name, content.home), item(2, name, path)],
    });
    if (isCase(page) || page === cookieText) return breadcrumbs;
    const article = json({
      '@context': context,
      '@type': 'BlogPosting',
      headline: name,
      description: content.texts[page.id].description,
      image: origin + shareImage(content, page),
      datePublished: page.date,
      inLanguage: content.lang,
      mainEntityOfPage: origin + path,
      author: { '@type': 'Person', name: content.name, url: origin + content.home },
    });
    return breadcrumbs + article;
  }
  const profile = json({
    '@context': context,
    '@type': 'ProfilePage',
    url: origin + path,
    inLanguage: content.lang,
    mainEntity: person(content),
  });
  const site = json({
    '@context': context,
    '@type': 'WebSite',
    name: content.name,
    alternateName: [en.name, 'reactnative.by'],
    url: `${origin}/`,
  });
  return content === ru ? profile + site : profile;
}

function shareAlt(content: Content, page?: Case | TextInfo) {
  if (!page || page === cookieText) return content.shareAlt;
  if (!isCase(page)) return pageInfo(content, page).title;
  return page.shareShots.map((image) => content.cases[page.id].shots[page.shots.indexOf(image)].alt).join('. ');
}

function head(content: Content, page?: Case | TextInfo) {
  const { path, title, description } = pageInfo(content, page);
  const [ruPath, enPath] = [ru, en].map((language) => pageInfo(language, page).path);
  const shareText = page ? description : content.shareDescription;
  const [firstName, lastName] = content.name.split(' ');
  const meta = (name: string, text: string) => `<meta name="${name}" content="${escape(text)}">`;
  const share = (property: string, text: string) => `<meta property="${property}" content="${escape(text)}">`;
  const alternate = (language: string, address: string) =>
    `<link rel="alternate" hreflang="${language}" href="${origin}${address}">`;
  return [
    `<title>${escape(title)}</title>`,
    meta('description', description),
    meta('author', content.name),
    `<link rel="canonical" href="${origin}${path}">`,
    alternate('ru', ruPath),
    alternate('en', enPath),
    alternate('x-default', enPath),
    share('og:type', page ? 'article' : 'profile'),
    share('og:site_name', content.name),
    share('og:locale', content === ru ? 'ru_RU' : 'en_US'),
    share('og:locale:alternate', content === ru ? 'en_US' : 'ru_RU'),
    share('og:url', origin + path),
    share('og:title', title),
    share('og:description', shareText),
    share('og:image', origin + shareImage(content, page)),
    share('og:image:width', '1200'),
    share('og:image:height', '630'),
    share('og:image:alt', shareAlt(content, page)),
    ...(page ? [] : [share('profile:first_name', firstName), share('profile:last_name', lastName)]),
    meta('twitter:card', 'summary_large_image'),
    structuredData(content, page, path),
  ].join('\n    ');
}

const render = (content: Content, page?: Case | TextInfo) => {
  const { path } = pageInfo(content, page);
  return {
    template: `${content.home.slice(1)}index.html`,
    file: `${path.slice(1)}index.html`,
    address: origin + path,
    alternates: { ru: origin + pageInfo(ru, page).path, en: origin + pageInfo(en, page).path },
    head: head(content, page),
    html: renderToString(
      <StaticRouter location={path}>
        <App content={content} texts={texts} />
      </StaticRouter>,
    ),
  };
};

export const pages = [ru, en].flatMap((content) =>
  [undefined, ...cases, ...articles, cookieText].map((page) => render(content, page)),
);

export const cv = { address: ru.cv.slice(1), oldAddress: 'Evgen_Prushak_Fullstack.pdf' };
