# davidhristov59.github.io

Personal website of David Hristov, ML Engineer: experience, projects, research and CV.

Live at **https://davidhristov59.github.io/**

## Stack

React 19, Vite and Tailwind CSS, with icons from lucide-react. GitHub Actions builds the site and deploys it to GitHub Pages on every push to `main` (`.github/workflows/main.yaml`).

## Develop

The app lives in `portfolio/`:

```bash
cd portfolio
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # production build in portfolio/dist
```

## Editing content

Almost all content lives in `portfolio/src/data/portfolioData.jsx`: experience, projects, publications, skills, education, certifications and links. Each section's layout is in `portfolio/src/components/`.

- **Projects:** `featured: true` puts a project in the top cards. Every other project needs a `group` from `projectGroups`. `summary` is the one line shown on the page, and `description` is the full text in the popup.
- **CV:** `portfolio/public/Resume_David.pdf`, linked through `cvUrl`.
- **Theme colors:** the CSS variables in `portfolio/src/index.css` (light and dark).
