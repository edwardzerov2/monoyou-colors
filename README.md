# MonoYou Colors

A minimal monochromatic color system for desktops and applications, available in three tonal variants: **Cold**, **Neutral** and **Warm**.

The foundation of the MonoYou ecosystem.

## Palette Explorer

Explore the palettes, compare tonal variants and preview their appearance in an interactive desktop-inspired interface.

[Open MonoYou Colors](https://edwardzerov2.github.io/monoyou-colors/)

## Grayscale

Each variant defines twelve interface color roles and a six-step grayscale.

| Variant | Description | Palette |
|---|---|---|
| Cold | Subtle blue-gray undertones. | [YAML](palettes/grayscale/cold/palette.yaml) |
| Neutral | Pure neutral grays. | [YAML](palettes/grayscale/neutral/palette.yaml) |
| Warm | Subtle brown-gray undertones. | [YAML](palettes/grayscale/warm/palette.yaml) |

## Semantic

A shared color palette designed to complement all three tonal variants.

Six hues — Red, Green, Yellow, Blue, Purple and Cyan — each available in three tonal levels: **Light**, **Base** and **Deep**.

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
- [MonoYou Plasma](https://github.com/edwardzerov2/monoyou-plasma)
- [MonoYou GTK](https://github.com/edwardzerov2/monoyou-gtk)

## License

See [LICENSE](LICENSE) for licensing information.
