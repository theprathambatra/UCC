import { basename } from "node:path";
const pages = {
  products: [
    "Products",
    "Browse Universal construction products by trade, from masonry and tile fixing to concrete repair.",
  ],
  applications: [
    "Applications",
    "Explore a cutaway villa and find the material questions to ask for each surface.",
  ],
  "grout-studio": [
    "Grout studio",
    "Experiment with tile colour, joint width and layout in a kitchen, then save the combination.",
  ],
  "our-story": [
    "Our story",
    "See where Universal Construction Chemicals makes materials and how the work starts on site.",
  ],
  resources: [
    "Resources",
    "Download product documents and find installation guides, coverage calculators and technical support.",
  ],
  contact: [
    "Get in touch",
    "Create a short enquiry for a quotation, technical support, samples or working with Universal.",
  ],
};
export const inputs = Object.keys(pages).map((k) => "src/" + k + ".html");
export const pageLayout = {
  name: "ucc-layout",
  transformIndexHtml: {
    order: "pre",
    handler(html, context) {
      const icons = (source) =>
        source.replaceAll(
          "↗",
          '<svg aria-hidden="true" width="1em" height="1em" style="vertical-align:-.1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 16 16 4M4 4h12v12"/></svg>',
        );
      const page = basename(context.filename, ".html");
      const link = (k) =>
        '<a href="./' +
        k +
        '.html"' +
        (k === page ? ' aria-current="page"' : "") +
        ">" +
        pages[k][0] +
        "</a>";
      const nav = Object.keys(pages)
        .filter((k) => k !== "contact")
        .map(link)
        .join("");
      if (!pages[page]) return icons(html.replace("<!-- site-pages -->", nav));
      const [title, description] = pages[page];
      return icons(`<!doctype html><html lang="en"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title} | Universal Construction Chemicals</title><meta name="description" content="${description}">
 <link rel="icon" href="./mark.png"><script type="module" src="./pages.js"></script>
 </head><body class="${page}">
 <a class="skip" href="#main">Skip to content</a>
 <header class="mast"><a class="word" href="./" aria-label="Universal home"><img src="./mark.png" alt=""> <span>Universal<small>Construction Chemicals</small></span></a>
 <nav id="site" aria-label="Main">${nav}</nav>
 <a class="action" href="./contact.html" ${page === "contact" ? 'aria-current="page"' : ""}>Get in touch <span>↗</span></a>
 <button id="menu" aria-controls="site" aria-expanded="false" aria-label="Open menu"><i></i><i></i></button>
 </header>
 <main id="main">${html}</main>
 <footer class="foot"><div class="row"><a class="word" href="./"><img src="./mark.png" alt="">Universal</a><a href="mailto:sales@chemuniversal.in">sales@chemuniversal.in ↗</a></div>
 <div class="row"><div class="directory"><a href="./">Home</a>${nav}${link("contact")}</div><a href="./references.html">Sources & credits</a></div>
 </footer></body></html>`);
    },
  },
};
