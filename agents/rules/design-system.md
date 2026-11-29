---
trigger: always_on
---
# Coy design system: follow for all UI work

Token values live in tokens.css (src/styles/tokens.css unless moved). Import it once, globally.

## Hard rules
- Use only token variables for colour, font, radius, border and shadow. No raw hex values or Tailwind default colours.
- If a needed value or pattern is missing, ask before inventing one.
- Reuse existing components before creating new ones. No new UI library theme or icon set without asking.
- One font: var(--font). Headings use --tracking-heading (H3: --tracking-h3). Sentence case.
- No gradients. Blurred shadows only on small floating icon buttons and the avatar tag.
- Text on pink is --ink, never white for small text. Secondary text is --slate.

## Layout
- White page, single centred column: max-width var(--column), fluid on narrower screens with 16px gutters.
- Bottom nav: fixed, about 69px, 2px ink top border, four equal tabs (Home, Discover, Chats, Profile).
- Spacing uses the --space tokens. Fixed component dimensions below are exceptions.

## Type roles
Page title: display or h1. Section/hero: h2. Promo card: h3. List title: title. Steps: strong.
Supporting text: body in slate. Buttons/chips: button. Tabs: small. Overline: small, uppercase, tracking-caps.

## Components
- Hero card: border, radius-card, shadow-card; lavender header, 2px ink divider, paper body.
- Primary button: pink, ink text, border, pill, shadow-button, about 40px visual height.
- Secondary button: same, paper fill.
- Chip: about 36px pill. Selected: blush, border, shadow-small. Idle: mist, no border.
- List row: about 72px, 46px circular avatar, 2px --line divider.
- Add action: pink circle, ink border. Empty slot: 2px dashed --dash. Upsell: blush circle, pink-deep plus.
- Settings card: mist, radius-panel, no border, 16px+ padding, about 10px between cards.
- Active tab: about 56x34 pink pill, border, shadow-small. Idle: slate.
- Toggle (on): 52x32 pink pill, 26px white knob.
- Icons: rounded outline, about 2px stroke.
- Touch targets: at least 44px, using a larger hit area where the visual is smaller.

## Before finishing a UI task
1. Search changed files for hard-coded hex, rgb, font-family and shadow values.
2. Check at 1470x956 and 390x844.
3. List anything that differs from these rules.