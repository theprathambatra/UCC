# Universal Construction Chemicals | Navigation and enquiries

## What visitors can do

A site engineer can start at a room, identify the problem, check the product sheet and move a quantity estimate into a quote. A designer can save a kitchen comparison and request a physical sample. A dealer or applicant can reach the correct contact without choosing a chemical first.

The six header destinations are ordinary HTML documents. This keeps the browser’s back button, keyboard links, bookmarks and direct links to PDFs available even on modest phones. The homepage keeps its guided scroll. The new pages use native scrolling, with transitions between documents where supported.

## Visual studies

- [Marvell Tile & Stone on Awwwards](https://www.awwwards.com/sites/marvell-tile-stone) and [Humaan’s case study](https://www.humaan.com/work/marvell-tile-stone) informed the editorial scale, measured spacing, and close views of the craft. UCC’s catalogue places the material at work above the product name.
- [A Life in Storeys](https://www.awwwards.com/sites/a-life-in-storeys) uses parts of a building to reveal narrative chapters. The UCC house uses five numbered locations that open a practical decision, with keyboard navigation and optional playback.
- [Kim Gordon Designs](https://www.awwwards.com/sites/kim-gordon-designs) helped frame the relationship between image, text and navigation. The story uses a single photograph beside the development and production chapters, then drops the sticky treatment on small screens.
- [Codrops GridToSlider](https://github.com/codrops/GridToSlider), [GSAP](https://github.com/greensock/GSAP) and [Chrome Labs View Transitions Toolkit](https://github.com/GoogleChromeLabs/view-transitions-toolkit) informed the transitions. The catalogue and the room viewer use brief transforms. The new pages avoid a second scroll controller, an extra WebGL scene or a client-side router.

## Practical decisions

- [Universal product directory](https://www.chemuniversal.in/our-products.php), [company history](https://www.chemuniversal.in/aboutus.php) and [contact page](https://www.chemuniversal.in/contactus.php) supply names, categories and contacts. The site separates tile grout from engineering grout. [Uni Guard](https://www.chemuniversal.in/waterproofing-solutions-uni-gurad-two-component.php), [GP 50](https://www.chemuniversal.in/engineering-grouts-uni-grouts-gp-50.php) and [Unitop N](https://www.chemuniversal.in/industrial-floor-surfaces-uni-top-n.php) informed application examples. Always confirm a grade against the current manufacturer sheet and actual site conditions.
- [MYK Laticrete’s visualizer](https://myklaticrete.com/estimators-and-visualizers/grout-visualizer/) shows how pattern, joint size and shade interact. In UCC, one scene preserves the lighting across choices. The downloaded image includes the settings. Shade names describe the simulation only.
- [Sika India’s technical documentation](https://ind.sika.com/content/in/main/en/documents-resources/pds.html) informed the separation of document retrieval from product exploration. The library groups data, downloads, installation steps and tools by task.
- [W3C multi-page forms](https://www.w3.org/WAI/tutorials/forms/multi-page/) and [GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/) informed the short choice, details and review flow. The three typed fields are name, preferred reply contact and request. Only the prompt changes. Review allows correction and avoids sending by mistake.

## Enquiry delivery

The Pages site prepares an email in the visitor’s app. Sales, technical, sample and dealer enquiries go to sales@chemuniversal.in. Career enquiries go to info@chemuniversal.in. The visitor sends the email. A copy action supports webmail. The site stores no submission records. Only product context travels between pages in links. Keep personal contact data out of those links. For direct submission, integrate a UCC-approved form endpoint and show confirmation only on a verified response.

## Checks for future changes

1. Build the site, serve the parent folder and open /UCC/ to exercise project-relative paths.
2. Follow all header destinations from the homepage and both product pages on desktop and mobile. Check keyboard focus, closing the menu and reduced motion.
3. Filter by Tiling and select Tile grout. Change pattern, tile, colour and joint width. Save the image and compare the request draft to those selections.
4. Check quote quantities from both calculators, return from review and edit. Test a phone, an email and an invalid reply field. Verify the mail recipient without sending a message.
5. Exercise the five house locations, pause playback, search for a missing resource, clear the search, then download both PDFs.

