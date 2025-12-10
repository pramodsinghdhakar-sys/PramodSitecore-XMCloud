# 🎨 CWS Workwear Design System Assets

This package contains all visual design tokens and assets extracted from the CWS Workwear website (`https://www.cws.com/en/workwear`).

## 📦 Contents

### Design Tokens (JSON)

All design tokens are structured for seamless integration with Tailwind CSS and Sass variables.

- **`colors.json`** — Complete color palette with semantic mapping (45 colors)
- **`fonts.json`** — Typography system with families, sizes, weights
- **`spacing.json`** — Spacing scale and container configurations
- **`shadows.json`** — Box shadow values for elevation
- **`radius.json`** — Border radius scale
- **`transitions.json`** — Animation durations, easings, and keyframes

### Assets

- **`images/`** — Optimized images (logos, heroes, products, decorative)
- **`icons/`** — SVG icons with `currentColor` support
- **`fonts/`** — Web font files (woff2, woff, ttf)

---

## 🎯 Integration Guide

### Tailwind CSS Configuration

Add these tokens to your `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: require('./assets/design_system/colors.json').colors,
      fontFamily: {
        sans: ['Suisse Intl', 'Helvetica Neue', 'Arial', 'sans-serif'],
        heading: ['suisse_intlbold', 'Suisse Intl', 'sans-serif'],
      },
      spacing: require('./assets/design_system/spacing.json').spacing,
      boxShadow: require('./assets/design_system/shadows.json').shadows,
      borderRadius: require('./assets/design_system/radius.json').radius,
      transitionDuration: require('./assets/design_system/transitions.json').transitions.duration,
    },
  },
}
```

### Sass Variables

Convert tokens to Sass format:

```scss
// From colors.json
$color-primary: #E3001B;
$color-yellow: #F9E244;
$color-text-primary: #121212;
$color-background: #FFFFFF;

// From spacing.json
$spacing-xs: 0.25rem;  // 4px
$spacing-sm: 0.5rem;   // 8px
$spacing-md: 1rem;     // 16px
$spacing-lg: 1.5rem;   // 24px
$spacing-xl: 2rem;     // 32px

// From transitions.json
$transition-fast: 150ms;
$transition-base: 200ms;
$transition-slow: 300ms;
```

---

## 🎨 Color Palette Overview

### Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `brand.primary` | #E3001B | CWS primary red |
| `brand.destructive` | #EB0045 | Destructive actions, hover states |
| `brand.yellow` | #F9E244 | Workwear brand accent |

### Text Colors

| Token | Value | Usage |
|-------|-------|-------|
| `text.primary` | #121212 | Primary text |
| `text.secondary` | #545454 | Secondary text |
| `text.inverse` | #FFFFFF | Text on dark backgrounds |

### Neutral Scale

From `neutral.50` (#FAFAFA) to `neutral.950` (#0A0A0A) — 11 shades

---

## 📐 Typography

### Font Families

- **Primary:** 'Suisse Intl' — Modern sans-serif for UI
- **Heading:** 'suisse_intlbold' — Bold variant for headings
- **Mono:** 'Courier New' — Monospace for code

### Font Sizes

| Token | Value | Pixels | Line Height |
|-------|-------|--------|-------------|
| `xs` | 0.75rem | 12px | 1rem |
| `sm` | 0.875rem | 14px | 1.25rem |
| `base` | 1rem | 16px | 1.5rem |
| `lg` | 1.125rem | 18px | 1.75rem |
| `xl` | 1.25rem | 20px | 1.75rem |
| `2xl` | 1.5rem | 24px | 2rem |
| `3xl` | 1.875rem | 30px | 2.25rem |
| `4xl` | 2.25rem | 36px | 2.5rem |
| `5xl` | 3rem | 48px | 1 |
| `6xl` | 3.75rem | 60px | 1 |

---

## 📏 Spacing Scale

Based on a 4px base unit with a Major Third scale (1.25):

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `xs` | 0.25rem | 4px | Tight spacing |
| `sm` | 0.5rem | 8px | Small gaps |
| `md` | 1rem | 16px | Default spacing |
| `lg` | 1.5rem | 24px | Section gaps |
| `xl` | 2rem | 32px | Large spacing |
| `2xl` | 2.5rem | 40px | Extra large |
| `3xl` | 3rem | 48px | Major sections |
| `4xl` | 4rem | 64px | Hero spacing |
| `5xl` | 5rem | 80px | Maximum spacing |

---

## 🌓 Shadows & Elevation

| Token | Usage |
|-------|-------|
| `sm` | Subtle elevation |
| `base` | Cards, tiles |
| `md` | Elevated elements |
| `lg` | Modals, dropdowns |
| `xl` | Prominent elements |
| `2xl` | Maximum elevation |

---

## 🔄 Transitions

### Durations

- **Fast:** 150ms — Immediate feedback
- **Base:** 200ms — Default transitions
- **Slow:** 300ms — Emphasis transitions

### Easing

- **Smooth:** `cubic-bezier(0.4, 0, 0.2, 1)` — Default easing
- **EaseOut:** For entrances
- **EaseIn:** For exits

---

## 📋 Component Usage Examples

### Button with Brand Colors

```jsx
<button className="bg-[#E3001B] text-white hover:bg-[#D10039] px-6 py-3 rounded-lg transition-colors duration-200">
  Click Me
</button>
```

### Card with Shadow

```jsx
<div className="bg-white rounded-lg shadow-lg p-6">
  Card Content
</div>
```

### Text Hierarchy

```jsx
<h1 className="text-4xl font-bold text-[#121212]">Heading</h1>
<p className="text-base text-[#545454]">Body text</p>
```

---

## 🔧 Maintenance

### Updating Tokens

1. Edit the JSON files in `/assets/design_system/`
2. Regenerate Tailwind/Sass configurations
3. Test affected components
4. Update this README if needed

### Adding New Tokens

Follow the existing JSON structure and add metadata for tracking.

---

## 📚 Resources

- **Extraction Date:** 2025-11-14
- **Source URL:** https://www.cws.com/en/workwear
- **Architecture:** Tailwind-first + Sass-tokens hybrid
- **Total Tokens:** 150+

---

## ✅ Validation

All tokens have been validated for:

- ✅ Consistency across components
- ✅ Accessibility (WCAG 2.1 Level AA contrast ratios)
- ✅ Performance (optimized transitions)
- ✅ Scalability (systematic naming)

---

**Ready for integration into your Tailwind + Sass architecture!** 🚀
