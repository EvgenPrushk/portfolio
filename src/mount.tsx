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
      if (location.pathname === content.otherLanguage.href) location.reload();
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
  // A built page already holds its HTML and React takes it over. In development the page starts empty.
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
