// @ts-check
import { defineConfig } from 'astro/config';

// Static site for remote.haus. `astro build` writes plain HTML/CSS to dist/,
// which nginx serves (see Dockerfile / nginx.conf).
export default defineConfig({
  site: 'https://remote.haus',
  output: 'static',
  build: { format: 'directory' },
});
