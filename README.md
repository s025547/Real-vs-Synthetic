# Real vs. Synthetic: AI & Deepfake Literacy Trainer

A web app that helps everyday adults practice judging whether an online post is authentic, faked, or real material used to mislead. It is a Software Development competition entry built with HTML, CSS and JavaScript modules, with no build step and no server code.

## The problem

AI tools make convincing pictures, voices and videos cheap to produce, and old or cropped material is easy to repackage. Most people never get to practice checking a post and hearing whether they were right.

## Who it is for

Adults with no technical background, including older users. Judges can try the whole idea in the three-case Quick Check.

## Features

- Home page with a three-slide carousel, a tips ticker, a three-step guide and practice categories
- 12 cases: 4 Viral Social Media, 4 Breaking News & Quotes, 4 Everyday Scams
- Three tools: Zoom Lens, Photo & File Info, Original Source Check
- A guided first case and a free hint on every case
- Confidence-weighted scoring
- Training Results Card with accuracy, a before-and-after comparison and one takeaway
- Dark and light modes, and a large text setting

## Accessibility

- Large Text button that scales text and controls
- Keyboard operation, visible focus and a skip link
- Arrow keys move the Zoom Lens
- Verdicts are named in words as well as colored
- Pause buttons for the carousel and ticker, and reduced-motion support
- Native dialogs and labelled controls

Screen reader users hear a short description of each post, not every detail inside the picture. This has not been tested with a screen reader or audited against an accessibility standard.

## Architecture

| File | Responsibility |
| --- | --- |
| `index.html` | Page structure and dialogs |
| `css/theme.css` | Colors, typography, dark and light themes |
| `css/main.css` | Layout and components |
| `js/cases.js` | Case content, drawn SVG evidence and clue positions |
| `js/engine.js` | State, saving, scoring and analytics, with no page access |
| `js/ui.js` | Carousel, ticker, lens, tooltips, guide, hint and clue pins |
| `js/app.js` | Connects the modules to user actions |

`app.js` imports the other three modules. The data flow is: user action, `app.js`, `engine.js` updates state, `ui.js` and `app.js` draw the result.

## Scoring and growth

With confidence `p` from 0.5 to 1:

- Right: `40 + 400 × (0.25 − (1 − p)²)`
- Wrong: `400 × (0.25 − p²)`

This follows the Brier score, so reporting your honest confidence gives the best long-run result. The point total never drops below zero.

If a session includes cases seen before, growth compares the first-ever attempt with the current one on those cases. Otherwise, in sessions of four or more cases, it compares the first half with the last half. Shorter first sessions ask the player to replay.

## Limitations

- Evidence is illustrated, which is easier to read than real AI media.
- The growth figure is a practice indicator, not proof of learning. Repeated cases can be remembered, and different cases differ in difficulty.
- No user study has been run.
- Fonts and icons load from CDNs.

## Run it

JavaScript modules do not load from a double-clicked file. Use a local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Upload `index.html`, `README.md` and the `css` and `js` folders to the root of the repository.
2. In **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Wait a few minutes and open `https://<username>.github.io/<repository>/`.

## Testing with real users

Ask a few adults to play the Quick Check without help. Note where they hesitate, then record what you changed.

## Credits

All people, organizations, places, posts and records are fictional. Icons by Lucide. Fonts from Google Fonts. Disclose any AI assistance as your competition's rules require.
