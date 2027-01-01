import type { ReactNode } from 'react';
import { en } from './en';
import { ru } from './ru';
import type { Content } from './types';

export type CvText = {
  content: Content;
  summary: ReactNode;
  city: string;
  titles: { summary: string; jobs: string; skills: string; education: string; languages: string };
  position: string;
  jobs: { dates: string; name: string; place: string; points: ReactNode[] }[];
  skills: [group: string, list: string][];
  education: { school: string; degree: string };
  languages: string;
};

export const cvs: CvText[] = [
  {
    content: en,
    summary: (
      <>
        I have been building mobile apps and web services for more than five years, with React&nbsp;Native, React and Node.js.
        I have worked on products in fintech, <span className="nowrap">e-commerce</span>, food delivery, sports, healthcare, travel, social networks,
        blockchain and artificial intelligence.
      </>
    ),
    city: 'Minsk, UTC+3',
    titles: { summary: 'Profile', jobs: 'Experience', skills: 'Skills', education: 'Education', languages: 'Languages' },
    position: 'Software Engineer',
    jobs: [
      {
        dates: 'January 2025 – present',
        name: 'Dropp Market (Fancy Tech Group)',
        place: 'Yerevan',
        points: [
          'The app of an online store that brings together premium clothing and footwear from many boutiques.',
          'Wrote a Swift module for the UseDesk support chat: customers write to support without leaving the app.',
          'Built passport forms with validation and photo upload, profile settings, and the list and details of orders.',
          'Connected the home screen to the Strapi CMS, so the team changes it without a new app version.',
          'Added switching between Russian and Armenian, rewrote key animations with Reanimated.',
        ],
      },
      {
        dates: 'February 2024 – January 2025',
        name: 'InvestGo',
        place: 'Moscow',
        points: [
          'An investment platform where people lend money to businesses.',
          'Cut the load time of the heaviest article page from 2.7 to 0.6 seconds (at 9 Mbit/s) by converting 240 images to WebP.',
          'Moved the project from library versions of 2020 to React 18, webpack 5, TypeScript 5 and Node.js 18.',
          'Built a blog with 42 articles, CSV export of transactions, a new registration form and referral pages.',
        ],
      },
      {
        dates: 'November 2022 – February 2024',
        name: 'New Code',
        place: 'Minsk',
        points: [
          'Burger King app in Belarus, 1M+ installs on Google Play: menu and product cards, checkout, payment, delivery, news.',
          'Burger King website: loyalty program, coupons, restaurants; card details are encrypted in the browser.',
          'Zoobazar app, 100K+ installs on Google Play: product catalog, delivery, purchase history, pet profiles.',
        ],
      },
      {
        dates: 'July 2021 – November 2022',
        name: 'Softgreat',
        place: 'Minsk',
        points: [
          'EasyChamp, a platform for sports and gaming tournaments: live events, Stripe payments, leagues and teams.',
          'Calefy, a mobile messaging app.',
        ],
      },
    ],
    skills: [
      ['Mobile', 'React Native, Expo, Reanimated, React Native Paper, MMKV, AsyncStorage, Swift, Kotlin, Fastlane'],
      ['Web', 'TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Sass, Tailwind, Styled Components, MUI, Ant Design, Bootstrap, Motion, Storybook, Figma'],
      ['State and forms', 'Redux Toolkit, Redux-Saga, Zustand, Recoil, React Query, MobX, Effector, Jotai, RxJS, Formik, React Hook Form'],
      ['Server and data', 'Node.js, Express, REST API, GraphQL, Axios, WebSocket, Socket.IO, Stripe, SQL, Prisma, Firebase, Go, Java'],
      ['Testing and delivery', 'Jest, Cypress, ESLint, Prettier, Husky, Docker, Linux, Git, GitLab CI/CD, Webpack, Vite'],
      ['Blockchain', 'Solidity, Ethereum, Web3, Wagmi'],
    ],
    education: { school: 'Belarusian National Technical University, Minsk', degree: 'Engineer' },
    languages: 'Russian, English B2',
  },
  {
    content: ru,
    summary: (
      <>
        Больше пяти лет разрабатываю мобильные приложения и&nbsp;веб-сервисы на&nbsp;React&nbsp;Native, React и&nbsp;Node.js. Работал
        с&nbsp;продуктами в&nbsp;финтехе, <span className="nowrap">e-commerce</span>, доставке еды, спорте, медицине, туризме, соцсетях, блокчейне
        и&nbsp;искусственном интеллекте.
      </>
    ),
    city: 'Минск, UTC+3',
    titles: { summary: 'О себе', jobs: 'Опыт работы', skills: 'Навыки', education: 'Образование', languages: 'Языки' },
    position: 'Software Engineer',
    jobs: [
      {
        dates: 'Январь 2025 — сейчас',
        name: 'Dropp Market (Fancy Tech Group)',
        place: 'Ереван',
        points: [
          'Приложение онлайн-магазина, в котором собраны премиальные одежда и обувь из многих бутиков.',
          'Написал модуль на Swift для чата поддержки UseDesk: покупатели пишут в поддержку, не выходя из приложения.',
          'Сделал паспортные формы с проверкой и загрузкой фото, настройки профиля, список заказов и экран заказа.',
          'Подключил главный экран к Strapi CMS: команда меняет его без новой версии приложения.',
          'Добавил переключение между русским и армянским, переписал основные анимации на Reanimated.',
        ],
      },
      {
        dates: 'Февраль 2024 — январь 2025',
        name: 'InvestGo',
        place: 'Москва',
        points: [
          'Инвестиционная платформа, на которой люди дают займы бизнесу.',
          'Ускорил загрузку самой тяжёлой статьи с 2,7 до 0,6 секунды (при 9 Мбит/с): перевёл 240 изображений в WebP.',
          'Перевёл проект с версий библиотек 2020 года на React 18, webpack 5, TypeScript 5 и Node.js 18.',
          'Сделал блог на 42 статьи, выгрузку операций в CSV, новую форму регистрации и страницы реферальной программы.',
        ],
      },
      {
        dates: 'Ноябрь 2022 — февраль 2024',
        name: 'New Code',
        place: 'Минск',
        points: [
          'Приложение Burger King в Беларуси, 1M+ установок в Google Play: меню и карточки блюд, заказ, оплата, доставка, новости.',
          'Сайт Burger King: программа лояльности, купоны, рестораны; данные карт шифруются в браузере.',
          'Приложение Zoobazar, 100K+ установок в Google Play: каталог, доставка, история покупок, профили питомцев.',
        ],
      },
      {
        dates: 'Июль 2021 — ноябрь 2022',
        name: 'Softgreat',
        place: 'Минск',
        points: [
          'EasyChamp, платформа спортивных и игровых турниров: события в реальном времени, оплата через Stripe, лиги и команды.',
          'Calefy, мобильное приложение для общения.',
        ],
      },
    ],
    skills: [
      ['Мобильная разработка', 'React Native, Expo, Reanimated, React Native Paper, MMKV, AsyncStorage, Swift, Kotlin, Fastlane'],
      ['Веб', 'TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Sass, Tailwind, Styled Components, MUI, Ant Design, Bootstrap, Motion, Storybook, Figma'],
      ['Состояние и формы', 'Redux Toolkit, Redux-Saga, Zustand, Recoil, React Query, MobX, Effector, Jotai, RxJS, Formik, React Hook Form'],
      ['Сервер и данные', 'Node.js, Express, REST API, GraphQL, Axios, WebSocket, Socket.IO, Stripe, SQL, Prisma, Firebase, Go, Java'],
      ['Тесты и доставка', 'Jest, Cypress, ESLint, Prettier, Husky, Docker, Linux, Git, GitLab CI/CD, Webpack, Vite'],
      ['Блокчейн', 'Solidity, Ethereum, Web3, Wagmi'],
    ],
    education: { school: 'Белорусский национальный технический университет, Минск', degree: 'Инженер' },
    languages: 'русский, английский B2',
  },
];
