import { defineConfig } from 'astro/config';
import { studio } from './src/studio/integration.mjs';

export default defineConfig({
  site: 'https://mvmccadden.github.io',
  base: '/ManoelMcCadden',
  build: {
    format: 'file',
  },
  integrations: [studio()],
});
