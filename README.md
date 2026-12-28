# Real vs. Synthetic: AI & Deepfake Literacy Trainer

An interactive forensic challenge that trains you to tell authentic media from AI-generated and misleading content. It is built with plain HTML, CSS and JavaScript, with no build step and no backend.

## Features

- **Command Center** with a simulated threat indicator, four ranks, an XP bar, streaks and accuracy by discipline
- **Campaign Mode** with three progressive modules and twelve cases
- **Timed Gauntlet**, a 60-second rapid-fire round with per-answer bonus XP and a time bonus for clearing all cases
- **Forensic Field Guide**, a searchable reference on C2PA, lighting, reflections, lateral reading, reverse-image search and charts
- **Forensic toolkit**: magnifier loupe (1.5× to 5×), EXIF and C2PA inspector, and wire check
- **Confidence wager** from 50% to 100%, followed by hotspot pins and a written breakdown
- Keyboard and touch support, and reduced-motion support

## Verdicts

| Verdict | Meaning |
| --- | --- |
| Authentic | Real media, fairly presented |
| AI-Synthetic | Pixels, words or numbers were fabricated or altered, by AI or by editing |
| Misleading Context | Real material, deceptive presentation |

## Scoring

With confidence `p` between 0.5 and 1:

- Correct: `40 + 400 × (0.25 − (1 − p)²)`
- Wrong: `400 × (0.25 − p²)`

This is based on the Brier score, so the best long-run wager is your honest probability of being right. Campaign replays of attempted cases score at 25%. Streaks add up to 25 XP per correct answer, and the gauntlet adds 25 more. XP never drops below zero.

## Run locally

Open `index.html` in a browser. To serve it over HTTP instead:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Live demo on GitHub Pages

1. Create a repository and add `index.html`, `styles.css`, `challenges.js`, `app.js` and `README.md` to its root.
2. Push to the `main` branch.
3. Open **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. After a minute or two the site is live at `https://<username>.github.io/<repository>/`.

## Files

| File | Role |
| --- | --- |
| `index.html` | Layout, dialogs and CDN links |
| `styles.css` | Theme, glass panels, animation, loupe and scanlines |
| `challenges.js` | Twelve cases with SVG evidence, metadata, records and hotspots |
| `app.js` | Game state, persistence, loupe, timer and breakdowns |

## Dependencies

Tailwind CSS, Lucide icons and Google Fonts load from CDNs, so icons and web fonts need a network connection. The game stays playable without them. The Tailwind Play CDN is intended for prototyping. For a high-traffic deployment, remove its two script tags from `index.html`; `styles.css` already defines the utility classes used here.

## Adding a case

Add a `make({...})` entry in `challenges.js` and list its `id` in one of `window.MODULES`. Hotspot coordinates use the card's 800 × 650 space. Use `mp(x, y, …)` for points measured inside the 752 × 420 media area.

## Privacy and disclaimer

Progress is stored only in your browser's `localStorage`. All posts, people, outlets, places, metadata and records are fictional training material.
