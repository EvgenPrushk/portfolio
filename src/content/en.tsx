import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  title: 'Evgen Prushak — Fullstack Engineer, React Native Specialist',
  home: '/en/',
  otherLanguage: { lang: 'ru', href: '/', name: 'Русский' },
  name: 'Evgen Prushak',
  role: <>React&nbsp;Native developer, Fullstack&nbsp;engineer</>,
  lead: (
    <>
      For more than five years I have built mobile apps and web services, including Burger&nbsp;King and Dropp&nbsp;Market, each
      with an audience of a&nbsp;million or more. I&nbsp;solve architecture, payment and performance problems.
    </>
  ),
  skipLink: 'Skip to content',
  navLabel: 'Sections',
  sections: { portfolio: 'Projects', skills: 'Skills', about: 'Experience', contacts: 'Contact' },
  telegramLink: <>Message on&nbsp;Telegram</>,
  cvButton: 'CV in Russian',
  cvLabel: 'CV, download PDF in Russian',
  results: {
    title: 'Results',
    list: [
      ['−2\u00a0s', 'load time', 'investgo'],
      ['+20%', 'service audience', 'investgo'],
      ['+$100K', 'client profit', 'burger-king-app'],
      ['1M+', 'catalog audience', 'dropp-market'],
    ],
    totals: [
      ['5+ years', 'of experience'],
      ['16', 'completed projects'],
      ['10+', 'clients'],
    ],
  },
  projectsNote: (
    <>
      What I did in each product, and with which technologies. App screens come from the current App&nbsp;Store versions, the
      InvestGo screenshot from the Web Archive.
    </>
  ),
  facts: { company: 'Company', period: 'Period', industry: 'Industry', scale: 'Scale' },
  caseTitles: { tasks: 'What I did', result: 'Result', stack: 'Stack' },
  projects: {
    'dropp-market': {
      kind: 'Mobile app',
      company: 'Fancy Tech Group, Yerevan',
      period: <>since January&nbsp;2025</>,
      industry: 'e-commerce, fashion',
      scale: 'audience of 1M+',
      tile: { scale: 'Audience of 1M+', alt: 'Dropp Market app home screen: new collection and product categories' },
      lead: 'The app of a premium online catalog of clothing and footwear.',
      alts: ['Sale section in the Dropp Market app with product cards and prices', 'Shopping cart in the Dropp Market app'],
      tasks: [
        ['Architecture', 'Software design of the mobile app'],
        ['Support', 'Udesk platform integration'],
        ['Sections', 'Orders, profile, FAQ'],
      ],
      result: 'Customer support is automated',
    },
    investgo: {
      kind: 'Web service',
      company: 'InvestGo, Moscow',
      period: <>February&nbsp;2024&nbsp;– January&nbsp;2025</>,
      industry: 'fintech, crowdfunding',
      linkLabel: <>Archived site, January&nbsp;2025</>,
      lead: 'An investment platform that helps people raise funding and support projects.',
      alts: ['InvestGo home page: “Profitable investments in business” headline and investment offer cards'],
      tasks: [
        ['Performance', 'Image optimization, server response compression'],
        ['Payments', 'Payment system optimization'],
        ['Authorization', 'New sign-in system'],
        ['Development', 'Project migration and new sections'],
      ],
      result: <>Loads 2&nbsp;seconds faster, audience up&nbsp;20%</>,
    },
    'burger-king-app': {
      kind: 'Mobile app',
      company: <>New&nbsp;Code, Minsk</>,
      period: <>November&nbsp;2022&nbsp;– February&nbsp;2024</>,
      industry: 'restaurants, food delivery',
      scale: <>1M+ installs on Google&nbsp;Play</>,
      tile: { scale: <>1M+ installs on Google&nbsp;Play</>, alt: 'King Club loyalty screen in the Burger King app' },
      lead: <>The Burger&nbsp;King app in Belarus: menu, offers, ordering and delivery.</>,
      alts: [
        'Choosing how to get an order in the Burger King app: delivery, in the restaurant or drive-through',
        'Offers and news section in the Burger King app',
      ],
      tasks: [
        ['Menu', 'Menu screens and product cards'],
        ['Ordering', 'Checkout, payment, delivery'],
        ['Content', 'News and FAQ'],
      ],
      result: <>+$100K in profit for Burger&nbsp;King from work on the app and website</>,
    },
    'burger-king-web': {
      kind: 'Website',
      company: <>New&nbsp;Code, Minsk</>,
      period: <>November&nbsp;2022&nbsp;– February&nbsp;2024</>,
      industry: 'restaurants, food delivery',
      lead: <>The Burger&nbsp;King website in Belarus: menu, restaurants, coupons and a loyalty program.</>,
      alts: [],
      tasks: [
        ['Payment security', 'Payment card data encryption'],
        ['Loyalty', 'Loyalty program, coupons, offers'],
        ['Restaurants', 'Restaurant section'],
        ['Performance', 'Website optimization'],
      ],
      mention: <>Burger&nbsp;King website</>,
    },
    zoobazar: {
      kind: 'Mobile app',
      company: <>New&nbsp;Code, Minsk</>,
      period: <>November&nbsp;2022&nbsp;– February&nbsp;2024</>,
      industry: 'e-commerce, pet supplies',
      scale: <>100K+ installs on Google&nbsp;Play</>,
      tile: {
        scale: <>100K+ installs on Google&nbsp;Play</>,
        alt: 'Zoobazar app catalog: cats, dogs, rodents, birds, fish, pet pharmacy',
      },
      lead: 'The app of a pet store chain: catalog, delivery and a personal account with pet profiles.',
      alts: ['Zoobazar account screen: favorites, my pets, bonuses and orders', 'Courier delivery checkout in the Zoobazar app'],
      tasks: [
        ['Shopping', 'Product catalog, delivery, purchase history'],
        ['Pets', 'Pet profile section'],
        ['Payment security', 'Payment card data encryption'],
      ],
    },
    easychamp: {
      kind: 'Web platform',
      company: 'Softgreat, Minsk',
      period: <>July&nbsp;2021&nbsp;– November&nbsp;2022</>,
      industry: 'sports, tournaments',
      lead: 'A platform for organizers and participants of sports and gaming tournaments.',
      alts: [],
      tasks: [
        ['Real time', 'Live events'],
        ['Payments', 'Stripe integration'],
        ['Tournaments', 'League, championship and team sections'],
      ],
    },
  },
  usedIn: 'Used in:',
  skills: {
    'react-native': { title: 'React Native' },
    architecture: { title: 'Architecture', tech: 'Mobile app architecture, Feature-Sliced Design, project migration' },
    performance: { title: 'Performance', tech: 'Load time, image optimization, server response compression' },
    frontend: { title: 'Frontend' },
    state: { title: 'State management' },
    backend: { title: 'Backend' },
    databases: { title: 'Databases' },
    testing: { title: 'Testing and code quality' },
    devops: { title: 'DevOps and infrastructure' },
    web3: { title: 'Blockchain and Web3' },
  },
  approach: {
    title: 'Engineering approach',
    list: [
      [
        'Measure first, then optimize',
        <>
          I&nbsp;watch performance from the start of a project. Data decides what to optimize: what exactly is slow, and how much
          faster it became.
        </>,
      ],
      [
        'Architecture that holds up as the product grows',
        <>
          I&nbsp;apply SOLID, DRY and KISS where they make the next change easier. A&nbsp;new feature can be added without rewriting
          the old one.
        </>,
      ],
      ['Reliability in production', 'Automated tests, linters and CI check the code before users see it.'],
      [
        'Decisions that start from the business goal',
        <>Before choosing a technology, I&nbsp;find out which metric it should move.</>,
      ],
    ],
  },
  about: {
    photoAlt: 'Portrait of Evgen Prushak',
    text: (
      <>
        I&nbsp;have worked on products in fintech, e-commerce, food delivery, sports, healthcare, travel, social networks,
        blockchain and artificial intelligence.
      </>
    ),
    facts: [
      ['City', 'Minsk'],
      ['Education', 'Belarusian National Technical University, engineer'],
      ['Languages', <>Russian, English&nbsp;B2</>],
    ],
    jobs: [
      {
        dates: <>Since January&nbsp;2025</>,
        name: 'Dropp Market',
        place: 'Software Engineer, Fancy Tech Group, Yerevan',
        text: 'Mobile app of a premium online catalog with an audience of 1M+.',
      },
      {
        dates: <>February&nbsp;2024&nbsp;– January&nbsp;2025</>,
        name: 'InvestGo',
        place: 'Software Engineer, Moscow',
        text: 'Investment service, one of the top 10 crowdfunding platforms in the CIS.',
      },
      {
        dates: <>November&nbsp;2022&nbsp;– February&nbsp;2024</>,
        name: 'New Code',
        place: 'Software Engineer, Minsk',
        text: <>Burger&nbsp;King website and mobile app, Zoobazar mobile app.</>,
      },
      {
        dates: <>July&nbsp;2021&nbsp;– November&nbsp;2022</>,
        name: 'Softgreat',
        place: 'Software Engineer, Minsk',
        text: 'EasyChamp sports platform and the Calefy messaging app.',
      },
    ],
  },
  contactsNote: (
    <>
      Have a question or an offer? Write to me. If I&nbsp;don’t reply to your email within 24&nbsp;hours, message or call me on
      Telegram.
    </>
  ),
};
