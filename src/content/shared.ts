import type { CaseId, Content, ImageId, SkillId } from './types';

export const origin = 'https://reactnative.by';

export const email = 'ogmprushak@gmail.com';

export const links = {
  telegram: 'https://t.me/angelmaximalist',
  linkedin: 'https://www.linkedin.com/in/evgen-prushak-631025a0/',
  github: 'https://github.com/EvgenPrushk',
  code: 'https://github.com/EvgenPrushk/portfolio',
};

const phone = { folder: 'work/', widths: [320, 480, 720, 960], height: 1536 };
const website = { folder: 'work/', widths: [720, 1440], height: 900 };

export const images: Record<ImageId, { folder: string; widths: number[]; height: number }> = {
  portrait: { folder: '', widths: [125, 250], height: 250 },
  'dropp-home': phone,
  'dropp-sale': phone,
  'dropp-brand': phone,
  'investgo-site': website,
  'investgo-blog': website,
  'investgo-posts': website,
  'bk-club': phone,
  'bk-order': phone,
  'bk-offers': phone,
  'bk-site-offers': website,
  'bk-site-app': website,
};

export const isWebsite = (image: ImageId) => images[image] === website;

export const imageFile = (image: ImageId) => {
  const { folder, widths } = images[image];
  return `/images/${folder}${image}-${widths.at(-1)}.webp`;
};

export type Case = {
  id: CaseId;
  name: string;
  links: { href: string; label?: string }[];
  cover: ImageId[];
  shots: ImageId[];
  stack: string;
};

export const appStore = 'App\u00a0Store';
export const googlePlay = 'Google\u00a0Play';

export const cases: Case[] = [
  {
    id: 'dropp-market',
    name: 'Dropp Market',
    links: [
      { href: 'https://apps.apple.com/us/app/id6741807175', label: appStore },
      { href: 'https://play.google.com/store/apps/details?id=com.droppmarket.app', label: googlePlay },
    ],
    cover: ['dropp-home', 'dropp-sale', 'dropp-brand'],
    shots: ['dropp-home', 'dropp-sale', 'dropp-brand'],
    stack: 'React Native, Expo, TypeScript, Reanimated, Zustand, React Query, React Hook Form, Swift, Kotlin',
  },
  {
    id: 'investgo',
    name: 'InvestGo',
    links: [{ href: 'https://web.archive.org/web/20250108183247/https://investgo.ru/' }],
    cover: ['investgo-site'],
    shots: ['investgo-site', 'investgo-blog', 'investgo-posts'],
    stack: 'React, TypeScript, Recoil, Node.js, Express, Sass, Webpack',
  },
  {
    id: 'burger-king',
    name: 'Burger King',
    links: [
      { href: 'https://apps.apple.com/by/app/burger-king-belarus/id1449230126', label: appStore },
      { href: 'https://play.google.com/store/apps/details?id=com.tapston.burgerking', label: googlePlay },
      { href: 'https://burger-king.by/', label: 'burger-king.by' },
      { href: 'https://web.archive.org/web/20230803205215/https://burger-king.by/novinki-i-aktsii/' },
    ],
    cover: ['bk-site-offers', 'bk-club', 'bk-order'],
    shots: ['bk-club', 'bk-order', 'bk-offers', 'bk-site-offers', 'bk-site-app'],
    stack: 'React Native, Expo, Next.js, React, TypeScript, Redux Toolkit, Reanimated, Formik, React Hook Form',
  },
];

export const skills: { id: SkillId; tech: string; usedIn: (CaseId | 'easychamp')[] }[] = [
  { id: 'react-native', tech: 'React Native, Expo, Reanimated, Swift, Kotlin', usedIn: ['dropp-market', 'burger-king'] },
  { id: 'web', tech: 'TypeScript, React, Next.js, Sass, Webpack', usedIn: ['burger-king', 'investgo'] },
  {
    id: 'state',
    tech: 'Redux Toolkit, Zustand, Recoil, React Query, Formik, React Hook Form',
    usedIn: ['dropp-market', 'burger-king', 'investgo'],
  },
  { id: 'backend', tech: 'Node.js, Express, Stripe, Socket.IO', usedIn: ['investgo', 'easychamp'] },
];

export const casePath = (home: Content['home'], id: CaseId) => `${home}${id}/`;

export const pageInfo = (content: Content, project?: Case) =>
  project
    ? {
        path: casePath(content.home, project.id),
        title: `${project.name}: ${content.cases[project.id].kind.toLowerCase()} — ${content.name}`,
        description: content.cases[project.id].description,
      }
    : { path: content.home, title: content.title, description: content.description };
