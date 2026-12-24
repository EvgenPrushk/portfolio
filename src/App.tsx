import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About, Approach, Contacts, Footer, Results, Skills } from './components/sections';
import type { Content } from './content/types';

export function App({ content }: { content: Content }) {
  return (
    <>
      <a className="skip" href="#main">
        {content.skipLink}
      </a>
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
