import type { ProjectId, SkillId } from './types';

/** Everything that is the same in both languages. */

export const links = {
  telegram: 'https://t.me/angelmaximalist',
  github: 'https://github.com/EvgenPrushk',
  linkedin: 'https://www.linkedin.com/in/evgen-prushak-631025a0/',
  instagram: 'https://www.instagram.com/angelmaximalist/',
  cv: '/Evgen_Prushak_Fullstack.pdf',
};

export const email = 'ogmprushak@gmail.com';

export type Project = {
  id: ProjectId;
  name: string;
  /** Screen for the card at the top of the page. Projects without it have no card. */
  tile?: string;
  links: { href: string; label?: string }[];
  /** File names in public/images/work, without the size. */
  screens: string[];
  /** The screens are 16:10 website shots, not 4:5 app screens. */
  wide?: boolean;
  stack?: string;
};

const appStore = 'App\u00a0Store';
const googlePlay = 'Google\u00a0Play';

export const projects: Project[] = [
  {
    id: 'dropp-market',
    name: 'Dropp Market',
    tile: 'dropp-home',
    links: [
      { href: 'https://apps.apple.com/us/app/id6741807175', label: appStore },
      { href: 'https://play.google.com/store/apps/details?id=com.droppmarket.app', label: googlePlay },
    ],
    screens: ['dropp-sale', 'dropp-cart'],
    stack: 'React Native, Reanimated, Zustand, AsyncStorage, Swift, Kotlin',
  },
  {
    id: 'investgo',
    name: 'InvestGo',
    links: [{ href: 'https://web.archive.org/web/20250108183247/https://investgo.ru/' }],
    screens: ['investgo-site'],
    wide: true,
    stack: 'React, TypeScript, Recoil, Express, Sass, Webpack, Compression, React Datepicker',
  },
  {
    id: 'burger-king-app',
    name: 'Burger King',
    tile: 'burger-king-club',
    links: [
      { href: 'https://apps.apple.com/by/app/burger-king-belarus/id1449230126', label: appStore },
      { href: 'https://play.google.com/store/apps/details?id=com.tapston.burgerking', label: googlePlay },
    ],
    screens: ['burger-king-delivery', 'burger-king-promo'],
    stack: 'React Native, Expo, Redux Toolkit, Reanimated, Formik, AsyncStorage',
  },
  {
    id: 'burger-king-web',
    name: 'Burger King',
    links: [{ href: 'https://burger-king.by/', label: 'burger-king.by' }],
    screens: [],
    stack: 'Next.js, React, Redux, Formik, React Hook Form, Swiper, Day.js, React Code Input',
  },
  {
    id: 'zoobazar',
    name: 'Zoobazar',
    tile: 'zoobazar-catalog',
    links: [
      { href: 'https://apps.apple.com/by/app/id6450260662', label: appStore },
      { href: 'https://play.google.com/store/apps/details?id=com.zoobazar', label: googlePlay },
    ],
    screens: ['zoobazar-profile', 'zoobazar-delivery'],
  },
  {
    id: 'easychamp',
    name: 'EasyChamp',
    links: [{ href: 'https://easychamp.com/', label: 'easychamp.com' }],
    screens: [],
    stack: 'React, Redux, Socket.IO, Styled Components, Framer Motion, Webpack, Jest',
  },
];

/** `tech` is here when it needs no translation. */
export const skills: { id: SkillId; tech?: string; usedIn: ProjectId[] }[] = [
  {
    id: 'react-native',
    tech: 'React Native, Expo, Reanimated, Swift, Kotlin, MMKV, AsyncStorage, React Native Paper',
    usedIn: ['dropp-market', 'burger-king-app'],
  },
  { id: 'architecture', usedIn: ['dropp-market', 'investgo'] },
  { id: 'performance', usedIn: ['investgo', 'burger-king-web'] },
  {
    id: 'frontend',
    tech: 'TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Sass, Tailwind, Styled Components, MUI, Ant Design, Bootstrap, Motion, Storybook, Axios, Figma',
    usedIn: ['burger-king-web', 'investgo', 'easychamp'],
  },
  {
    id: 'state',
    tech: 'Redux Toolkit, Redux-Saga, Zustand, MobX, Effector, Recoil, Jotai, RxJS',
    usedIn: ['dropp-market', 'burger-king-app', 'investgo'],
  },
  {
    id: 'backend',
    tech: 'Node.js, Express, REST API, GraphQL, WebSocket, Stripe, Go, Java',
    usedIn: ['investgo', 'easychamp'],
  },
  { id: 'databases', tech: 'SQL, Prisma, Firebase', usedIn: [] },
  { id: 'testing', tech: 'Jest, Cypress, ESLint, Prettier, Husky', usedIn: ['easychamp'] },
  { id: 'devops', tech: 'Docker, Linux, Git, GitLab CI/CD, Fastlane, Webpack, Vite', usedIn: [] },
  { id: 'web3', tech: 'Solidity, Ethereum, Web3, Wagmi', usedIn: [] },
];
