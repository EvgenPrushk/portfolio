import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { en } from './content/en';
import { ru } from './content/ru';
import { cases, email, imageFile, links, origin, pageInfo, type Case } from './content/shared';
import type { Content } from './content/types';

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
  knowsAbout: ['React Native', 'React', 'TypeScript', 'Next.js', 'Node.js', 'Swift', 'Kotlin'],
  sameAs: [links.github, links.linkedin, links.telegram],
});

function structuredData(content: Content, project: Case | undefined, path: string) {
  const context = 'https://schema.org';
  if (project) {
    const item = (position: number, name: string, address: string) => ({
      '@type': 'ListItem',
      position,
      name,
      item: origin + address,
    });
    return json({
      '@context': context,
      '@type': 'BreadcrumbList',
      itemListElement: [item(1, content.name, content.home), item(2, project.name, path)],
    });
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

function head(content: Content, project?: Case) {
  const { path, title, description } = pageInfo(content, project);
  const [ruPath, enPath] = [ru, en].map((language) => pageInfo(language, project).path);
  const shareText = project ? description : content.shareDescription;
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
    share('og:type', project ? 'article' : 'profile'),
    share('og:site_name', content.name),
    share('og:locale', content === ru ? 'ru_RU' : 'en_US'),
    share('og:locale:alternate', content === ru ? 'en_US' : 'ru_RU'),
    share('og:url', origin + path),
    share('og:title', title),
    share('og:description', shareText),
    share('og:image', `${origin}/images/og-${content.lang}.jpg`),
    share('og:image:width', '1200'),
    share('og:image:height', '630'),
    share('og:image:alt', content.shareAlt),
    ...(project ? [] : [share('profile:first_name', firstName), share('profile:last_name', lastName)]),
    meta('twitter:card', 'summary_large_image'),
    structuredData(content, project, path),
  ].join('\n    ');
}

const page = (content: Content, project?: Case) => {
  const { path } = pageInfo(content, project);
  return {
    template: `${content.home.slice(1)}index.html`,
    file: `${path.slice(1)}index.html`,
    address: origin + path,
    alternates: { ru: origin + pageInfo(ru, project).path, en: origin + pageInfo(en, project).path },
    head: head(content, project),
    html: renderToString(
      <StaticRouter location={path}>
        <App content={content} />
      </StaticRouter>,
    ),
  };
};

export const pages = [ru, en].flatMap((content) => [page(content), ...cases.map((project) => page(content, project))]);

export const cv = { address: ru.cv.slice(1), oldAddress: 'Evgen_Prushak_Fullstack.pdf' };
