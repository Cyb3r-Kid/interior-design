# FORMA Studio

An original architecture and interior design demonstration built with Next.js App Router, React, TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Framer Motion, Lenis, Three.js, React Three Fiber, Drei and Lucide.

## Local development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` and `npm run build` for production checks. This project exports static files into `out/`; serve that directory with any static host (`npm start`).

## Content and configuration

- `src/config/site.ts`: brand, domain, images and enquiry endpoint.
- `src/config/projects.ts`: all six concept projects and material palettes.
- `src/config/services.ts`: services and destinations.
- `src/app/globals.css`: colors, typography, layouts and responsive treatments.
- `.env.example`: public domain and optional form endpoint. Rebuild after changing public environment variables.

The default form validates input and downloads a JSON project brief locally. It never claims to send an enquiry. To enable sending, configure a real HTTPS endpoint that accepts JSON POST requests, supports CORS, validates server-side, applies rate limits and returns a 2xx response only after accepting the enquiry. Add the operator's privacy notice before collecting real enquiries. No secrets belong in NEXT_PUBLIC variables.

All projects, scale values and material specifications are illustrative. There are no real business contacts, addresses, reviews or social profiles. Photography is illustrative reference imagery from Unsplash, stored locally. The source photo identifiers are in `src/config/site.ts`; image URLs follow `https://unsplash.com/photos/{photo-id}` only for the image service identifiers, so use the source URLs below for exact original assets: `https://images.unsplash.com/{photo-id}`. Unsplash license: https://unsplash.com/license. Verify asset suitability and provenance for a final commercial brand handoff.

The 3D study is lazy loaded on explicit interaction after entering the viewport. Reduced-motion and unsupported WebGL devices retain a still image. Touch users can orbit without blocking vertical page scroll outside the canvas. All animated effects clean up on route changes. A native image dialog supports Escape, keyboard arrows and focus containment.

Static hosting uses locally optimized image variants and Next Image with a custom responsive WebP loader and explicit sizes; Next's server image optimizer is unavailable on static exports. Fonts are downloaded and self-hosted at build time through next/font.

## Pages

Home, Studio, Architecture, Interiors, Projects (category filters), six individual concept pages, Contact, 404, sitemap.xml and robots.txt.

## Editorial redesign

The landscape edition replaces the hero with an original golden-hour residence visualization and a dedicated three-line mobile composition. `src/app/upgrade.css` holds the current refinements; `src/components/cinematic-hero.tsx` owns the hero content. The local master asset is `public/images/forma-golden-residence-source.png`; its built-in image-generation prompt and provenance are in `public/images/ASSET-NOTES.txt`. Generated image assets represent illustrative concepts.

The light pavilion now includes procedural stone textures, concrete slabs, glazed rooms, a reflecting pool, bronze sculpture and assembled/exploded states. It pauses rendering offscreen and in hidden tabs. Reduced-motion, unsupported WebGL, data-saving and low-memory touch devices keep a static scene; WebGL is loaded only on explicit activation. The static view is captured from this same original scene with `node scripts/capture-study.mjs`.

Motion uses one GSAP matchMedia lifecycle, synchronized Lenis/ScrollTrigger updates and layered image/typography transforms. Touch devices use lower parallax distances. Runtime reduced-motion changes clean up animation and WebGL. Capture all ten requested viewport widths with `node scripts/responsive-review.mjs`; the contact sheet and full-page reviews are saved under ignored `test-results/responsive/`.

The homepage is a new composition: dusk facade hero, asymmetric studio spread, cinematic statement, image-preview service rows, six-project portfolio, sculptural 3D installation, design principles, horizontal material gallery, process timeline and closing invitation. Shared navigation, typography, forms, project captions and footer styling are refined while all existing routes and content remain available.

`src/app/redesign.css` defines the new visual system. `src/components/home-experience.tsx` contains the once-per-session entrance, service preview and keyboard/touch material gallery. No new dependencies were added. The 3D still is an original screenshot of the implemented scene; new reference photographs are recorded in the central image configuration.

Run `npm run test:e2e` against `npm start` after building. Tests cover all 12 content routes, portfolio filtering, image dialog, mobile navigation, form validation/download, reduced motion, 3D activation and overflow at 320, 360, 375, 390, 414, 430, 768, 1024, 1440 and 1920px. `node scripts/capture.mjs` saves desktop/mobile visual checks to ignored `test-results/`.
