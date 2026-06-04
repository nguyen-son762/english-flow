---
name: Fluent Flux
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434655'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#6df5e1'
  on-secondary-container: '#006f64'
  tertiary: '#784b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#996100'
  on-tertiary-container: '#ffeedd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#71f8e4'
  secondary-fixed-dim: '#4fdbc8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
  status-new: '#6366F1'
  status-learning: '#3B82F6'
  status-remembered: '#10B981'
  status-review: '#EF4444'
  diff-beginner: '#22C55E'
  diff-intermediate: '#F59E0B'
  diff-advanced: '#7C3AED'
  surface-muted: '#F8FAFC'
  ipa-phonetic: '#64748B'
typography:
  display-word:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-word-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  ipa-phonetic:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  part-of-speech:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base-unit: 4px
  container-padding-mobile: 1rem
  container-padding-desktop: 2.5rem
  grid-gutter: 1.5rem
  section-gap: 3rem
---

## Brand & Style

The brand personality is **Professional, Encouraging, and Systematic**. The design system centers on the concept of "Flow"—the psychological state of effortless immersion. It positions itself as a premium educational partner that balances academic rigor with the dopamine-driven engagement of modern habit-building apps.

The chosen style is **Corporate Modern with a Minimalist focus**. It utilizes a "Content-First" philosophy, prioritizing high legibility and reduced cognitive load. This is achieved through generous whitespace, a structured grid, and a sophisticated layering system that avoids visual clutter. The UI should feel like a quiet, well-organized study space: dependable, clear, and high-quality.

Key characteristics include:
- **Clarity over Decoration:** Every visual element serves a functional purpose.
- **Rhythmic Progression:** Subtle use of motion and color to signal advancement.
- **Academic Precision:** Specialized treatment for linguistic data like IPA phonetics and parts of speech.

## Colors

The palette is anchored by a **Vibrant Blue** primary color, representing clarity and the "flow" state. The secondary color is a **Teal**, used for success states and secondary actions, while an **Amber** tertiary color is reserved for highlights, streaks, and warnings.

The **Color Mode is Light**, utilizing a "paper-and-ink" high-contrast approach for maximum readability during long study sessions. 

Functional colors are strictly mapped to the application logic:
- **Semantic Feedback:** Success is signaled by Emerald, while errors/missed flashcards use a high-visibility Red.
- **Difficulty Tiering:** A spectrum from Green (Beginner) to Purple (Advanced) provides immediate visual categorization.
- **Linguistic Markers:** A neutral Slate is used for metadata like IPA phonetics to ensure they don't compete with the primary word title.

## Typography

**Inter** is the sole typeface for this design system, chosen for its exceptional legibility and neutral, professional character. The system uses a disciplined hierarchy to separate learning content from interface controls.

- **Learning Focus:** Vocabulary words use the `display-word` style with slight negative letter spacing for a premium, authoritative look. 
- **Phonetics:** IPA strings are given extra letter spacing and a specific slate color to differentiate them from standard text.
- **Contextual Markers:** Parts of speech (noun, verb) are always italicized in `part-of-speech` style to provide immediate grammatical context.
- **Bilingual Balance:** When English and Vietnamese are paired, the primary language (EN) uses `body-lg` while the translation (VN) uses `body-md` in a slightly lower opacity to maintain visual order.

## Layout & Spacing

This design system employs a **Fluid Grid** model with a strict 4px/8px baseline rhythm. The layout is designed to breathe, using generous margins to prevent the "educational clutter" common in learning platforms.

- **Desktop:** 12-column grid. The sidebar is fixed at 280px, while the main content area utilizes a max-width of 1200px for reading comfort.
- **Tablet:** 8-column grid. Sidebars collapse into a drawer.
- **Mobile:** 4-column grid. Bottom navigation replaces the sidebar for ergonomic "thumb-zone" access.
- **Study Mode:** During flashcard or quiz sessions, the grid switches to a single-column "focus mode" that hides all non-essential navigation to maximize concentration.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Ambient Shadows**. Surfaces are used to group related concepts without the need for heavy borders.

- **Level 0 (Base):** The app background uses `#F8FAFC`, providing a soft, non-white canvas that reduces eye strain.
- **Level 1 (Cards):** Dashboard widgets, vocabulary rows, and flashcard containers use a white background with a very subtle 4% opacity neutral shadow. This makes them feel "lifted" but integrated.
- **Level 2 (Interaction):** Hover states on cards or active flashcards use a more pronounced shadow with a primary-tinted glow (`rgba(37, 99, 235, 0.1)`) to indicate focus.
- **Level 3 (Overlays):** Modals and dropdowns use a backdrop blur (12px) and a high-contrast shadow to separate them from the study context.

## Shapes

The shape language is **Rounded**, striking a balance between approachable warmth and professional structure.

- **Standard Elements:** Cards, input fields, and dashboard widgets use a `0.5rem` (8px) radius.
- **Action Elements:** Buttons and interactive chips use a `rounded-lg` (1rem) radius to make them more inviting to touch.
- **Status Tags:** Difficulty labels and status indicators use a **Pill-shaped** (full round) style to clearly distinguish them as non-interactive metadata.
- **Progress Bars:** Tracking bars use fully rounded ends to feel fluid and continuous rather than mechanical.

## Components

### Navigation
- **Sidebar (Desktop):** Semi-transparent background with an active-state indicator using a vertical bar in the primary color.
- **Header:** Clean, persistent bar showing the user's current "Streak" (flame icon) and "Experience Points."

### Progress Tracking
- **Circular Progress:** Used for daily goals. Uses a thick stroke with the primary color for the progress and a muted version for the track.
- **Bar Progress:** Used for "Mastery" levels within a topic. Uses secondary color (Teal) to signify "Remembered" status.

### Vocabulary & Flashcards
- **Vocabulary Cards:** List items with clear separation for Audio Trigger (left), Word/IPA (center), and Status Tag (right).
- **Flashcard Interaction:** 
    - *Front:* Large `display-word` text. 
    - *Back:* Divided into sections by thin horizontal rules: Meaning, Part of Speech, Example Sentence.
    - *Action Buttons:* "Again" (Red), "Hard" (Amber), "Good" (Blue), "Easy" (Green).

### Dashboard & Challenges
- **Widgets:** Uniform 1:1 or 2:1 aspect ratio tiles. 
- **Daily Challenge:** A checklist-style component where items transition from grayscale to full color (primary) once the `completed_count` equals `target_count`.

### Inputs & UI Controls
- **Audio Buttons:** Circular, using the primary-light background with a primary-bold icon.
- **Checkboxes:** Standard 4px rounded square, filling with primary color and a white checkmark on selection.