# MonoYou Colors

A minimal monochromatic color system for desktops and applications, available in three tonal variants: **Cold**, **Neutral** and **Warm**.

The foundation of the MonoYou ecosystem.

## Palette Explorer

Explore the palettes, compare tonal variants and preview their appearance in an interactive desktop-inspired interface.

[Open MonoYou Colors](https://edwardzerov2.github.io/monoyou-colors/)

## Grayscale

Each variant defines twelve interface color roles and a six-step grayscale.

### Cold

| Accent | Text | Subtext | Overlay 2 | Overlay 1 | Overlay 0 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| ![](assets/grayscale/cold/01-accent.svg) | ![](assets/grayscale/cold/02-text.svg) | ![](assets/grayscale/cold/03-subtext.svg) | ![](assets/grayscale/cold/04-overlay-2.svg) | ![](assets/grayscale/cold/05-overlay-1.svg) | ![](assets/grayscale/cold/06-overlay-0.svg) |
| **Surface 2** | **Surface 1** | **Surface 0** | **Base** | **Island 1** | **Island 2** |
| ![](assets/grayscale/cold/07-surface-2.svg) | ![](assets/grayscale/cold/08-surface-1.svg) | ![](assets/grayscale/cold/09-surface-0.svg) | ![](assets/grayscale/cold/10-base.svg) | ![](assets/grayscale/cold/11-island-1.svg) | ![](assets/grayscale/cold/12-island-2.svg) |

[Cold YAML](palettes/grayscale/cold/palette.yaml)

### Neutral

| Accent | Text | Subtext | Overlay 2 | Overlay 1 | Overlay 0 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| ![](assets/grayscale/neutral/01-accent.svg) | ![](assets/grayscale/neutral/02-text.svg) | ![](assets/grayscale/neutral/03-subtext.svg) | ![](assets/grayscale/neutral/04-overlay-2.svg) | ![](assets/grayscale/neutral/05-overlay-1.svg) | ![](assets/grayscale/neutral/06-overlay-0.svg) |
| **Surface 2** | **Surface 1** | **Surface 0** | **Base** | **Island 1** | **Island 2** |
| ![](assets/grayscale/neutral/07-surface-2.svg) | ![](assets/grayscale/neutral/08-surface-1.svg) | ![](assets/grayscale/neutral/09-surface-0.svg) | ![](assets/grayscale/neutral/10-base.svg) | ![](assets/grayscale/neutral/11-island-1.svg) | ![](assets/grayscale/neutral/12-island-2.svg) |

[Neutral YAML](palettes/grayscale/neutral/palette.yaml)

### Warm

| Accent | Text | Subtext | Overlay 2 | Overlay 1 | Overlay 0 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| ![](assets/grayscale/warm/01-accent.svg) | ![](assets/grayscale/warm/02-text.svg) | ![](assets/grayscale/warm/03-subtext.svg) | ![](assets/grayscale/warm/04-overlay-2.svg) | ![](assets/grayscale/warm/05-overlay-1.svg) | ![](assets/grayscale/warm/06-overlay-0.svg) |
| **Surface 2** | **Surface 1** | **Surface 0** | **Base** | **Island 1** | **Island 2** |
| ![](assets/grayscale/warm/07-surface-2.svg) | ![](assets/grayscale/warm/08-surface-1.svg) | ![](assets/grayscale/warm/09-surface-0.svg) | ![](assets/grayscale/warm/10-base.svg) | ![](assets/grayscale/warm/11-island-1.svg) | ![](assets/grayscale/warm/12-island-2.svg) |

[Warm YAML](palettes/grayscale/warm/palette.yaml)

### Grayscale Steps

Six progressive grayscale tones for each variant.

| Variant | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Cold | ![](assets/grayscale/cold/13-grayscale-step1.svg) | ![](assets/grayscale/cold/14-grayscale-step2.svg) | ![](assets/grayscale/cold/15-grayscale-step3.svg) | ![](assets/grayscale/cold/16-grayscale-step4.svg) | ![](assets/grayscale/cold/17-grayscale-step5.svg) | ![](assets/grayscale/cold/18-grayscale-step6.svg) |
| Neutral | ![](assets/grayscale/neutral/13-grayscale-step1.svg) | ![](assets/grayscale/neutral/14-grayscale-step2.svg) | ![](assets/grayscale/neutral/15-grayscale-step3.svg) | ![](assets/grayscale/neutral/16-grayscale-step4.svg) | ![](assets/grayscale/neutral/17-grayscale-step5.svg) | ![](assets/grayscale/neutral/18-grayscale-step6.svg) |
| Warm | ![](assets/grayscale/warm/13-grayscale-step1.svg) | ![](assets/grayscale/warm/14-grayscale-step2.svg) | ![](assets/grayscale/warm/15-grayscale-step3.svg) | ![](assets/grayscale/warm/16-grayscale-step4.svg) | ![](assets/grayscale/warm/17-grayscale-step5.svg) | ![](assets/grayscale/warm/18-grayscale-step6.svg) |

## Semantic

A shared color palette designed to complement all three tonal variants, providing six hues with three tonal levels.

| Tone | Red | Green | Yellow | Blue | Purple | Cyan |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Light | ![](assets/semantic/01-red-light.svg) | ![](assets/semantic/04-green-light.svg) | ![](assets/semantic/07-yellow-light.svg) | ![](assets/semantic/10-blue-light.svg) | ![](assets/semantic/13-purple-light.svg) | ![](assets/semantic/16-cyan-light.svg) |
| Base | ![](assets/semantic/02-red-base.svg) | ![](assets/semantic/05-green-base.svg) | ![](assets/semantic/08-yellow-base.svg) | ![](assets/semantic/11-blue-base.svg) | ![](assets/semantic/14-purple-base.svg) | ![](assets/semantic/17-cyan-base.svg) |
| Deep | ![](assets/semantic/03-red-deep.svg) | ![](assets/semantic/06-green-deep.svg) | ![](assets/semantic/09-yellow-deep.svg) | ![](assets/semantic/12-blue-deep.svg) | ![](assets/semantic/15-purple-deep.svg) | ![](assets/semantic/18-cyan-deep.svg) |

[Semantic YAML](palettes/semantic/palette.yaml)

## Color Roles

| Token | Purpose |
|---|---|
| `accent` | Active elements, highlights and emphasis. |
| `text` | Primary text and content. |
| `subtext` | Secondary text and supporting information. |
| `overlay0–2` | Overlay elements and visual hierarchy. |
| `surface0–2` | Window backgrounds and surface layers. |
| `base` | Recessed content areas. |
| `island1–2` | Darker independent areas. |
| `step1–6` | Progressive grayscale tones. |

## Repository Structure

```text
monoyou-colors/
├── assets/
│   ├── grayscale/
│   │   ├── cold/
│   │   ├── neutral/
│   │   └── warm/
│   └── semantic/
├── palettes/
│   ├── grayscale/
│   │   ├── cold/
│   │   ├── neutral/
│   │   └── warm/
│   └── semantic/
├── scripts/
├── site/
├── index.html
├── LICENSE
└── README.md
```

Palettes are provided in YAML format, with individual SVG swatches available in the assets directory.

## Related Projects

- [MonoYou Cursors](https://github.com/edwardzerov2/monoyou-cursors)
- [MonoYou Folders](https://github.com/edwardzerov2/monoyou-folders)

## License

See [LICENSE](LICENSE) for licensing information.
