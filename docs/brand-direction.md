# Brand direction

## Supplied assets

- `public/brand/logo-primary.png`: primary black mark on the warm website background
- `public/brand/logo-dark.png`: black mark on a light background
- `public/brand/logo-light.png`: white mark on a black background

The supplied originals are square 2000×2000 PNG files without transparency. They
contain substantial whitespace around the visible mark. The warm-background file
is used on the current header because it blends into the paper-colored interface.
Preserve these files as sources; create tightly cropped transparent PNG or SVG
exports before production use.

## Visual character

The logo combines a high-contrast serif monogram, a fine geometric wordmark, and
a diagonal architectural line. The website should feel:

- precise rather than decorative
- premium but approachable
- architectural and editorial
- confident, with generous negative space

## Initial palette

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#11110f` | Primary text and dark surfaces |
| Paper | `#f4f1ea` | Warm main background |
| White | `#ffffff` | High-contrast text and clean panels |
| Stone | `#d6cfc2` | Lines, quiet shapes, and secondary surfaces |
| Terracotta | `#9b3f2a` | Calls to action, focus, and small accents |

Terracotta connects the monochrome identity to Roman material and architecture.
It should be used sparingly so the logo remains dominant.

## Typography direction

- Display: an editorial high-contrast serif that echoes the monogram
- Interface and body: a restrained geometric sans serif
- Use large display typography and ample whitespace rather than ornamental effects

The initial implementation uses Playfair Display and Manrope through the Next.js
font system. Font choice can be refined during visual design.
