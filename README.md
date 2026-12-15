# Universal Construction Chemicals

Interactive Ready Plaster product site built with Vite, Three.js and GSAP ScrollTrigger.

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Use `npm run build` to produce a relative-path static site in `dist`. This also refreshes the static files at the repository root for GitHub Pages. Edit source files in `src/`, run `npm run build` and commit the generated changes together with the source. Keep Pages configured for main at the root. Serve the build locally with `npm run preview` or a static host.

## Artwork and motion

- The supplied Ready Plaster brochure is the source for the logo, mascot, product data and application instructions. A compressed seven-page copy is provided for download.
- The [img2threejs](https://github.com/img2threejs/img2threejs) procedural approach informed the proportions and reference analysis. The Three.js model in src/mascot.js uses closed geometry for the body, tools, clothing and face. The hidden sides and rear are artistic reconstructions. Only the product label and logo use the supplied images. The original cover figure is the WebGL fallback.
- Drag horizontally to turn the worker or use arrow keys on the canvas. Inspect 360° isolates the worker with four views, vertical tilt and zoom. Escape closes the viewer. Scrolling through the hero controls the turn and arm movement.
- src/workbench.js and src/guide.js share a GSAP ScrollTrigger timeline for six illustrated application stages. Drag a scene to change the camera angle. Replay and step controls work independently of scrolling. SVG illustrations remain available without WebGL. Short screens and reduced-motion mode use direct step selection.
- The calculator rounds both bounds up to whole 40 kg bags. It assumes one 10 mm coat with no waste allowance. Coverage is 18–20 sq ft for AAC and 13–14 sq ft for clay brick.

Contact actions use phone and email links. Fonts are bundled locally.
