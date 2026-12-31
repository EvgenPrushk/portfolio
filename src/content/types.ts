import type { ReactNode } from 'react';

export type SectionId = 'portfolio' | 'skills' | 'about' | 'contacts';

export type ProjectId = 'dropp-market' | 'investgo' | 'burger-king-app' | 'burger-king-web' | 'zoobazar' | 'easychamp';

export type SkillId =
  | 'react-native'
  | 'architecture'
  | 'performance'
  | 'frontend'
  | 'state'
  | 'backend'
  | 'databases'
  | 'testing'
  | 'devops'
  | 'web3';

/** A row of a definition list. */
export type Row = [term: ReactNode, text: ReactNode];

export type ProjectText = {
  kind: string;
  company: ReactNode;
  period: ReactNode;
  industry: string;
  scale?: ReactNode;
  /** For the card on the first screen. */
  tile?: { scale: ReactNode; alt: string };
  /** For a link that has no label in shared.ts. */
  linkLabel?: ReactNode;
  lead: ReactNode;
  /** One text for each screen, in the same order as in shared.ts. */
  alts: string[];
  tasks: Row[];
  result?: ReactNode;
  /** How the skills section refers to the project, if not by its name. */
  mention?: ReactNode;
};

/** Everything that differs between the languages. A missing text is a type error. */
export type Content = {
  lang: string;
  title: string;
  home: string;
  otherLanguage: { lang: string; href: string; name: string };
  name: string;
  role: ReactNode;
  lead: ReactNode;
  skipLink: string;
  navLabel: string;
  sections: Record<SectionId, string>;
  telegramLink: ReactNode;
  cvButton: string;
  cvLabel: string;
  results: { title: string; list: [number: string, what: string, project: ProjectId][]; totals: [number: string, what: string][] };
  projectsNote: ReactNode;
  facts: { company: string; period: string; industry: string; scale: string };
  caseTitles: { tasks: string; result: string; stack: string };
  projects: Record<ProjectId, ProjectText>;
  usedIn: ReactNode;
  skills: Record<SkillId, { title: ReactNode; tech?: string }>;
  approach: { title: ReactNode; list: [title: ReactNode, text: ReactNode][] };
  about: {
    photoAlt: string;
    text: ReactNode;
    facts: Row[];
    jobs: { dates: ReactNode; name: string; place: string; text: ReactNode }[];
  };
  contactsNote: ReactNode;
};
