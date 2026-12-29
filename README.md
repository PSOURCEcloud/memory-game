# PLAYBIT — Memory Match

A responsive, retro handheld–inspired memory card game built with plain **HTML, CSS, and JavaScript**. Flip the cards, find every matching pair, and chase your best time on Easy, Medium, and Hard.

No frameworks, libraries, build tools, or external assets — the whole game lives in three files.

## Features

- **Three difficulties** with dedicated grids: Easy (4×3), Medium (4×4), and Hard (6×4)
- **12 hand-drawn retro icons** built as inline SVG and colored in charcoal and safety orange
- **Smooth 3D card flips** with matched-card glow and a horizontal shake on mismatches
- **Recessed handheld console UI** with retro watermarks, dot-matrix speaker grille, and a `STAGE CLEAR` win modal
- **Live HUD readouts** for moves, elapsed time, matched pairs, and your best run
- **Per-difficulty best scores** saved in `localStorage`
- **Star ratings** from 1 to 3 stars, plus a `NEW BEST` badge when you beat your record
- **Responsive layout** from small phones (320px) up to large desktops
- **Accessible controls** with keyboard support, live status announcements, modal focus trapping, and reduced-motion handling

## How to Play

1. Choose **EASY**, **MEDIUM**, or **HARD**.
2. Click or tap a card to flip it, then flip a second card.
3. If the two icons match, the pair locks face up. If not, both cards shake and flip back after a short delay.
4. Clear the board to open the **STAGE CLEAR** screen with your final time, total moves, star rating, and best score.

The timer starts on your first card flip and stops the moment the final pair is matched.

### Controls

| Action | How |
| --- | --- |
| Flip a card | Click / tap, or focus it and press `Enter` / `Space` |
| Change difficulty | **EASY** / **MEDIUM** / **HARD** pills (starts a new game immediately) |
| Start a fresh board | **NEW GAME** (keeps the current difficulty and best score) |
| Clear the current best score | **RESET BEST** (clears only the active difficulty, with no confirmation prompt) |
| Close the win modal | Close button, `Esc`, or click the backdrop |
| Play the same difficulty again | **PLAY AGAIN** in the win modal |

## Difficulty & Scoring

| Difficulty | Grid | Pairs | Cards | ★★★ | ★★ | ★ |
| --- | --- | --- | --- | --- | --- | --- |
| Easy | 4 × 3 | 6 | 12 | 9 moves or fewer | 10–14 moves | 15+ moves |
| Medium | 4 × 4 | 8 | 16 | 12 moves or fewer | 13–18 moves | 19+ moves |
| Hard | 6 × 4 | 12 | 24 | 18 moves or fewer | 19–27 moves | 28+ moves |

Stars depend only on move count. A new best score requires a faster final time, or the same time with fewer moves.

## Best Scores & Storage

Best runs are stored per difficulty:

- `memory-match.best.easy`
- `memory-match.best.medium`
- `memory-match.best.hard`

Each entry is JSON in the form:

```json
{ "timeMs": 15000, "moves": 8 }
```

- `timeMs` is the whole displayed second count, so the saved value always matches what the player sees.
- A lower time wins; equal times are broken by fewer moves.
- Invalid or corrupted entries are ignored and treated as “no record”.
- **RESET BEST** removes only the active difficulty’s key; the other records remain untouched.
- Storage access is wrapped in error handling, so the game still works if `localStorage` is unavailable.

## Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, grid, container queries, 3D transforms, animations
- **Vanilla JavaScript (ES6+)** — no dependencies, no bundler

### Project Structure

```text
memory-card-game/
├── index.html   # Page structure, HUD, board container, win modal
├── style.css    # PlayBit theme, card animations, modal, responsive rules
├── script.js    # Game state, deck logic, SVG icons, timer, storage, accessibility
└── README.md
```

## Design Notes

- **Palette:** stone `#C9C3BC` background, matte cream `#F5F3EE` console shell, safety orange `#F26419`, charcoal `#1A1A1A`, crisp white card faces
- **Typography:** geometric sans stack (`Space Grotesk`, `Inter`, `system-ui`, `sans-serif`) with tracked uppercase labels and tabular numerals for the timer and counters
- **Card symbols:** Gamepad, Bolt, Star, Heart, Diamond, Moon, Sun, Crown, Rocket, Ghost, Music Note, Flame
- **Backdrop watermarks:** oversized, semi-transparent `RETRO` and `PLAY MORE` text that ignores pointer events
- **Card faces:** tactile cream card backs with an orange sparkle mark; white fronts with charcoal-and-orange inline SVG icons
- **Win modal:** `STAGE CLEAR`, final time, total moves, 1–3 stars, best-run note, optional `NEW BEST` badge, and an orange `PLAY AGAIN` button

## Responsive Behavior

- Breakpoints step down at `760px`, `560px`, `400px`, and `360px`.
- On desktop-sized windows, the board gently scales so the board and controls fit the viewport height.
- On very short desktop windows (for example 1024×600 on Medium or Hard), the page allows vertical scrolling rather than shrinking the cards too far.
- Respects `prefers-reduced-motion: reduce` by disabling flip, shake, and modal animations.

## Accessibility

- Every card is a real `<button>` with a descriptive label that updates as cards flip, mismatch, or match.
- The screen status message is announced through `role="status"` with `aria-live="polite"`.
- The win screen uses `role="dialog"`, `aria-modal="true"`, a focus trap, `Esc` to close, and focus restoration to the card that triggered it.
- Background content is made `inert` while the win modal is open.
- Decorative SVGs are hidden from assistive tech.

## Running Locally

No installation or build step is needed.

**Option 1 — open directly**

Double-click `index.html` to play in your browser.

**Option 2 — local static server**

```bash
python -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173).

## Deployment

The project is fully static and uses relative asset paths, so it can be published directly with **GitHub Pages** from the repository root, or hosted on any static host (Netlify, Vercel, Cloudflare Pages, etc.). No configuration is required.

## Browser Support

Works in current versions of Chrome, Edge, Firefox, and Safari. The layout relies on modern CSS features such as custom properties, grid, container queries, and `inert`; older browsers may lack some visual polish or modal isolation.

## License

No license file is included in this repository.
