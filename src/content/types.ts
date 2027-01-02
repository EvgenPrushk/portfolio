import type { ReactNode } from 'react';

export type SectionId = 'portfolio' | 'about' | 'skills' | 'contacts';

export type CaseId = 'dropp-market' | 'investgo' | 'burger-king';

export type TextId = 'cookie' | 'reanimated-jest-worker-id';

export type ImageId =
  | 'portrait'
  | 'dropp-home'
  | 'dropp-sale'
  | 'dropp-brand'
  | 'investgo-site'
  | 'investgo-blog'
  | 'investgo-posts'
  | 'bk-club'
  | 'bk-order'
  | 'bk-offers'
  | 'bk-site-offers'
  | 'bk-site-app';

export type SkillId = 'react-native' | 'web' | 'state' | 'backend' | 'tests';

export type Row = [term: ReactNode, text: ReactNode];

export type Figure = [value: string, text: ReactNode];

export type Shot = { alt: string; caption: ReactNode };

export type Story = { title: ReactNode; text: ReactNode; figures?: Figure[]; note?: ReactNode };

export type CaseText = {
  kind: string;
  title: string;
  description: string;
  lead: ReactNode;
  result: ReactNode;
  facts: Row[];
  shots: Shot[];
  shotsNote: ReactNode;
  stories: Story[];
  archive?: ReactNode;
};

export type Contact = { href: string; label: ReactNode };

export type Product = { id: string; name: string; text: ReactNode; links: { href: string; label: string }[] };

export type Job = { id?: string; dates: ReactNode; name: string; place: string; text?: ReactNode; caseId?: CaseId; products?: Product[] };

export type Content = {
  lang: 'ru' | 'en';
  home: '/' | '/en/';
  title: string;
  description: string;
  shareDescription: string;
  shareAlt: string;
  other: { lang: 'ru' | 'en'; home: '/' | '/en/'; name: string };
  name: string;
  role: string;
  lead: ReactNode;
  place: ReactNode;
  terms: string;
  cv: string;
  cvLabel: string;
  mainContact: Contact;
  otherContact: Contact;
  networks: Contact[];
  skipLink: string;
  navLabel: string;
  sections: Record<SectionId, string>;
  readCase: string;
  allCases: string;
  nextCase: string;
  stack: string;
  zoom: string;
  close: string;
  previousShot: string;
  nextShot: string;
  cases: Record<CaseId, CaseText>;
  articles: string;
  texts: Record<TextId, { title: string; description: string }>;
  about: { photoAlt: string; text: ReactNode; otherProjects: ReactNode; facts: Row[]; jobs: Job[] };
  staffApp: string;
  skills: Record<SkillId, ReactNode>;
  usedIn: ReactNode;
  site: { title: string; text: ReactNode; figures: Figure[]; note: ReactNode; code: ReactNode };
  contactsNote: ReactNode;
  consent: {
    title: string;
    text: ReactNode;
    details: string;
    allow: string;
    decline: string;
    about: string;
    settings: string;
  };
};
