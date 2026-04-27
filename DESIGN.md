# MAISON Design System

**Purpose & Tone**: Luxury minimalist fashion e-commerce. Editorial, timeless, premium — inspired by Zara, COS, ARKET. Emphasize product imagery over decoration.

**Differentiation**: Pure monochromatic palette. Zero decorative elements, badges, or clutter. Typography-driven hierarchy with generous whitespace. Subtle hover interactions.

| Palette | OKLCH (Light Mode) | OKLCH (Dark Mode) | Usage |
|---------|-------------------|-------------------|-------|
| Background | 0.99 0 0 (white) | 0.12 0 0 (near black) | Page base |
| Foreground | 0.15 0 0 (black) | 0.96 0 0 (off-white) | Primary text |
| Secondary | 0.55 0 0 (warm grey) | 0.5 0 0 (light grey) | Muted text, UI accents |
| Border | 0.93 0 0 (light grey) | 0.22 0 0 (dark grey) | Lines, dividers |
| Input | 0.96 0 0 (off-white) | 0.24 0 0 (dark grey) | Form fields |

**Typography**: Fraunces (serif, display headings), GeneralSans (sans-serif, body text). Uppercase navigation with 0.12em letter-spacing. Type scale: h1 4xl, h2 3xl, body text-base, small text-sm.

**Shape & Spacing**: Border radius 0.25rem (minimal, near-rectangular). Generous margins and padding — aim for 3-6rem whitespace between sections on desktop, 2-3rem on mobile. Line-height 1.6 for body, 1.2 for headings.

**Structural Zones**: Header (sticky, white bg, black text, uppercase nav), Hero (full-width image), Product Grid (2-4 cols depending on viewport), Sections (alternating white/off-white), Footer (minimal, multi-column links).

**Motion**: Fade-in on scroll (0.6s ease-in-out). Hover zoom 1.02x scale. Menu slide from left. All transitions use cubic-bezier(0.4, 0, 0.2, 1).

**Component Patterns**: Product card (image + title + price only). No ratings, badges. Image swap on hover or subtle zoom. Modal/drawer for menu. Forms minimal, outline-only inputs.

**Accessibility & Constraints**: Semantic HTML, proper heading hierarchy. Alt text on all images. Keyboard navigation. Min touch target 44x44px. Maintain AA+ contrast (black on white = 0.15 to 0.99 L difference = 0.84, exceeds AA+).

**Signature Detail**: Uppercase navigation with generous letter-spacing (0.12em) creates refined, editorial feel. Large asymmetrical whitespace drives premium perception.
