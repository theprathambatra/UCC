# Universal Construction Chemicals

The homepage, Ready Plaster and Tile Fix 111 use Vite, Three.js and GSAP ScrollTrigger.

- `src/index.html` is the company homepage. `src/home.js` controls navigation, product selection, motion and opt-in audio. `src/monument.js` builds the four sections of the U. `src/materials.js` renders the interactive construction layers.
- `src/ready-plaster.html` is the plaster page. Its application guide and calculator can be linked directly with `#application` and `#coverage`.
- The U and orange staircase are conceptual illustrations. Photo credits, infrastructure context and trade references are in src/references.html. The construction samples are conceptual and do not specify application thicknesses. Enquiries use the reviewed email handoff documented in DESIGN-RESEARCH.md.
- To add a product page, add its HTML entry to vite.config.mjs, connect the matching homepage action and build all routes.

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Use `npm run build` to produce a relative-path static site in `dist`. This also refreshes the static files at the repository root for GitHub Pages. Edit source files in `src/`, run `npm run build` and commit the generated changes together with the source. Keep Pages configured for main at the root. Serve the build locally with `npm run preview` or a static host.

## Product pages and playback

- Tile Fix 111 includes #check, #application, #coverage and #specs. Use the manufacturer sheet in src/public for product data. Its table lists 3–12 mm and the application text lists 2–12 mm. The calculator uses the explicit 3 mm reference yield of 4–5 m² per 20 kg. Get confirmation before changing the thickness guidance.
- src/tour.js uses opt-in playback. Scroll, wheel, keyboard navigation and pointer input can take over. The home tour passes through the range and four application examples. No infrastructure supply claim is made. Preserve the linked photo licences and credits.
- The 3D cross sections demonstrate sequencing. The animated depths are exaggerated for legibility.

## Artwork and motion

- The supplied Ready Plaster brochure is the source for the logo, mascot, product data and application instructions. A compressed seven-page copy is provided for download.
- The [img2threejs](https://github.com/img2threejs/img2threejs) procedural approach informed the proportions and reference analysis. The Three.js model in src/mascot.js uses closed geometry for the body, tools, clothing and face. The hidden sides and rear are artistic reconstructions. Only the product label and logo use the supplied images. The original cover figure is the WebGL fallback.
- Drag horizontally to turn the worker or use arrow keys on the canvas. Inspect 360° isolates the worker with four views, vertical tilt and zoom. Escape closes the viewer. The character viewer is opt-in from the Ready Plaster footer.
- src/workbench.js and src/guide.js share a GSAP ScrollTrigger timeline for six illustrated application stages. Drag a scene to change the camera angle. Replay and step controls work independently of scrolling. SVG illustrations remain available without WebGL. Short screens and reduced-motion mode use direct step selection.
- The calculator rounds both bounds up to whole 40 kg bags. It assumes one 10 mm coat with no waste allowance. Coverage is 18–20 sq ft for AAC and 13–14 sq ft for clay brick.

Contact actions use phone and email links. Fonts are bundled locally.

## Global navigation

See [design research and practical checks](DESIGN-RESEARCH.md). The shared Vite transform in pages.mjs generates six standalone destinations and injects the navigation links into both product pages and the homepage. Edit the new pages in src/*.html and the interactions in pages.js, brief.js and grout.js in the same directory. The new images live in src/public/design. Commit the root-level build output with the sources.
