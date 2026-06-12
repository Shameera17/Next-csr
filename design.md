---
name: Equanimity Finance
colors:
  surface: "#f7f9fb"
  surface-dim: "#d8dadc"
  surface-bright: "#f7f9fb"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f2f4f6"
  surface-container: "#eceef0"
  surface-container-high: "#e6e8ea"
  surface-container-highest: "#e0e3e5"
  on-surface: "#191c1e"
  on-surface-variant: "#45464d"
  inverse-surface: "#2d3133"
  inverse-on-surface: "#eff1f3"
  outline: "#76777d"
  outline-variant: "#c6c6cd"
  surface-tint: "#565e74"
  primary: "#000000"
  on-primary: "#ffffff"
  primary-container: "#131b2e"
  on-primary-container: "#7c839b"
  inverse-primary: "#bec6e0"
  secondary: "#006c49"
  on-secondary: "#ffffff"
  secondary-container: "#6cf8bb"
  on-secondary-container: "#00714d"
  tertiary: "#000000"
  on-tertiary: "#ffffff"
  tertiary-container: "#0b1c30"
  on-tertiary-container: "#75859d"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#dae2fd"
  primary-fixed-dim: "#bec6e0"
  on-primary-fixed: "#131b2e"
  on-primary-fixed-variant: "#3f465c"
  secondary-fixed: "#6ffbbe"
  secondary-fixed-dim: "#4edea3"
  on-secondary-fixed: "#002113"
  on-secondary-fixed-variant: "#005236"
  tertiary-fixed: "#d3e4fe"
  tertiary-fixed-dim: "#b7c8e1"
  on-tertiary-fixed: "#0b1c30"
  on-tertiary-fixed-variant: "#38485d"
  background: "#f7f9fb"
  on-background: "#191c1e"
  surface-variant: "#e0e3e5"
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.05em
  data-display:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "500"
    lineHeight: 32px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 16px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
---

## Brand & Style

The design system focuses on "Financial Clarity," prioritizing a calm, orderly environment that reduces the cognitive load of managing money. The target audience is the modern professional who values precision and efficiency.

The style is **Modern Minimalist with Tonal Depth**. It leverages a high degree of whitespace to create "breathing room" around complex data points. Interaction patterns are intentional and understated, avoiding flashy animations in favor of subtle transitions that reinforce a sense of stability and institutional trust.

## Colors

This design system utilizes a sophisticated palette centered on trust and growth:

- **Primary (Deep Blue):** Used for core branding, navigation sidebars, and primary headings. It conveys authority and security.
- **Secondary (Emerald Teal):** Reserved for "positive" financial indicators, growth charts, and successful transaction states.
- **Tertiary (Slate Gray):** Used for secondary text, metadata, and supporting icons to maintain a clear hierarchy.
- **Backgrounds:** A tiered system of neutrals starting from a pure white (`#FFFFFF`) surface for cards to a soft slate (`#F8FAFC`) for the main application background.
- **Semantic Accents:** Rose-red is used sparingly for alerts or spending "leakage," while amber is used for pending states.

## Typography

The system uses **Inter** exclusively to ensure maximum legibility across dense data tables and financial charts.

- **Headlines:** Use tighter letter spacing and heavier weights to anchor sections.
- **Data Display:** A specific role for currency and balance amounts, using medium weight to ensure numbers are prominent but not aggressive.
- **Labels:** Uppercase tracking is applied to small labels to differentiate them from body text without increasing size.

## Layout & Spacing

The layout follows a **12-column Fluid Grid** for desktop, transitioning to a single-column stack for mobile devices.

- **Desktop:** 24px outer margins with 16px gutters. Sidebar navigation is fixed at 280px.
- **Tablet:** 16px margins; components often span 6 or 12 columns.
- **Mobile:** 16px margins; cards always span the full width.

Vertical rhythm is strictly maintained using multiples of 8px. Large-scale data visualizations should be wrapped in containers with `stack-lg` (24px) internal padding to prevent visual clutter.

## Elevation & Depth

Depth is created through **Ambient Shadows** and tonal layering.

- **Level 0 (Background):** Slate gray (`#F8FAFC`).
- **Level 1 (Cards/Surface):** Pure white with a very soft, diffused shadow (15% opacity, 12px blur, 4px Y-offset) and a subtle 1px border in `#E2E8F0`.
- **Level 2 (Modals/Popovers):** Higher elevation with a more pronounced shadow (20% opacity, 24px blur, 8px Y-offset) to draw focus.

Avoid heavy dark borders; use subtle shifts in background color to define "zones" within the dashboard.

## Shapes

The design system employs **Rounded (Level 2)** shapes to soften the mathematical nature of the content.

- **Standard Elements:** Buttons, inputs, and small cards use a `0.5rem` (8px) radius.
- **Large Containers:** Main dashboard widgets and feature cards use `1rem` (16px) for a modern, friendly feel.
- **Interactive States:** Hovering over list items should trigger a rounded highlight that matches the component's radius.

## Components

- **Buttons:** Primary buttons are solid Deep Blue with white text. Secondary buttons use a Slate Gray outline. CTAs for "Growth" (e.g., Invest, Save) use the Emerald Teal palette.
- **Chips & Badges:** Used for transaction statuses (e.g., "Cleared," "Pending"). Use a "soft pill" style with a 10% opacity background of the semantic color and a 100% opacity text color.
- **Input Fields:** Minimalist border-bottom or subtle 4-sided strokes. Focus states must use a 2px Emerald Teal glow.
- **Data Visualizations:** Line charts use a 3px stroke width. Areas under lines should have a subtle gradient fade. Use Emerald Teal for positive trends and Deep Blue for baseline data.
- **Lists:** Transaction lists should have 12px vertical padding between items with a subtle divider line (`#F1F5F9`).
- **Cards:** Every card must have a consistent internal padding of 24px and a title in `headline-md`.
