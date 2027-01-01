import { use, useEffect, useState, ViewTransition } from 'react';
import { Route, Routes, useParams } from 'react-router';
import { CasePage } from './components/CasePage';
import { Consent } from './components/Consent';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { LanguageLink } from './components/ui';
import { cases, origin, pageInfo } from './content/shared';
import type { Content } from './content/types';
import { countPage, savedChoice, saveChoice, startMetrika, type Choice } from './metrika';

type LoadContent = () => Promise<Content>;

function Page({ source }: { source: Content | LoadContent }) {
  const content = typeof source === 'function' ? use(source()) : source;
  const { id } = useParams();
  const project = cases.find((item) => item.id === id);
  const page = project ? `${project.id}/` : '';
  const { title, path } = pageInfo(content, project);
  const [announcement, setAnnouncement] = useState('');
  const [question, setQuestion] = useState<'first' | 'again'>();

  useEffect(() => {
    if (document.title === title) return;
    document.title = title;
    document.documentElement.lang = content.lang;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', origin + path);
    setAnnouncement(title);
    countPage();
  }, [content, title, path]);

  useEffect(() => {
    const choice = savedChoice();
    if (choice === 'yes') startMetrika();
    if (!choice) setQuestion('first');
  }, []);

  const answer = (choice: Choice) => {
    setQuestion(undefined);
    saveChoice(choice);
  };

  return (
    <>
      <a className="skip" href="#main">
        {content.skipLink}
      </a>
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
      {question && <Consent content={content} autoFocus={question === 'again'} onAnswer={answer} />}
      <Header content={content} page={page} />
      <main id="main">{project ? <CasePage project={project} content={content} /> : <Home content={content} />}</main>
      <footer className="footer">
        <div className="wrap footer__row">
          <p>© {content.name}</p>
          <button className="footer__consent" type="button" onClick={() => setQuestion('again')}>
            {content.consent.settings}
          </button>
          <LanguageLink content={content} page={page} />
        </div>
      </footer>
    </>
  );
}

export function App({ content, loadOther }: { content: Content; loadOther?: LoadContent }) {
  return (
    <ViewTransition>
      <Routes>
        <Route path={content.home} element={<Page source={content} />} />
        <Route path={`${content.home}:id/`} element={<Page source={content} />} />
        {loadOther && <Route path={content.other.home} element={<Page source={loadOther} />} />}
        {loadOther && <Route path={`${content.other.home}:id/`} element={<Page source={loadOther} />} />}
        <Route path="*" element={<Page source={content} />} />
      </Routes>
    </ViewTransition>
  );
}
