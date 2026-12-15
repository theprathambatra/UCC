# UCC homepage interaction research

The homepage has three practical questions to answer. Which material fits my job? How will it look? How much should I order? The concrete U introduces the brand. The character, sample wall and quantity estimate answer those questions. All three paths end in a product, a tool or a prepared enquiry.

## Patterns used in this build

| Public reference | Technique examined | UCC implementation |
| --- | --- | --- |
| [Three.js multiple elements](https://github.com/mrdoob/three.js/blob/master/examples/webgl_multiple_elements.html) | Visible scene bounds and renderer reuse | The monument, material showcase and product finder share a single character rig. The guide follows the projected U position, carries a job-specific tool, then moves into the interactive finder. Drawing stops offscreen. The monument and material viewer keep their own renderers. |
| [Three.js picking](https://github.com/mrdoob/three.js/blob/master/examples/webgl_interactive_cubes.html) | Convert pointer coordinates into a camera ray | Tap the actual hat mesh to tip it. Other taps return the worker to the front and trigger a wave. |
| [Three.js animation example](https://github.com/mrdoob/three.js/blob/master/examples/webgl_animation_skinning_morph.html) | Smooth transitions between persistent and one-shot actions | The existing character is a hierarchy of meshes. A time-based envelope layers the arm sweep, blink and hat movement over the idle pose. No second character asset is needed. |
| [Drei PresentationControls](https://github.com/pmndrs/drei/blob/master/src/web/PresentationControls.tsx) and [ScrollControls](https://github.com/pmndrs/drei/blob/master/src/web/ScrollControls.tsx) | Damping, scroll ranges and user-controlled rotation | The entry angle settles as the character reaches the center. Drag and arrow controls are additive. A reset restores the front view. The site uses Three.js directly. |
| [use-gesture drag engine](https://github.com/pmndrs/use-gesture/blob/main/packages/core/src/engines/DragEngine.ts) and [model-viewer controls](https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/features/controls.ts) | Pointer capture, gesture intent and discoverability | Keep vertical phone scrolling, constrain turns to the horizontal axis, and provide buttons plus a visible hint. |
| [Two-up](https://github.com/GoogleChromeLabs/two-up) | Compare two aligned DOM surfaces by clipping one | Identical lighting and tile positions isolate the effect of the grout. The comparison follows entry scroll until the visitor moves the native range control. |
| [GSAP ScrollTrigger](https://github.com/greensock/GSAP/blob/master/src/ScrollTrigger.js), [Lenis](https://github.com/darkroomengineering/lenis/blob/main/packages/core/src/lenis.ts) and [Codrops typography](https://github.com/codrops/OnScrollTypographyAnimations) | Shared animation clock, scrubbed progress and staggered entrances | The headings, wall crop and ruler animate on approach. New chapters scroll normally. Reduced motion keeps the controls and removes automatic choreography. |

## Other options evaluated

| Project | Decision |
| --- | --- |
| [Codrops scroll layouts](https://github.com/codrops/ScrollBasedLayoutAnimations) and [GSAP Flip](https://github.com/greensock/GSAP/blob/master/src/Flip.js) | Useful for a future gallery that expands a real jobsite image into its case study. A full-screen transition on every product choice would interrupt comparison. |
| [Postprocessing](https://github.com/pmndrs/postprocessing) | Extra full-screen passes have a GPU cost. Keep the material colours legible and profile on midrange phones before adding depth of field. |
| [NumberFlow](https://github.com/barvian/number-flow) | A count wheel could suggest precision. Keep the low and high bag estimates visible together and update the text immediately. |
| [Locomotive Scroll](https://github.com/locomotivemtl/locomotive-scroll) and [react-spring](https://github.com/pmndrs/react-spring) | The existing Lenis clock and Three.js damping cover these needs. No extra scroll controller or React runtime added. |
| [Three.js canvas textures](https://github.com/mrdoob/three.js/blob/master/examples/webgl_materials_texture_canvas.html), [displacement maps](https://github.com/mrdoob/three.js/blob/master/examples/webgl_materials_displacementmap.html) and [noisejs](https://github.com/josephg/noisejs) | For a later finish viewer, photograph real samples under consistent light and capture surface detail. Procedural grain alone cannot establish a colour match. |

## Next work in priority order

1. Replace the illustrative swatches with UCC-approved codes and paired sample photos. Include the chosen code in each sample request.
2. Build a jobsite gallery from permission-cleared project imagery. Connect each finished surface to the matching layer stack and application guide.
3. With approved product data, expand the adhesive selection path by tile size, substrate and exposure. Until then, the finder asks the technical team for a grade.

## Review checklist

- Tap the opening mascot to split the U. Visit the finder from the navigation and by scrolling. Drag to the back, tap the helmet, reset, then return to the top.
- Try the grout slider with a keyboard. After manual input it should keep its value through scrolling.
- At 500 sq ft and 10 mm, expect 25–28 bags on AAC and 36–39 on clay brick. Check the draft email before sending. No enquiry is submitted automatically.
- Test at reduced motion and without WebGL. The product choices, comparison and estimate remain usable.
