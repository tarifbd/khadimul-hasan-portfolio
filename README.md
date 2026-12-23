# K. M. Khadimul Hasan · Portfolio

Personal portfolio website of K. M. Khadimul Hasan, a finance, tax and audit professional (ITP, CACC, CA partly qualified) who also builds software. Based in Dhaka, Bangladesh, working with clients in the USA, UK, Canada and Australia.

## What's on the site

- One live WebGL scene behind the whole page: a suited 3D figure turns to face the visitor in the hero, then dissolves into glowing particles that reshape for each section (globe, network, knot, helix, bar chart, ring, lattice, the initials KH)
- About, Expertise (a 4-sided 3D prism that turns on scroll), an AI/ML learning rail (Phitron), services, a career timeline drawn on scroll, employers and a rotating 3D ring of clients handled
- Selected projects (Inception 23, Chokro, AgenticCourse Studio) and live websites with links to their code
- Skills sphere, qualifications, certificates, contact details and a Download CV button
- Light and dark mode

## Tech stack

- Three.js with custom shaders and bloom post-processing (`scene.js`)
- GSAP with ScrollTrigger and SplitText (scroll and text animation)
- Lenis (smooth scrolling)
- Vanilla Tilt (3D card tilt)
- Plain HTML, CSS and JavaScript: `index.html`, `app.js` (content and motion) and `scene.js` (3D scene), with libraries loaded from jsDelivr

## Run it locally

No build step. Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
