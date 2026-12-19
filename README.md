# K. M. Khadimul Hasan · Portfolio

Personal portfolio website of K. M. Khadimul Hasan, a finance, tax and audit professional (ITP, CACC, CA partly qualified) who also builds software. Based in Dhaka, Bangladesh, working with clients in the USA, UK, Canada and Australia.

## What's on the site

- A 3D hero: a figure that turns from its back to face the visitor as they scroll
- Services, a career timeline drawn on scroll, employers, and a rotating 3D ring of clients handled
- Selected projects (Inception 23, Chokro, AgenticCourse Studio) and live websites with links to their code
- Skills sphere, qualifications, contact details and a Download CV button
- Light and dark mode

## Tech stack

- Three.js (3D hero scene)
- GSAP with ScrollTrigger and SplitText (scroll and text animation)
- Lenis (smooth scrolling)
- Vanilla Tilt (3D card tilt)
- Plain HTML, CSS and JavaScript in a single `index.html`, with libraries loaded from jsDelivr

## Run it locally

No build step. Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
