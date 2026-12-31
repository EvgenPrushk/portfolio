import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { links } from '../content/shared';
import type { Content, SectionId } from '../content/types';
import { Icon, spaced } from './ui';

const sections: SectionId[] = ['portfolio', 'skills', 'about', 'contacts'];

/** The section in view, or the last one at the end of the page. */
function useCurrentSection() {
  const [inView, setInView] = useState('');
  const [atPageEnd, setAtPageEnd] = useState(false);

  useEffect(() => {
    // A thin line slightly above the middle of the screen: the section that crosses it is current.
    const line = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setInView((id) => (isIntersecting ? target.id : id === target.id ? '' : id));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const id of sections) line.observe(document.getElementById(id)!);

    // On tall screens the last section never reaches that line, so the footer marks the end of the page.
    const end = new IntersectionObserver(([entry]) => setAtPageEnd(entry.isIntersecting));
    end.observe(document.querySelector('.footer')!);

    return () => {
      line.disconnect();
      end.disconnect();
    };
  }, []);

  return atPageEnd ? sections.at(-1) : inView;
}

function Nav({ content }: { content: Content }) {
  const current = useCurrentSection();
  return (
    <nav className="nav" aria-label={content.navLabel}>
      {spaced(
        sections.map((id) => (
          <a key={id} href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
            <Icon name={id} />
            {content.sections[id]}
          </a>
        )),
      )}
    </nav>
  );
}

export function LanguageLink({ content, className }: { content: Content; className?: string }) {
  const { href, lang, name } = content.otherLanguage;
  return (
    <Link className={className} to={href} hrefLang={lang} lang={lang}>
      {name}
    </Link>
  );
}

export function Header({ content }: { content: Content }) {
  return (
    <header className="header">
      <div className="wrap header__row">
        <a className="header__name" href={content.home}>
          {content.name}
        </a>{' '}
        <Nav content={content} />{' '}
        <div className="header__side">
          <LanguageLink className="header__lang" content={content} />{' '}
          <a className="button header__cv" href={links.cv} download aria-label={content.cvLabel}>
            CV
          </a>
        </div>
      </div>
    </header>
  );
}
