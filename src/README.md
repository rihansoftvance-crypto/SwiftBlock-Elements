# SwiftBlock Elements — Source Code

Human-readable source for all compiled assets in `build/`.

**Repository:** https://github.com/rihansoftvance-crypto/SwiftBlock-Elements

## Structure

```
src/
├── shared/              # Shared editor utilities and components
├── testimonial-block/
├── testimonials-section/
├── testimonials-bento/
├── testimonials-slider/
├── pricing-section/
├── faq-section/
└── faq-studio/
```

Each block folder contains:

| File | Output |
|------|--------|
| `block.json` | `build/{block}/block.json` |
| `index.js` | Editor registration entry → `build/{block}/index.js` |
| `edit.js` | Block editor UI |
| `view.js` | Front-end interactivity (if any) → `build/{block}/view.js` |
| `render.php` | Server-side render → `build/{block}/render.php` |
| `style.scss` | Front-end styles → `build/{block}/style-index.css` |
| `editor.scss` | Editor-only styles → `build/{block}/index.css` |

## Build

```bash
npm install
npm run build
```

Requires Node.js 18+ and npm.
