# MonoYou hub

This is the source for the repository's published palette hub. It is built with React, TypeScript and Vite. Palette values come from the YAML files in `../palettes/helius/` and `../palettes/Luna/`.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The build writes the site entry point to the repository root and bundled files to `../hub-assets/`, ready for GitHub Pages configured to publish the repository root.

The app supports Portuguese, English and Spanish, automatic local-time mode selection, palette links, token copying and CSS export. The documentation guide describes all 18 tokens with live swatches and HEX values. Reduced motion is respected.
