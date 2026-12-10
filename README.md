# Rahul Raja — Portfolio

A cinematic single-page portfolio built with React, Vite and custom CSS.

## Requirements
- Node.js 20 or newer
- npm

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## GitHub Pages
The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site with the repository base path and deploys the `dist` folder.

In repository Settings → Pages, set the build and deployment source to **GitHub Actions**.

## Updating content
- Edit projects in `src/data/projects.js`.
- Edit skill groups in `src/data/skills.js`.
- Add project images to `public/images/` and set their paths in the project data.
- Add your LinkedIn URL in `src/components/Contact.jsx` when ready.
