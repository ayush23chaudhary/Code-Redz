# Code Redz — Developer Hub

This is a starter frontend for the Code Redz website: a modern, dark, developer-focused site built with React + Vite, Tailwind CSS, Framer Motion and Chart.js.

Features included:

- React (Vite)
- Tailwind CSS (dark hacker theme, glassmorphism)
- Framer Motion (page + card animations)
- React Router (client-side routing)
- Chart.js (CP stats)
- Modular project structure with components, pages, and data

Admin panel (local-only)

- Navigate to `/admin` to add/edit Projects, Team, and Hackathons.
- Data is stored in browser localStorage (not persisted on server yet).
- Use “Reset to seed” to restore the bundled demo data.

Folder structure (src):

src
├── components
├── data
├── hooks
├── pages
├── App.jsx
└── main.jsx

Run locally

1. Install dependencies:

```bash
cd /Users/ayushchaudhary/Projects/Code_Redz
npm install
```

2. Start dev server:

```bash
npm run dev
```

Open http://localhost:5173

Notes & next steps

- This scaffold uses dummy data in `src/data/*.js`.
- For a backend, add an Express + MongoDB API and wire the Join form & blog posts to it.
- Enhancements you may add:
  - GitHub contribution heatmap (fetch via GitHub API)
  - Live leaderboard via websockets
  - More animations and micro-interactions
# Code-Redz
