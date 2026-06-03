# Kaushik Chaturvedula — Portfolio

A fast, multi-page personal portfolio for an **AI & Machine Learning Engineer**, focused on advanced areas like inference engineering, voice agents, reinforcement learning, deep learning, LLMs, Graph RAG, and vectorless (paged-index) RAG.

Built as a React app with client-side routing, animated page transitions, a glassmorphic dark UI, and content that's fully data-driven for easy editing.

## Tech Stack

- **React 18** (Create React App / `react-scripts`)
- **React Router 6** (`HashRouter`) for multi-page routing
- **SCSS** — modular partials with shared theme tokens, mixins, and animations
- **react-transition-group** for animated route transitions
- **Font Awesome** for icons
- Contact form posts to a separate **Node.js** backend via `REACT_APP_BACKEND_URL`

## Features

- **Multi-page app** with animated transitions: Home, About, Experience, Projects, Skills, Contact, plus a themed 404.
- **Home** — hero with a rotating role headline over an ambient aurora + grid backdrop (no heavy 3D obstructing the content).
- **Skills** — seven expertise domains (Inference Engineering, Voice Agents, Reinforcement Learning, Deep Learning, LLMs, Graph RAG, Vectorless RAG) as accent-themed cards.
- **Projects** — featured projects shown as large highlighted cards (with GitHub links and a "Featured" badge), followed by a responsive grid of the rest. Cards use accent icon tiles or screenshots.
- **Performance-conscious** — route-level code splitting, GPU-friendly CSS animations, and full `prefers-reduced-motion` support throughout.
- **Responsive** down to small mobile, with a slide-in mobile nav.

## Getting Started

> Requires **Node.js 18 or 20** (the CRA 5 toolchain is happiest on these LTS versions).

```bash
npm install      # install dependencies
npm start        # dev server at http://localhost:3000/portfolio-website
npm run build    # production build into ./build
```

### Environment

Set the contact-form backend URL in a `.env` file:

```
REACT_APP_BACKEND_URL=https://your-backend.example.com
```

## Editing Content

All copy and data live in [`src/data/`](src/data/) — no component edits needed for routine updates:

- `profile.js` — name, tagline, intro, bio, rotating roles, social links
- `experience.js` — work-history timeline
- `projects.js` — featured + other projects (set `featured: true`, add a `github` link, choose an `icon`/`accent` or `logo`)
- `skills.js` — the seven expertise domains and their skill chips
- `education.js` — degrees and highlights

## Project Structure

```
src/
  data/          editable content (profile, experience, projects, skills, education)
  styles/        shared SCSS: _variables, _mixins, _animations, _base, global
  components/
    Layout/  Nav/  Footer/  PageTransition/  PageLoader/
    sections/    Hero, About, ExperienceTimeline, ProjectsList, SkillsGrid,
                 ContactForm, HomeHighlights
  pages/         one component per route (lazy-loaded)
  hooks/         useReveal, usePrefersReducedMotion
  App.js         layout + animated routes
  index.js       HashRouter entry
```

## Backend

The contact form talks to a separate Node.js service:

🔗 [Portfolio Website Backend](https://github.com/kaushikchaturvedula/portfolio-backend)

## Deployment

Configured for **GitHub Pages** (project subpath set via `homepage` in `package.json`). `HashRouter` is used so deep links resolve without extra server config.

```bash
npm run deploy   # builds and publishes ./build to the gh-pages branch
```

## License

Personal project — all rights reserved.
