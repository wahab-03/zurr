import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const pageEntries = {
  home: path.resolve(rootDir, 'index.html'),
  menu: path.resolve(rootDir, 'menu/index.html'),
  about: path.resolve(rootDir, 'about/index.html'),
  aboutAlias: path.resolve(rootDir, 'about-us/index.html'),
  contact: path.resolve(rootDir, 'contact/index.html'),
  cart: path.resolve(rootDir, 'cart/index.html'),
  orders: path.resolve(rootDir, 'orders/index.html'),
  help: path.resolve(rootDir, 'help/index.html'),
  faqAlias: path.resolve(rootDir, 'faq/index.html'),
  privacy: path.resolve(rootDir, 'privacy-policy/index.html'),
  terms: path.resolve(rootDir, 'terms/index.html'),
  termsAlias: path.resolve(rootDir, 'terms-and-conditions/index.html'),
};

export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0' },
  build: {
    target: 'es2022',
    sourcemap: true,
    rollupOptions: { input: pageEntries },
  },
});
