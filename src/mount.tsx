import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import type { Content } from './content/types';

export function mount(content: Content) {
  const root = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <App content={content} />
    </StrictMode>
  );
  // A built page already holds its HTML and React takes it over. In development the page starts empty.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
