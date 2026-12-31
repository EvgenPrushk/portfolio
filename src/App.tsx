import { use, useEffect, useState, ViewTransition } from 'react';
import { Route, Routes } from 'react-router';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About, Approach, Contacts, Footer, Results, Skills } from './components/sections';
import type { Content } from './content/types';

type LoadContent = () => Promise<Content>;

function Page({ source }: { source: Content | LoadContent }) {
  const content = typeof source === 'function' ? use(source()) : source;
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (document.title === content.title) return;
    document.title = content.title;
    document.documentElement.lang = content.lang;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href = `https://reactnative.by${content.home}`;
    setAnnouncement(content.title);
  }, [content]);

  return (
    <>
      <a className="skip" href="#main">
        {content.skipLink}
      </a>
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
      <Header content={content} />
      <main id="main">
        <Hero content={content} />
        <Results content={content} />
        <Projects content={content} />
        <Skills content={content} />
        <Approach content={content} />
        <About content={content} />
        <Contacts content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}

export function App({ content, loadOther }: { content: Content; loadOther?: LoadContent }) {
  return (
    <ViewTransition>
      <Routes>
        {loadOther && <Route path={content.otherLanguage.href} element={<Page source={loadOther} />} />}
        <Route path="*" element={<Page source={content} />} />
      </Routes>
    </ViewTransition>
  );
}
