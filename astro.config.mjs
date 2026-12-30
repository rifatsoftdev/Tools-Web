/// <reference types="@astrojs/view-transitions" />

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tools.dting.online',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  viewTransitions: true,
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
