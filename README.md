# Universal Construction Chemicals

Interactive Ready Plaster product site built with Vite, Three.js and GSAP ScrollTrigger.

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Use `npm run build` to produce a relative-path static site in `dist`. This also refreshes the static files at the repository root for GitHub Pages. Edit source files in `src/`, run `npm run build` and commit the generated changes together with the source. Keep Pages configured for main at the root. Serve the build locally with `npm run preview` or a static host.

## Artwork and motion

- The supplied Ready Plaster brochure is the source for the logo, mascot, product data and application instructions. A compressed seven-page copy is provided for download.
- The scene uses the [img2threejs](https://github.com/img2threejs/img2threejs) procedural approach. The intake tools provided a detail inventory, landmark guide and de-lit colour map. The custom Three.js factory in mascot.js uses measured cross-sections, face relief and projected UVs. It is a single-view reconstruction with limited yaw. The rear is not designed for inspection. The original artwork is the WebGL fallback.
- guide.js contains the illustrated scroll sequence and the corresponding instructions. Short screens and reduced-motion mode use direct step selection. ScrollTrigger is driven by native scrolling.
- The calculator rounds both bounds up to whole 40 kg bags. It assumes one 10 mm coat with no waste allowance. Coverage is 18–20 sq ft for AAC and 13–14 sq ft for clay brick.

Contact actions use phone and email links. Fonts are bundled locally.
