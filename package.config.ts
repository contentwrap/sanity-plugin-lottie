import { defineConfig } from '@sanity/pkg-utils';

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',

  // External dependencies (don't bundle these)
  deps: {
    neverBundle: [
      'react',
      'react-dom',
      'sanity',
      '@sanity/ui',
      '@sanity/icons',
      'styled-components',
    ],
  },

  // Bundle optimizations
  minify: true,
  sourcemap: false,

  // Keep package.json#sideEffects as written instead of recomputing it on build
  sideEffects: false,

  // Tree shaking is enabled by default in modern bundlers
});
