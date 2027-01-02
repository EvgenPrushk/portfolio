import type { ReactNode } from 'react';
import { en } from './en';
import { ru } from './ru';
import { cases } from './shared';
import type { CaseId, Content } from './types';

export type CvText = {
  content: Content;
  summary: ReactNode;
  city: string;
  titles: { summary: string; jobs: string; otherProjects: string; skills: string; education: string; languages: string };
  position: string;
  jobs: { dates: string; name: string; place?: string; points: ReactNode[]; stack?: string }[];
  otherProjects: ReactNode[];
  skills: [group: string, list: string][];
  education: { school: string; degree: string };
  languages: string;
};

const stackOf = (id: CaseId) => cases.find((project) => project.id === id)!.stack;

const staffAppStack =
  'React Native, Expo, TypeScript, GraphQL, Node.js, SQL, Styled Components, MMKV, Jest, Detox, Playwright';

export const cvs: CvText[] = [
  {
    content: en,
    summary: (
      <>
        I have been building mobile apps and web services for more than five years, with React&nbsp;Native, React and Node.js.
        I have worked on products in fintech, <span className="nowrap">e-commerce</span>, food delivery, sports, travel, social networks, blockchain
        and AI.
      </>
    ),
    city: 'Minsk, UTC+3',
    titles: {
      summary: 'Profile',
      jobs: 'Experience',
      otherProjects: 'Other projects',
      skills: 'Skills',
      education: 'Education',
      languages: 'Languages',
    },
    position: 'Software Engineer',
    jobs: [
      {
        dates: 'November 2025 – present',
        name: 'staff app of a grocery store chain',
        points: [
          'App and website: shift schedules, checklists, notifications.',
          'Moved the app from Expo SDK 53 to 58 and from React Native 0.79 to 0.88.',
          'Started the automated tests: Detox for the app, Playwright for the website. Develop push notifications.',
        ],
        stack: staffAppStack,
      },
      {
        dates: 'January – November 2025',
        name: 'Dropp Market (Fancy Tech Group)',
        place: 'Yerevan',
        points: [
          'The app of an online store that brings together premium clothing and footwear from many boutiques.',
          'Built 20 of the app’s 35 screens, including passport forms with photo upload, profile settings and orders.',
          'Wrote a Swift module for the UseDesk support chat: customers write to support without leaving the app.',
          'Connected the home screen to the Strapi CMS, so the team changes it without a new app version.',
          'Added switching between Russian and Armenian, rewrote key animations with Reanimated.',
        ],
        stack: stackOf('dropp-market'),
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
        stack: stackOf('investgo'),
      },
      {
        dates: 'November 2022 – February 2024',
        name: 'New Code',
        place: 'Minsk',
        points: [
          'Burger King app in Belarus, 1M+ installs on Google Play: menu, checkout, payment, delivery, news.',
          'Burger King website: loyalty program, coupons, restaurants; card details are encrypted in the browser.',
          'Zoobazar app, 100K+ installs on Google Play: product catalog, delivery, purchase history, pet profiles.',
        ],
        stack: stackOf('burger-king'),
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
    otherProjects: [
      'Web app where AI repaints a 3D model and the user mints it as an NFT (2025). Next.js, Babylon.js, Wagmi.',
      'Booking service for fishing and recreation (2023–2024): club cards, photo upload. React, Redux Toolkit.',
    ],
    skills: [
      ['Mobile', 'React Native, Expo, Reanimated, MMKV, AsyncStorage, Swift, Fastlane'],
      ['Web', 'TypeScript, JavaScript, React, Next.js, HTML, CSS, Sass, Tailwind, Styled Components'],
      ['State and forms', 'Redux Toolkit, Redux-Saga, Recoil, React Query, MobX, Jotai, React Hook Form, Formik'],
      ['Server and data', 'Node.js, Express, REST API, GraphQL, Axios, WebSocket, Socket.IO, Stripe, SQL, Firebase'],
      ['Testing and delivery', 'Detox, Playwright, Jest, Storybook, ESLint, Docker, Git, GitLab CI/CD, Webpack, Vite'],
    ],
    education: { school: 'Belarusian National Technical University, Minsk', degree: 'Engineer' },
    languages: 'Russian, English B2',
  },
  {
    content: ru,
    summary: (
      <>
        Больше пяти лет разрабатываю мобильные приложения и&nbsp;веб-сервисы на&nbsp;React&nbsp;Native, React и&nbsp;Node.js. Работал
        с&nbsp;продуктами в&nbsp;финтехе, <span className="nowrap">e-commerce</span>, доставке еды, спорте, туризме, соцсетях, блокчейне и&nbsp;ИИ.
      </>
    ),
    city: 'Минск, UTC+3',
    titles: {
      summary: 'О себе',
      jobs: 'Опыт работы',
      otherProjects: 'Другие проекты',
      skills: 'Навыки',
      education: 'Образование',
      languages: 'Языки',
    },
    position: 'Software Engineer',
    jobs: [
      {
        dates: 'Ноябрь 2025 — сейчас',
        name: 'приложение для сотрудников сети продуктовых магазинов',
        points: [
          'Приложение и сайт: графики смен, чек-листы, уведомления.',
          'Перевёл приложение с Expo SDK 53 на 58 и с React Native 0.79 на 0.88.',
          'Начал автотесты: Detox для приложения, Playwright для сайта. Развиваю push-уведомления.',
        ],
        stack: staffAppStack,
      },
      {
        dates: 'Январь — ноябрь 2025',
        name: 'Dropp Market (Fancy Tech Group)',
        place: 'Ереван',
        points: [
          'Приложение онлайн-магазина, в котором собраны премиальные одежда и обувь из многих бутиков.',
          'Сделал 20 из 35 экранов, в том числе паспортные формы с загрузкой фото, настройки профиля и заказы.',
          'Написал модуль на Swift для чата поддержки UseDesk: покупатели пишут в поддержку, не выходя из приложения.',
          'Подключил главный экран к Strapi CMS: команда меняет его без новой версии приложения.',
          'Добавил переключение между русским и армянским, переписал основные анимации на Reanimated.',
        ],
        stack: stackOf('dropp-market'),
      },
      {
        dates: 'Февраль 2024 — январь 2025',
        name: 'InvestGo',
        place: 'Москва',
        points: [
          'Инвестиционная платформа, на которой люди дают займы бизнесу.',
          'Ускорил загрузку самой тяжёлой статьи с 2,7 до 0,6 секунды (при 9 Мбит/с): перевёл 240 изображений в WebP.',
          'Перевёл проект с версий библиотек 2020 года на React 18, webpack 5, TypeScript 5 и Node.js 18.',
          'Сделал блог на 42 статьи, выгрузку операций в CSV, новую регистрацию и страницы реферальной программы.',
        ],
        stack: stackOf('investgo'),
      },
      {
        dates: 'Ноябрь 2022 — февраль 2024',
        name: 'New Code',
        place: 'Минск',
        points: [
          'Приложение Burger King в Беларуси, 1M+ установок в Google Play: меню, заказ, оплата, доставка, новости.',
          'Сайт Burger King: программа лояльности, купоны, рестораны; данные карт шифруются в браузере.',
          'Приложение Zoobazar, 100K+ установок в Google Play: каталог, доставка, история покупок, профили питомцев.',
        ],
        stack: stackOf('burger-king'),
      },
      {
        dates: 'Июль 2021 — ноябрь 2022',
        name: 'Softgreat',
        place: 'Минск',
        points: [
          'EasyChamp, платформа спортивных турниров: события в реальном времени, оплата через Stripe, лиги, команды.',
          'Calefy, мобильное приложение для общения.',
        ],
      },
    ],
    otherProjects: [
      'Веб-приложение: ИИ перекрашивает 3D-модель, пользователь выпускает её как NFT (2025). Babylon.js, Wagmi.',
      'Сервис бронирования рыбалки и мест отдыха (2023–2024): клубные карты, загрузка фото. React, Redux Toolkit.',
    ],
    skills: [
      ['Мобильная разработка', 'React Native, Expo, Reanimated, MMKV, AsyncStorage, Swift, Fastlane'],
      ['Веб', 'TypeScript, JavaScript, React, Next.js, HTML, CSS, Sass, Tailwind, Styled Components'],
      ['Состояние и формы', 'Redux Toolkit, Redux-Saga, Recoil, React Query, MobX, Jotai, React Hook Form, Formik'],
      ['Сервер и данные', 'Node.js, Express, REST API, GraphQL, Axios, WebSocket, Socket.IO, Stripe, SQL, Firebase'],
      ['Тесты и доставка', 'Detox, Playwright, Jest, Storybook, ESLint, Docker, Git, GitLab CI/CD, Webpack, Vite'],
    ],
    education: { school: 'Белорусский национальный технический университет, Минск', degree: 'Инженер' },
    languages: 'русский, английский B2',
  },
];
