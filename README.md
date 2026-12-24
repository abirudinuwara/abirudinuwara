# Abiru Dinuwara — Network Engineering Portfolio

An original, dependency-free static portfolio implementation using HTML, CSS, inline SVG and vanilla JavaScript. No previous template code, graphics, animations, audio, fonts or assets are used in this version.

## Development
Serve this directory with any local static server, for example `python3 -m http.server 8000`, then open `http://localhost:8000`.

- `index.html`: portfolio content, original diagrams and project details
- `style.css`: responsive design and reduced-motion styles
- `app.js`: persistent theme and typography controls, interactive network explorer, simulated packet animation, searchable project filters, scroll effects and hash navigation
- `favicon.svg`: original AD monogram

## Appearance and interactions
The Theme control offers Daylight and Matrix palettes (Daylight is the default), Modern, Editorial and Mono typography, and a pause-animation option. Preferences are stored locally in the visitor's browser. The homepage network explorer is an illustrative simulation, not a real diagnostic tool. The interface respects reduced-motion preferences and includes keyboard-accessible controls. Mobile layouts use a collapsible sticky navigation menu, safe-area spacing, larger touch targets, single-column cards and staggered entry animations. Continuous network motion pauses when off-screen.

## Deployment
GitHub Pages can deploy the root of the main branch without a build step. Existing project hash URLs use `#/project/<slug>`.

## Content integrity
The portfolio presents CV-based skills, Quadcore IT co-founder experience, Market4U.lk as a client project in progress, PixelForge as an academic architecture design, Smart Time & Leave Management System as an academic team project, and practical network analysis coursework. CivicPulse and Readify link to their existing published work. Add verified email, LinkedIn and CV links when provided.

## Previous version
The former template-based site is preserved in the `archive-template` branch and Git history, with its original licence and attribution notices unchanged. Do not deploy or reuse its assets without complying with that licence.

The new implementation is separate from the archived version.
