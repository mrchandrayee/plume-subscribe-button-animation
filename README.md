# Subscribe Button Animation — Plume

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/plume-subscribe-button-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A standalone, responsive recreation of the uploaded 5.07-second screen recording.

## Run
1. Extract the ZIP.
2. Open `index.html` in Chrome, Firefox or Safari.
3. No npm, build step, API key or backend is needed.

Optional local server:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## What the video shows
- Dark charcoal/near-black background.
- Heading: **Subscribe Button Animation** with turquoise accent.
- Dark inset panel containing an email address field and muted **Subscribe** button.
- Turquoise outline appears on focus.
- Button brightens on hover/valid entry.
- On submit, button transitions to **Sending…** and a faceted turquoise paper plane flies out of the input.
- Completion state: green/turquoise **Done** and “On its way to [email]. Check your inbox.”
- Creator credit shown in the recording: `@_code_and_chill_`.

## Interactions in this runnable version
- Email validation (requires a valid email-shaped address).
- Focus ring and hover states.
- Submit animation: Subscribe → Sending → paper plane flight → Done.
- Inline success message includes the submitted email.
- Click the completed input/button to reset and try another address.
- Mobile-responsive layout.

## Source snippets visible in the recording
The three code panels are titled `index.html`, `app.css` and `app.js`. Their readable portions are transcribed in `src/video-visible-snippets.txt`. Visible names and details include:
- `.plume__seat`, `.plume__btn`, `.plume__face`, `.plume__words`, `.plume__plane`, `.plume__facet`.
- `viewBox="0 0 1 1"` and four facet polygons.
- Neon theme tokens `--field: #12151c`, `--accent: #2bffc8`, `--accent-off: #232c36`, `--on-ink: #04150f`, `--paper-lit: #2bffc8`, `--paper-dark: #12937a`.
- Plane positioned using `translate(var(--px), var(--py))`.
- Geometry constant `HALF` with four `r` / `t` coordinate pairs and comments A, Q, P, D.
- Comments describe four facets, two per half, vertex walking and a 72° dihedral closure.

The video shows partial code excerpts only. Some symbols and expressions are too small to read confidently, and the full original event logic/geometry implementation is not visible. The runnable `app.js` and CSS below implement the observed email-submit/paper-plane interaction independently; they are not claimed to be a byte-for-byte copy of the unseen original.

## Important
This is a frontend interaction demo. It does not subscribe an address to a mailing list or send an email. A real subscription requires a backend/API and user consent handling.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
