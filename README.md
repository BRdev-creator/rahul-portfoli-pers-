# Rahul Raja Cinematic Portfolio

A responsive personal portfolio built with:

- React
- Vite
- Three.js
- React Three Fiber
- Drei
- GSAP
- Lenis
- Custom CSS

## Content policy

The site deliberately includes only these projects:

1. CROWNSHARD
2. LANGUAGE TUTOR

Do not add Lumen Drift, Lost Hearts, SIDP or eVTOL Drone unless Rahul makes a
new editorial decision.

The site contains no invented jobs, internships, awards, testimonials,
statistics or social profile URLs.

## Requirements

Use Node.js 20.19 or newer. Node.js 22 LTS is recommended.

Check your installation:

node --version
npm --version

## Installation

npm install
npm run dev

Open the local URL displayed by Vite.

## Production verification

Run:

npm run build
npm run preview

Then check:

1. The homepage appears instead of a blank screen.
2. The Three.js sculpture loads on desktop and mobile.
3. The fallback sculpture appears if WebGL is unavailable.
4. All navigation links reach the correct sections.
5. The mobile menu opens, closes and responds to Escape.
6. Smooth scrolling is disabled when reduced motion is enabled.
7. Browser console contains no errors.
8. There is no horizontal overflow at 360px.
9. Both project sections show the correct status.
10. No removed projects appear in visible copy or source data.

## Real assets to add

Place these files in `public/images/`:

rahul-portrait-01.webp
rahul-portrait-02.webp
crownshard-cover.webp
language-tutor-cover.webp
og-cover.jpg

The current version uses deliberate placeholders. It does not present generated
images as Rahul’s identity or as real project screenshots.

### Connecting portrait images

In `Story.jsx`, replace:

<PortraitPlaceholder
  label="Portrait 01"
  className="portrait-placeholder--primary"
/>

with:

<img
  className="storyreal-portrait storyreal-portrait--primary"
  src={${import.meta.env.BASE_URL}images/rahul-portrait-01.webp}
  alt="Rahul Raja"
  width="1200"
  height="1600"
/>

Add equivalent markup for the second portrait.

### Connecting project images

In `src/data/projects.js`, change:

image: null

to:

image: ${import.meta.env.BASE_URL}images/crownshard-cover.webp

Use the corresponding file for Language Tutor.

### Connecting project links

When a real public URL exists, replace:

url: null

with the genuine URL. The project button then appears automatically.

## LinkedIn and social profiles

No social URL is included because a genuine URL has not been supplied. Add only
verified profile links.

## Performance controls

The Three.js scene already includes:

- Lower pixel ratio on mobile.
- Fewer particles on mobile.
- Reduced geometry complexity on mobile.
- No post-processing dependency.
- Lazy scene loading.
- A CSS fallback if the scene throws an error.
- Animation reduction for `prefers-reduced-motion`.
- Code splitting for Three.js and motion dependencies.

For the target Intel integrated-graphics laptop, keep:

- Project images below 350 KB where possible.
- Portrait images below 450 KB.
- Textures at 2048px or lower.
- Particle count below 500.
- Device pixel ratio capped below 2.
- Post-processing disabled unless it is tested carefully.

## GitHub Pages deployment

1. Create a GitHub repository.
2. Push this project to the `main` branch.
3. Open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push a new commit or manually start the workflow.
6. The workflow builds with `/<repository-name>/` as the Vite base path.

The resulting URL will normally be:

https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/

## Root-domain deployment

For a custom domain or a root `username.github.io` repository, change the build
environment in `.github/workflows/deploy.yml`:

VITE_BASE: /

## Final asset checklist

Before public launch, provide:

- Two genuine Rahul portrait photographs.
- CROWNSHARD cover artwork or website screenshot.
- Language Tutor interface screenshot or approved concept render.
- Open Graph image.
- Real CROWNSHARD URL, if public.
- Real Language Tutor URL, if public.
- LinkedIn URL, if it should appear.
- Optional downloadable résumé PDF.

## Recommended launch sequence

1. Replace the earlier source with this version.
2. Run `npm install`.
3. Run `npm run build`.
4. Fix any dependency warnings caused by the local environment.
5. Test at 360px, 768px, 1440px and 1920px.
6. Test with reduced motion enabled.
7. Add real compressed images.
8. Run Lighthouse in an incognito browser window.
9. Push to GitHub.
10. Verify every asset path on the deployed GitHub Pages URL.

# Next steps

1. Replace the earlier portfolio files with this source.
2. Run `npm install` and `npm run build`.
3. Add Rahul’s genuine photographs and the two real project covers.
4. Configure real project and social URLs only when available.
5. Test the deployed site on the Intel Core 3 laptop and one physical phone.
6. Keep the CSS fallback if the Three.js scene performs poorly on a specific device.
