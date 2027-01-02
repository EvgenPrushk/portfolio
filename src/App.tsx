import { use, useEffect, useRef, useState, ViewTransition } from 'react';
import { Route, Routes, useParams } from 'react-router';
import { CasePage } from './components/CasePage';
import { Consent } from './components/Consent';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { TextPage } from './components/TextPage';
import { LanguageLink } from './components/ui';
import { articles, cases, cookieText, isCase, origin, pageInfo, pagePath } from './content/shared';
import type { Content } from './content/types';
import { countPage, savedChoice, saveChoice, startMetrika, type Choice } from './metrika';
import type { Texts } from './texts';

type LoadContent = () => Promise<Content>;

const pages = [...cases, cookieText, ...articles];

function Main({ page, content, texts }: { page?: (typeof pages)[number]; content: Content; texts: Texts }) {
  if (!page) return <Home content={content} />;
  if (isCase(page)) return <CasePage project={page} content={content} />;
  return <TextPage page={page} content={content} Body={texts[`${content.lang}/${page.id}`]} />;
}

function Page({ source, texts }: { source: Content | LoadContent; texts: Texts }) {
  const content = typeof source === 'function' ? use(source()) : source;
  const { id } = useParams();
  const page = pages.find((item) => item.id === id);
  const address = page ? `${page.id}/` : '';
  const { title, path } = pageInfo(content, page);
  const [announcement, setAnnouncement] = useState('');
  const [question, setQuestion] = useState<'first' | 'again'>();
  const settings = useRef<HTMLButtonElement>(null);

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

  const close = () => {
    if (question === 'again') settings.current!.focus({ preventScroll: true });
    setQuestion(undefined);
  };
  const answer = (choice: Choice) => {
    close();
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
      {question && (
        <Consent key={question} content={content} isFirst={question === 'first'} onAnswer={answer} onClose={close} />
      )}
      <Header content={content} page={address} fixedTab={page && isCase(page) ? 'portfolio' : undefined} />
      <main id="main">
        <Main page={page} content={content} texts={texts} />
      </main>
      <footer className="footer">
        <div className="wrap footer__row">
          <p>© {content.name}</p>
          <a href={pagePath(content.home, cookieText.id)}>{content.consent.about}</a>
          <button className="footer__consent" type="button" ref={settings} onClick={() => setQuestion('again')}>
            {content.consent.settings}
          </button>
          <LanguageLink content={content} page={address} />
        </div>
      </footer>
    </>
  );
}

export function App({ content, loadOther, texts }: { content: Content; loadOther?: LoadContent; texts: Texts }) {
  return (
    <ViewTransition>
      <Routes>
        <Route path={content.home} element={<Page source={content} texts={texts} />} />
        <Route path={`${content.home}:id/`} element={<Page source={content} texts={texts} />} />
        {loadOther && <Route path={content.other.home} element={<Page source={loadOther} texts={texts} />} />}
        {loadOther && <Route path={`${content.other.home}:id/`} element={<Page source={loadOther} texts={texts} />} />}
        <Route path="*" element={<Page source={content} texts={texts} />} />
      </Routes>
    </ViewTransition>
  );
}
