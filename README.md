# Survey Studio — Survey Campaign Builder

A responsive React application for building survey campaigns with a real-time, interactive mobile preview. Developed for AppVersal's Frontend Intern Assignment 02.

## Features

- **Content editor:** dynamically generate question pages, edit titles and descriptions, add unlimited options, retain at least two options, toggle additional comments, set CTA text and configure conditional routing.

- **Thank-you page:** toggle visibility, upload PNG/JPG/JPEG/GIF or Lottie JSON media, configure copy, CTA and optional HTTP(S) redirect.

- **Styling editor:** appearance, separate corner radii, backdrop and display delay; question title/subtitle typography and margins; four option layouts; selected/unselected option styling; comment input; CTA and cross-button customization; thank-you typography, media dimensions and CTA styling.

- **Live mobile preview:** changes render immediately. Select answers, enter comments, follow conditions, advance through pages, dismiss or restart the survey, and test a configured display delay.

- Accessible labeled controls, keyboard interaction, responsive editor layout, and reusable React components.
- Viewport-fitted mobile device preview, actual-size inspection mode, direct page navigation and independent editor scrolling.
- Editing or opening a question/thank-you section automatically switches the preview to the relevant page. Small screens have a dedicated Edit/Preview switch.

## Tech stack

React, JavaScript, Vite, CSS, Lucide React, Lottie React.

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+ and npm (Node.js 24 supported).

```bash
npm install
npm run dev
```

Open the local address shown by Vite, usually http://localhost:5173.

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
survey-campaign-builder/
├── src/
│   ├── components/
│   │   ├── ContentEditor.jsx   # Dynamic survey forms
│   │   ├── Controls.jsx        # Reusable form controls
│   │   ├── StyleEditor.jsx    # Styling configuration
│   │   └── MobilePreview.jsx  # Interactive mobile renderer
│   ├── App.jsx                # Layout and shared React state
│   ├── config.js              # Initial state, factories, media and CSS helpers
│   ├── index.css              # Responsive design
│   └── main.jsx               # Application entry point
├── tests/
│   └── smoke.py               # Optional browser smoke test
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Architecture

The editor configuration is stored in a single React state object. Updates use immutable state changes; content and styling controls share the same configuration as the preview. A separate local preview state tracks answers, comments and survey progress. Shared control components keep editor forms consistent and reduce duplication.

The condition editor supports forward navigation to later questions or the finish screen. If several conditions match, the first match is used. The preview supports a display-delay test without slowing down live editing.

This is a frontend-only assignment: configuration and survey responses are held in memory, and refreshing resets them. Uploaded media is held locally in the browser (up to 10 MB per file), not sent to a server. Lottie media uses the JSON animation format.

## Manual verification

1. Change the number of pages from two to three: Question 3 appears.
2. Edit a question title/description, add an option and remove it: preview updates immediately.
3. Enable comments and enter a comment. Select an answer and continue.
4. Add a condition targeting the finish screen and verify the redirect.
5. Enable the thank-you page, preview it, upload media and change its title/CTA.
6. Change appearance, typography, option styles, radius, margins, backdrop and cross-button settings.
7. Switch to checkbox layout and select multiple options.
8. Configure display delay and click the Test delay button. Restart and verify completion.
9. Resize to a compact laptop viewport: the phone and navigation remain visible while the editor scrolls independently. Test the Actual size/Fit screen control and direct page navigation.
10. On a narrow viewport, use Edit/Preview to switch workspaces.
11. Build using npm run build and test the deployed URL on desktop/mobile.

Optional browser smoke test (requires Python, Playwright, and a running Vite development server):

```bash
pip install playwright
playwright install chromium
python tests/smoke.py
```

## Deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Select the Vite framework preset.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy, then replace the placeholder below with the deployment URL.

**Live demo:** [Add your deployed Vercel URL here]

## Author

Ayush Kumar Singh
