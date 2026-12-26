import {defineConfig} from 'vite';

export default defineConfig({
  base:'./',
  build:{
    outDir:'..',
    assetsDir:'hub-assets',
    emptyOutDir:false,
  },
});
