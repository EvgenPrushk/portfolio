import { appStore, email, googlePlay, links } from './shared';
import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  home: '/en/',
  title: 'Evgen Prushak — React Native Engineer in Minsk, Belarus',
  description:
    'React Native developer in Minsk, Belarus, with more than five years of experience in mobile apps and web services: Burger King, Dropp Market, InvestGo.',
  shareDescription: 'Mobile apps and web services: Burger King, Dropp Market, InvestGo. Projects, experience and contact details.',
  shareAlt: 'Evgen Prushak, React Native engineer. Screens of the Dropp Market and Burger King apps.',
  other: { lang: 'ru', home: '/', name: 'Русский' },
  name: 'Evgen Prushak',
  role: 'React\u00a0Native engineer',
  lead: (
    <>
      I&nbsp;have been building mobile apps and web services for more than five years, with React&nbsp;Native, React and Node.js.
      I&nbsp;worked on the Burger&nbsp;King app in Belarus, which has more than a&nbsp;million installs on Google&nbsp;Play.
    </>
  ),
  place: <>Minsk, UTC+3. Russian, English&nbsp;B2.</>,
  terms: 'Remote, full-time. Start date by agreement.',
  cv: '/Evgen_Prushak_CV_EN.pdf',
  cvLabel: 'CV, PDF in English',
  mainContact: { href: `mailto:${email}`, label: 'Email me' },
  otherContact: { href: links.telegram, label: 'Telegram' },
  networks: [
    { href: links.linkedin, label: 'LinkedIn' },
    { href: links.telegram, label: 'Telegram' },
  ],
  skipLink: 'Skip to content',
  navLabel: 'Sections',
  sections: { portfolio: 'Projects', about: 'Experience', skills: 'Skills', contacts: 'Contact' },
  readCase: 'Read the case',
  allCases: 'All projects',
  nextCase: 'Next:',
  stack: 'Stack',
  zoom: 'Enlarge',
  close: 'Close',
  previousShot: 'Previous screenshot',
  nextShot: 'Next screenshot',
  cases: {
    'dropp-market': {
      kind: 'Mobile app',
      title: 'React Native mobile app',
      description:
        'How the support chat, passport forms, orders and home screen of the Dropp Market app were built with React Native and Swift.',
      lead: 'The app of an online store that brings together premium clothing and footwear from many boutiques.',
      result: <>I&nbsp;built 20&nbsp;of the&nbsp;app’s 35&nbsp;screens and the support chat in Swift</>,
      facts: [
        ['Company', 'Fancy Tech Group, Yerevan'],
        ['Period', <>January&nbsp;– November&nbsp;2025</>],
        [
          'My part',
          <>
            20&nbsp;of 35&nbsp;screens, 11&nbsp;of them information pages; one of the four developers who wrote most of the code from
            January to June&nbsp;2025
          </>,
        ],
        [
          'Industry',
          <>
            <span className="nowrap">e-commerce</span>, fashion
          </>,
        ],
      ],
      shots: [
        {
          alt: 'Home screen of the Dropp Market app: new season banner, women and men switch, product categories',
          caption: 'Home screen. Its content comes from a CMS that I connected to the app.',
        },
        {
          alt: 'Sale section of the Dropp Market app: product cards with old and new prices',
          caption: 'Sale section. One product shows offers from several boutiques.',
        },
        {
          alt: 'Brand page in the Dropp Market app: filters and product cards',
          caption: 'Brand page with filters.',
        },
      ],
      shotsNote: <>Screens from the App&nbsp;Store version of December&nbsp;2026, the work of the whole team.</>,
      stories: [
        {
          title: 'Support chat through a native module',
          text: (
            <>
              The support team answers in UseDesk, which has its own SDK for iOS. I&nbsp;wrote a&nbsp;Swift module that opens the
              UseDesk chat from React&nbsp;Native and passes the customer’s name, phone number and email to the operator. Customers
              stay in the app, and operators see at once who is asking.
            </>
          ),
        },
        {
          title: 'Passport data and orders',
          text: (
            <>
              Orders go through customs, so the app needs passport data, and a&nbsp;photo of the passport for a&nbsp;return.
              I&nbsp;built these forms: checks for Russian and Armenian passports, date pickers and photo upload. I&nbsp;also built
              the screens that change a&nbsp;phone number, email and password, and the list and details of orders.
            </>
          ),
        },
        {
          title: 'A home screen that changes without a release',
          text: (
            <>
              Banners, products, brands and information blocks come from Strapi, a&nbsp;content management system. I&nbsp;connected it to the app,
              so the team changes the home screen without publishing a&nbsp;new version in the stores.
            </>
          ),
        },
        {
          title: 'Two languages and animations',
          text: (
            <>
              I&nbsp;added switching between Russian and Armenian, and rewrote the animations of the tab bar, the menu and the
              screen transitions with Reanimated.
            </>
          ),
        },
      ],
    },
    investgo: {
      kind: 'Web service',
      title: 'React and Node.js web service',
      description:
        'How the heaviest article on the InvestGo investment platform went from 2.7 to 0.6 seconds, and how the project moved to React 18 and webpack 5.',
      lead: 'An investment platform where people lend money to businesses.',
      result: <>The heaviest article opens in 0.6&nbsp;s instead of 2.7&nbsp;s</>,
      facts: [
        ['Company', 'InvestGo, Moscow'],
        [
          'Period',
          <>
            February&nbsp;2024&nbsp;– January&nbsp;2025
          </>,
        ],
        ['My part', <>nearly all frontend changes from April to July&nbsp;2024</>],
        ['Industry', 'fintech, crowdlending'],
      ],
      archive: <>Archived site, January&nbsp;2025</>,
      shots: [
        {
          alt: 'InvestGo home page: “Profitable investments in business” headline and investment offer cards',
          caption: 'Home page, January 2025.',
        },
        {
          alt: 'InvestGo blog front page: latest articles and top articles with illustrations',
          caption: 'The blog that I built in May 2024.',
        },
        {
          alt: 'InvestGo page with all blog articles as a grid of illustrated cards',
          caption: 'All articles on one page, June 2024.',
        },
      ],
      shotsNote: 'The home page comes from the Web Archive, because the site no longer works. The blog pages are rendered from the project’s code.',
      stories: [
        {
          title: 'Articles open up to two seconds faster',
          text: (
            <>
              Illustrations loaded as large PNG and JPEG files, up to 2.6&nbsp;MB per article. I&nbsp;converted 240&nbsp;images to
              WebP and updated the 48&nbsp;pages that use them.
            </>
          ),
          figures: [
            ['0.6\u00a0s', 'to load the heaviest article, instead of 2.7\u00a0s'],
            ['0.2\u00a0MB', 'of images in that article, instead of 2.6\u00a0MB'],
            ['9\u00a0MB', 'for all 240 images, instead of 63\u00a0MB'],
          ],
          note: (
            <>
              Measured in January&nbsp;2027 on the project’s code before and after the change: phone screen, 9&nbsp;Mbit/s, median of
              three runs.
            </>
          ),
        },
        {
          title: 'Current versions instead of 2020',
          text: (
            <>
              The project still ran on library versions from 2020. In April&nbsp;2024 I&nbsp;moved it from React&nbsp;17 to 18, from
              webpack&nbsp;4 to 5, from TypeScript&nbsp;4 to 5 and from Node.js&nbsp;16 to 18, in a&nbsp;test branch first.
            </>
          ),
        },
        {
          title: 'A blog for search engines',
          text: (
            <>
              I&nbsp;built the blog: 42&nbsp;articles, each with its own title and description for search, and lists with
              pagination.
            </>
          ),
        },
        {
          title: 'The investor’s account',
          text: 'I added the export of transactions to CSV, a new registration form and the pages of the referral program.',
        },
      ],
    },
    'burger-king': {
      kind: 'Mobile app and website',
      title: 'React Native app and website',
      description:
        'The Burger King website and React Native app in Belarus: menu, ordering, delivery, loyalty program, and card details that reach the server only encrypted.',
      lead: (
        <>
          The app and the website of Burger&nbsp;King in Belarus: menu, coupons, ordering, delivery and the King&nbsp;Club loyalty
          program.
        </>
      ),
      result: <>More than a&nbsp;million installs on Google&nbsp;Play</>,
      facts: [
        ['Company', <>New&nbsp;Code, Minsk</>],
        [
          'Period',
          <>
            November&nbsp;2022&nbsp;– February&nbsp;2024
          </>,
        ],
        [
          'My part',
          <>
            in the app: menu, checkout with payment and delivery, news and FAQ; on the website: loyalty program, coupons, offers and
            restaurants
          </>,
        ],
        ['Industry', 'restaurants, food delivery'],
        ['Scale', <>1M+ installs on Google&nbsp;Play, 4.6 in the App&nbsp;Store from 5,604&nbsp;ratings (Belarus, January&nbsp;2027)</>],
      ],
      archive: <>Archived website, August&nbsp;2023</>,
      shots: [
        {
          alt: 'King Club screen in the Burger King app: points, status and QR codes',
          caption: 'King Club loyalty program.',
        },
        {
          alt: 'Choosing how to get an order in the Burger King app: delivery, in the restaurant or drive-through',
          caption: 'Ordering: delivery, restaurant or drive-through.',
        },
        {
          alt: 'Offers and news in the Burger King app',
          caption: 'Offers and news.',
        },
        {
          alt: 'Offers section of the Burger King website: cards with burgers and “Order now” buttons',
          caption: 'Offers section of the website, August 2023.',
        },
        {
          alt: 'Page of the Burger King website about the app: “Order in the app” headline, a burger in a phone, store badges',
          caption: 'The website’s page about the app, September 2023.',
        },
      ],
      shotsNote: (
        <>
          App screens from the App&nbsp;Store version of December&nbsp;2026, website from the Web&nbsp;Archive. The website opens only
          in its region.
        </>
      ),
      stories: [
        {
          title: 'The server never sees card details',
          text: (
            <>
              Customers can save a&nbsp;card on the website and pay with it. The form encrypts the number, expiry date and CVC right
              in the browser, with the public key of the payment gateway. Burger&nbsp;King’s server receives only encrypted fields.
            </>
          ),
        },
        {
          title: 'The app, from menu to delivery',
          text: 'I built the menu and product cards, checkout with payment and delivery, and the news and FAQ sections.',
        },
        {
          title: 'The website: loyalty, coupons, restaurants',
          text: (
            <>
              I&nbsp;built the King&nbsp;Club loyalty program, coupons and offers, and the restaurants section, and worked on loading
              speed.
            </>
          ),
        },
      ],
    },
  },
  articles: 'Articles',
  texts: {
    cookie: {
      title: 'Cookies and visit statistics',
      description:
        'Which cookies reactnative.by saves, what Yandex Metrica receives, how long your consent lasts and how to withdraw it.',
    },
    'reanimated-jest-worker-id': {
      title: 'Reanimated crashes after the move to Expo SDK\u00a055: a\u00a0Babel plugin is to blame',
      description:
        'Where “Tried to synchronously call a non-worklet function addListener” comes from, how to check the bundle in a minute and how to fix it.',
    },
  },
  about: {
    photoAlt: 'Evgen Prushak',
    text: (
      <>
        I&nbsp;have worked on products in fintech, <span className="nowrap">e-commerce</span>, food delivery, sports, travel, social
        networks, blockchain and artificial intelligence.
      </>
    ),
    otherProjects: (
      <>
        Two more projects: a&nbsp;<span className="nowrap">web app</span> where AI repaints a&nbsp;3D&nbsp;model and the user mints it
        as an&nbsp;NFT (2025), and a&nbsp;booking service for fishing and recreation <span className="nowrap">(2023–2024)</span>.
      </>
    ),
    facts: [
      ['Education', 'Belarusian National Technical University, engineer'],
      ['Languages', <>Russian, English&nbsp;B2</>],
    ],
    jobs: [
      {
        id: 'staff-app',
        dates: <>Since November&nbsp;2025</>,
        name: 'Grocery store chain',
        place: 'App and website for the staff',
        text: (
          <>
            Shift schedules, <span className="nowrap">checklists</span> and notifications. I&nbsp;moved the app from Expo&nbsp;SDK&nbsp;53
            to&nbsp;58 and from React&nbsp;Native&nbsp;0.79 to&nbsp;0.88, started the automated tests of the app and the website with Detox
            and Playwright, and develop <span className="nowrap">push notifications</span>.
          </>
        ),
      },
      {
        dates: <>January&nbsp;– November&nbsp;2025</>,
        name: 'Dropp Market',
        place: 'Fancy Tech Group, Yerevan',
        text: 'The app of an online store of premium clothing and footwear: support chat, passport forms, orders, home screen.',
        caseId: 'dropp-market',
      },
      {
        dates: (
          <>
            February&nbsp;2024&nbsp;– January&nbsp;2025
          </>
        ),
        name: 'InvestGo',
        place: 'Moscow',
        text: 'An investment platform: faster pages, current library versions, a blog and the investor’s account.',
        caseId: 'investgo',
      },
      {
        dates: (
          <>
            November&nbsp;2022&nbsp;– February&nbsp;2024
          </>
        ),
        name: 'New Code',
        place: 'Minsk',
        text: <>The Burger&nbsp;King app and website in Belarus.</>,
        caseId: 'burger-king',
        products: [
          {
            id: 'zoobazar',
            name: 'Zoobazar',
            text: (
              <>
                The app of a&nbsp;pet store chain: product catalog, delivery, purchase history and pet profiles. 100K+ installs on
                Google&nbsp;Play, 4.8 in the App&nbsp;Store from 4,076&nbsp;ratings (Belarus, January&nbsp;2027).
              </>
            ),
            links: [
              { href: 'https://apps.apple.com/by/app/id6450260662', label: appStore },
              { href: 'https://play.google.com/store/apps/details?id=com.zoobazar', label: googlePlay },
            ],
          },
        ],
      },
      {
        dates: (
          <>
            July&nbsp;2021&nbsp;– November&nbsp;2022
          </>
        ),
        name: 'Softgreat',
        place: 'Minsk',
        products: [
          {
            id: 'easychamp',
            name: 'EasyChamp',
            text: 'A platform for sports and gaming tournaments: live events, Stripe payments, and the sections of leagues, championships and teams.',
            links: [{ href: 'https://easychamp.com/', label: 'easychamp.com' }],
          },
          { id: 'calefy', name: 'Calefy', text: 'A mobile messaging app.', links: [] },
        ],
      },
    ],
  },
  staffApp: 'staff app',
  skills: {
    'react-native': 'Mobile',
    web: 'Web',
    state: 'State and forms',
    backend: 'Server and payments',
    tests: 'Testing',
  },
  usedIn: 'Used in:',
  site: {
    title: 'How this site is built',
    text: (
      <>
        React&nbsp;19, React&nbsp;Router and TypeScript, built with Vite. Each page is ready HTML: the text appears before any script
        runs and can be read without JavaScript. Before every release, the build checks links, images, both languages and page weight.
      </>
    ),
    figures: [
      ['100', 'of 100 in Lighthouse for performance, accessibility, best practices and search'],
      ['272\u00a0KB', 'for the first visit on a phone'],
      ['0.7\u00a0s', 'to the first text on a slow 4G connection'],
    ],
    note: 'Measured in January 2027 on the live site.',
    code: 'Code on GitHub',
  },
  contactsNote: (
    <>
      Have a question or an offer? Write to me. If I&nbsp;don’t reply to your email within 24&nbsp;hours, message or call me on
      Telegram.
    </>
  ),
  consent: {
    title: 'Visit statistics',
    text: 'May Yandex Metrica count your visit? It saves cookies.',
    details: 'Details',
    allow: 'Allow',
    decline: 'Decline',
    about: 'About cookies',
    settings: 'Cookie settings',
  },
};
