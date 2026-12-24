import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    {
      // The dev server adds inline scripts and styles, which the security policy in the pages forbids.
      name: 'no-csp-in-dev',
      apply: 'serve',
      transformIndexHtml: (html) => html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, ''),
    },
  ],
  build: {
    rolldownOptions: { input: ['index.html', 'en/index.html', '404.html'] },
  },
});
