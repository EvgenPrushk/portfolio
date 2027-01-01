import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import type { Content } from './content/types';

export function mount(content: Content, loadOther: () => Promise<Content>) {
  let other: Promise<Content> | undefined;
  const loadOnce = () =>
    (other ??= loadOther().catch(() => {
      other = undefined;
      const isEnglishPage = location.pathname.startsWith('/en/');
      if (isEnglishPage !== (content.lang === 'en')) location.reload();
      return new Promise<never>(() => {});
    }));

  const root = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App content={content} loadOther={loadOnce} />
      </BrowserRouter>
    </StrictMode>
  );
  if (root.firstElementChild) {
    hydrateRoot(root, app, {
      onUncaughtError(error) {
        reportError(error);
        if (navigator.userActivation.hasBeenActive) location.reload();
      },
    });
  } else createRoot(root).render(app);
  loadOnce();
}
