import { useEffect, useState } from 'react';
import type { Content, SectionId } from '../content/types';
import { CvButton, Icon, LanguageLink, spaced } from './ui';

const sections: SectionId[] = ['portfolio', 'about', 'skills', 'contacts'];

function useCurrentTab(isHome: boolean) {
  const [tab, setTab] = useState('');
  const [atPageEnd, setAtPageEnd] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const middle = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setTab((target as HTMLElement).dataset.tab!);
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const part of document.querySelectorAll('[data-tab]')) middle.observe(part);

    const end = new IntersectionObserver(([entry]) => setAtPageEnd(entry.isIntersecting));
    end.observe(document.querySelector('.footer')!);

    return () => {
      middle.disconnect();
      end.disconnect();
    };
  }, [isHome]);

  if (!isHome) return 'portfolio';
  return atPageEnd ? sections.at(-1) : tab;
}

export function Header({ content, page }: { content: Content; page: string }) {
  const isHome = page === '';
  const current = useCurrentTab(isHome);
  return (
    <header className="header">
      <div className="wrap header__row">
        <a className="header__name" href={content.home}>
          {content.name}
        </a>{' '}
        <nav className="nav" aria-label={content.navLabel}>
          {spaced(
            sections.map((id) => (
              <a key={id} href={`${isHome ? '' : content.home}#${id}`} aria-current={id === current ? 'true' : undefined}>
                <Icon name={id} />
                {content.sections[id]}
              </a>
            )),
          )}
        </nav>{' '}
        <div className="header__side">
          <LanguageLink className="header__lang" content={content} page={page} />{' '}
          <CvButton className="button header__cv" content={content} />
        </div>
      </div>
    </header>
  );
}
