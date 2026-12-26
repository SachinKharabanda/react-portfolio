# Portfolio project guide

This file applies to the whole repository.

## Project purpose and current state

Build Sachin's personal single-page portfolio: a restrained monochrome site with a hero, three featured projects, skills, and one downloadable essay.

The production app is React 19 with JavaScript/JSX, Vite, and plain CSS. Its entry points are `src/main.jsx`, `src/App.jsx`, `src/index.css`, and `src/App.css`. A responsive sticky navbar with a working dark-default theme toggle is implemented. The four portfolio sections are still empty backgrounds while their content and interactions are being implemented. Home and Skills render the shared `PixelWave`; Projects and Writing use solid surfaces. Responsive vertical padding provides temporary section height until content is added.

The `stitch_minimalist_charcoal_portfolio/` directory contains design references, not a second application to run or edit.

## Sources of truth

Use this order when making decisions:

1. Content and changes explicitly supplied by the user.
2. `stitch_minimalist_charcoal_portfolio/sachin_portfolio_design_system.md` for visual tokens and overall direction.
3. The matching reference `code.html` and `screen.png` for layout and interaction details:
   - `sachin_minimalist_portfolio/`: dark desktop.
   - `sachin_minimalist_portfolio_light/`: light desktop.
   - `sachin_minimalist_portfolio_mobile/`: dark mobile.
   - `sachin_minimalist_portfolio_light_mobile/`: light mobile.
4. `image_540df0.png/`, `image_7c4730.png/`, and `image_96382e.png/`: early content and wireframe references only.

Keep the Stitch directory unchanged as a visual baseline. Translate its ideas into idiomatic React and CSS; do not copy its CDN Tailwind setup, generated capture iframe, or inline event-handler scripts into the app. Tailwind is not installed in this project.

## Content status and replacements

All personal claims in the references are unverified. The portrait, three projects, and essay are known AI-generated placeholders awaiting the user's real material. The lorem ipsum introduction and fragment URLs are also placeholders. Do not invent missing biography, employment, project, essay, social, or skill details.

| Area | Placeholder in references | Required real content |
| --- | --- | --- |
| Portrait | `images/image_1.png` | The user's own portrait, with suitable crop and alt text. |
| Projects | BoWatt, JUCR, Lunar-X; `image_2.png` through `image_4.png`; their descriptions and links | Exactly three projects the user has actually done, each with its real name, concise description, preview image, destination URL, and image alt text. |
| Essay | `image_5.png`, “Notes on Distributed Systems & Product Craft”, its abstract, and fake download behavior | An essay the user actually wrote, with its real title, abstract, cover, and downloadable file or reading URL. |
| Hero introduction | Lorem ipsum paragraph | Approved personal introduction. |
| Social links | `#github`, `#linkedin`, `#youtube`, `#discord` | The user's real profile URLs; omit profiles the user does not want. |
| Skills | TypeScript, React, Node.js, Go, MongoDB, PostgreSQL, Docker, Kafka, GraphQL | Confirm against the user's actual skills before presenting them as fact. |

When real content has not yet been supplied, retain clearly temporary content only as part of ongoing local implementation and identify what is still needed. Do not describe the site as finished while placeholder claims, dead links, or simulated actions remain.

Content changes should preserve the design rather than trigger a redesign. Check longer real titles and descriptions at both reference widths, and adjust wrapping or cropping without introducing horizontal page overflow.

## Experience contract

Keep this section order and these anchor IDs:

1. `home`: portrait, “Hi, I'm Sachin”, introduction, and social links over a subtle pixel-wave canvas.
2. `projects`: three featured projects.
3. `skills`: animated monochrome skill cards over a second pixel-wave canvas.
4. `writing`: one essay cover, title, abstract, and working download action.

The header contains a sticky pill navigation for Home, Projects, Skills, and Writing, plus a separate light/dark theme button. Dark is the reference default. Keep the theme icon and accessible label synchronized with the current theme, and make every screen readable in both themes.

### Desktop

- Center content in a `max-w-5xl` container, approximately 1024px wide, with 32px page gutters.
- Use a two-column hero: framed portrait on the left, text and social links on the right.
- Stack all three projects vertically. Each project has its title and description on the left and its linked preview card on the right.
- Show one continuously looping skills row.
- Use a two-column writing card with the cover on the left and text/download on the right.

### Mobile

- Use the 390px-wide mobile references as the primary visual baseline and 16px page gutters.
- Center a 224px portrait above left-aligned hero text.
- Present projects as a horizontal scroll-snap slider with approximately 86%-width cards, previous/next buttons, swipe/scroll support, and synchronized pagination dots. Derive controls and labels from the project data.
- Show two skills rows moving in opposite directions; the reverse row uses a staggered skill order.
- Stack the writing cover above its text and download action.

### Actions and motion

- Project cards must navigate to real project destinations. Social links must lead to real profiles.
- The essay action must download or open the real essay. The reference's “Preparing PDF” timeout is only a prototype and must not be shipped as a substitute for a file.
- Use native scrolling and accessible controls where possible; avoid adding a carousel dependency for the mobile project slider.
- Keep the pixel waves decorative and subordinate to the content.
- Target a 28s linear desktop skills loop and a 32s reverse mobile loop. Pause marquees on hover and provide equivalent behavior for keyboard focus.
- Honor `prefers-reduced-motion`: stop canvas and marquee animation, avoid smooth animated scrolling, and remove nonessential hover zoom.
- Clean up animation frames, observers, media-query listeners, and other browser listeners when React components unmount.

## Visual rules

Follow the full token values in the design-system file. These are the key constraints:

- **Palette:** strictly monochrome. Dark uses charcoal surfaces from `#141313` through `#353435`, off-white `#E5E2E1`, supporting silver `#C8C5CB`/`#919095`, and white `#FFFFFF` for primary emphasis. Light uses `#FDF8F8` surfaces with `#1C1B1C` text and the documented gray container tiers. Do not introduce accent hues, gradients, or colored glows.
- **Typography:** Alata for display and headings, Instrument Sans for body copy and controls, Red Hat Mono for technical metadata. Use Material Symbols Outlined for UI actions and monochrome inline SVGs for brands and skills. Match the documented font sizes, line heights, weights, and tracking rather than improvising type styles.
- **Spacing:** use the 4/8/16/24/32/64px scale. Desktop sections generally use 64px vertical padding; mobile references generally use 32px.
- **Depth:** separate surfaces with tonal layers and subtle 1px outlines. Avoid drop shadows and heavy borders.
- **Shape:** cards use 16px or 20px corners; inner media uses 16px; buttons and navigation are pill-shaped; smaller controls may use 12px corners.
- **Imagery:** portrait, project previews, and essay cover stay grayscale with `object-fit: cover` and the reference's rounded framing. Choose useful `object-position` values for the user's real assets. Do not crop away the portrait's face or important project/essay content.
- **Voice:** direct, understated, and specific. Use sentence case for body copy and clear action labels such as “Check it out” and “Download PDF”. Avoid hype and buzzwords.

The design-system file mentions `components/` sticker sheets, but that directory is absent. Use the four complete HTML references and their screenshots instead.

## Implementation conventions

- Use functional React components and hooks with JavaScript/JSX. Match the existing no-semicolon, single-quote style.
- Keep the single-page structure. Section components live in `src/components/{navbar,home,projects,skills,writing}/`; the shared decorative canvas lives in `src/components/pixel-wave/`. `App.jsx` should primarily compose these sections.
- `src/index.css` owns fonts, design tokens, light/dark themes through the root `.dark` class, global typography, resets, focus/selection rules, and shared Material Symbols styling. `src/App.css` owns the root app shell and shared `.container`; keep section styling in colocated component CSS.
- `App.jsx` owns the current theme and applies the root `.dark` class. `navbar.jsx` owns the `navItems` collection, navigation layout, and anchors, while `navbar/theme-toggle.jsx` is the presentational 44px theme button. Keep its icon and accessible label synchronized with the theme.
- Preserve the navbar's responsive structure: centered navigation with an absolutely positioned toggle on desktop, an inline toggle on mobile, 32px desktop navigation gaps and 16px mobile gaps, and the compact layout below 360px. Header controls sit above section content at `z-index: 30`.
- Home uses `<PixelWave intensity={0.42} opacity={0.6} />`; Skills uses `<PixelWave intensity={0.32} opacity={0.4} />`. Their parent sections need `position: relative` and `overflow: hidden`, with foreground content layered above the canvas. The component implements an 18px grid with 5px pixels at up to 30fps, redraws on resize, follows the root theme, pauses offscreen or in hidden tabs, renders a static pattern for reduced motion, and cleans up its observers/listeners.
- The Projects section uses `projects.jsx` for layout and mobile slider behavior and `project-card.jsx` for each project. Keep the single essay card inside `writing.jsx` unless multiple essays make extraction useful.
- Keep projects, skills, social links, and essay metadata in `src/data/portfolio.js` and render repeated cards from those collections. Desktop and mobile views should share the same content source, including alt text, URLs, slider labels, and pagination.
- Use CSS custom properties for theme and design tokens. The project already uses modern nested CSS, so follow that idiom where useful.
- Store production images under `src/assets/` with descriptive filenames and import them so Vite can include and hash them. Store directly downloadable public files, such as the essay PDF, under `public/` with descriptive filenames. Do not make the production app depend on paths inside the Stitch reference directory.
- Give real assets meaningful names such as `sachin-portrait.webp` or a project-specific preview name; do not carry forward `image_1.png`-style names.
- Remove starter assets and styles once they are unused.
- Do not add a framework, icon package, carousel, animation library, or test framework unless the task genuinely requires it and the dependency is confirmed with the user.

## Accessibility and resilience

- Use semantic `header`, `nav`, `main`, `section`, `article`, and `footer` elements, one page `h1`, and logical heading levels.
- Preserve visible keyboard focus and accessible names for every icon-only button.
- Mark decorative canvases and SVGs `aria-hidden="true"`; hide duplicated marquee items from assistive technology without hiding the primary skill list.
- Write alt text for the actual replacement content. Do not repeat “monochrome” or “black and white” unless it adds useful information.
- Ensure theme-toggle, slider, project, social, and download controls work with a keyboard.
- Handle real content of different lengths and missing/failed images without breaking the layout.
- Use `rel="noreferrer"` for external links opened in a new tab.

## Verification

Run the project's standard checks after implementation changes:

```bash
npm run lint
npm run build
```

There is currently no automated test script. Manually exercise the delivered page in a browser:

- Compare dark and light desktop layouts at 1280px wide against their `screen.png` files.
- Compare dark and light mobile layouts at 390px wide against their `screen.png` files; also check a narrower phone and an intermediate tablet width.
- Test every navigation anchor, social/project link, and the real essay download.
- Test theme toggling, mobile previous/next buttons, dots, touch/trackpad scrolling, keyboard operation, and reduced-motion mode.
- Confirm no unintended horizontal page overflow, broken images, console errors, or placeholder content remains.

For a documentation-only change, running the app checks is unnecessary; verify the document's paths and statements against the repository instead.

## Change discipline

Keep changes scoped to the requested outcome. Preserve the established visual language and responsive behavior while replacing content. Do not add sections, backend services, fabricated case studies, or placeholder interactions without a user request.

Update this file when the project structure, commands, content model, or design rules change so future agents receive accurate guidance.
