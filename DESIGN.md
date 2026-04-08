# Design Brief

## Direction

**AI Thumbnail Generator** — Fast, confident tool for creators to generate YouTube-style thumbnails with AI, inspired by YouTube Creator Studio aesthetic.

## Tone

Modern, energetic, bold confidence with vibrant red accents emphasizing creator empowerment and immediate action.

## Differentiation

Smooth loading animation with pulse effect during generation creates professional polish and reinforces that AI processing is active.

## Color Palette

| Token      | OKLCH         | Role                          |
| ---------- | ------------- | ----------------------------- |
| background | 0.12 0.018 280 | Deep charcoal dark base       |
| foreground | 0.95 0.01 280 | Off-white text on dark        |
| card       | 0.18 0.022 280 | Elevated surface for sections |
| primary    | 0.7 0.25 12    | Vibrant red — primary CTAs    |
| accent     | 0.68 0.27 12   | Bold red — emphasis           |
| muted      | 0.22 0.03 280  | Subtle backgrounds, disabled  |
| destructive| 0.65 0.19 22   | Error/warning states          |

## Typography

- Display: Space Grotesk — modern, tech-forward headings and UI labels (hero, h2, buttons)
- Body: DM Sans — clean, readable body text and form labels
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Card-based surfaces elevated via `bg-card` with subtle `border-border`. No shadows — let contrast do the work. Dark background creates natural depth.

## Structural Zones

| Zone    | Background      | Border         | Notes                                      |
| ------- | --------------- | -------------- | ------------------------------------------ |
| Header  | bg-background   | border-b       | App title/logo, subtle divider             |
| Content | bg-background   | —              | Home/Input/Result screens in main viewport |
| Cards   | bg-card         | border         | Form fields, preview box, action areas     |
| CTA     | bg-primary      | —              | "Create Thumbnail" button, Download/Share  |
| Footer  | bg-muted/20     | border-t       | Attribution or secondary nav (if needed)   |

## Spacing & Rhythm

Generous vertical spacing (32–48px between sections) and balanced horizontal padding (20–32px). Compact input grouping (12–16px gaps) within forms. Mobile-first responsive: sections stack vertically, adjust padding at `md:` breakpoint.

## Component Patterns

- Buttons: Space Grotesk semi/bold, 12px rounded corners, vibrant red (primary/accent), scale-down active state, smooth hover opacity
- Cards: bg-card with border, 12px radius, 24px internal padding, contain inputs or previews
- Inputs: bg-input with border, 12px radius, focus ring in primary red, smooth focus transition
- Badges: Uppercase labels in muted text, no background fill — typography-only hierarchy

## Motion

- Entrance: fade-in (0.4s ease-out) for screens, scale-in (0.3s) for cards
- Hover: opacity-90 on buttons with smooth 0.3s transition
- Decorative: pulse-subtle (2s infinite) on generate button during AI processing, reinforces "working" state
- Active: scale-95 (shrink) on button press for tactile feedback

## Constraints

- Dark mode only — all text colors and surface treatments optimized for dark background
- No gradients, no glow effects — rely on OKLCH saturation and hue for visual distinction
- Mobile-first (320px+) with responsive breakpoints at `sm:` (640px), `md:` (768px), `lg:` (1024px)
- Use semantic color tokens exclusively — no arbitrary hex or rgb() values in components

## Signature Detail

Vibrant red (#FF0000-hue OKLCH at high lightness) primary button on deep charcoal background creates bold YouTube Creator Studio energy — fast, confident, action-ready.
