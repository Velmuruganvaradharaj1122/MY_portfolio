import { readFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(new URL("posts.json", import.meta.url), "utf8"));
const site = "https://velmuruganvaradharaj1122.github.io/MY_portfolio/";
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const articlePath = post => "blog/" + post.slug + "/";
const asset = (post, file) => "blog/media/" + post.slug + "/" + file;

export const blogPaths = ["blog/", ...posts.map(articlePath)];

function page({ base, path, title, description, image, body, article = false }) {
  const url = site + path;
  const fullTitle = escape(title + " | Velmurugan V");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
<link rel="stylesheet" href="${base}blog/media/lab-notes.css">
<meta property="og:type" content="${article ? "article" : "website"}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site + image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${site + image}">
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="site-header"><nav aria-label="Main navigation">
<a href="${base}">Velmurugan V</a><a href="${base}#projects">Projects</a><a href="${base}blog/"${article ? "" : ' aria-current="page"'}>Lab Notes</a>
</nav></header>
<main id="content" tabindex="-1">${body}</main>
<footer>Lab Notes by Velmurugan V · <a href="${base}#projects">AI &amp; Software Engineering Lab</a></footer>
</body>
</html>`;
}

function article(post, base) {
  const media = base + asset(post, "");
  const screenshotAlt = {
    CodeLens: "CodeLens form with Python source on the left and readability results on the right",
    SpamShield: "SpamShield message input beside a classification result",
    HouseSense: "HouseSense property fields beside an estimated historical sale price",
  }[post.project];
  const illustration = post.figureCaption
    ? `<figure><img src="${media}example.svg" width="840" height="325" alt="" loading="lazy">
<figcaption>${escape(post.figureCaption)}</figcaption></figure>`
    : "";
  const screenshot = screenshotAlt
    ? '<figure class="project-shot"><img src="' + base + 'project-previews/' + post.project.toLowerCase()
      + '.webp" alt="' + screenshotAlt + '" width="1180" height="780" loading="lazy">'
      + '<figcaption>' + post.project + ' application preview.</figcaption></figure>'
    : post.slug === "scanned-pdf-to-human-approval"
      ? '<figure class="project-shot"><img src="' + media + 'invoice-review.svg" width="840" height="325"'
      + ' alt="Synthetic invoice shows INV-1048, while the OCR candidate substitutes the letter O for zero." loading="lazy">'
        + '<figcaption>Synthetic invoice and candidate OCR output used in the worked example.</figcaption></figure>'
      : "";
  const related = posts.filter(candidate =>
    post.related?.includes(candidate.slug) || candidate.related?.includes(post.slug));
  const relatedLinks = related.map(candidate =>
    `<li><a href="${base + articlePath(candidate)}">${escape(candidate.title)}</a></li>`).join("");
  const workflow = post.steps.map(step => `<li>${escape(step)}</li>`).join("");
  const sections = post.sections.map(([heading, paragraph]) =>
    `<section><h2>${escape(heading)}</h2><p>${escape(paragraph)}</p></section>`).join("");
  const sources = post.sources.map(([title, url, note]) =>
    `<li><a href="${escape(url)}">${escape(title)}</a><p>${escape(note)}</p></li>`).join("");
  return page({
    base, path: articlePath(post), title: post.title, description: post.desc,
    image: asset(post, "poster.png"), article: true,
    body: `<article>
<header class="intro"><p class="topic">${escape(post.topic)} · ${escape(post.project)}</p>
<h1>${escape(post.title)}</h1><p class="lede">${escape(post.desc)}</p><p>By Velmurugan V</p></header>
<img class="banner" src="${media}banner.webp" width="1200" height="420" alt="">
<div class="prose">
<section><h2>Engineering workflow</h2>
<figure><img src="${media}workflow.svg" width="840" height="250" alt="" loading="lazy">
<figcaption>Workflow steps in order.</figcaption></figure><ol class="steps">${workflow}</ol></section>
${sections}
${screenshot}
<section><h2>Worked example</h2>${illustration}<pre><code>${escape(post.example)}</code></pre></section>
${post.demo ? `<p><a href="${post.demo}">Try the live ${escape(post.project)} demo</a></p>` : ""}
<section><h2>Research and references</h2><ul class="refs">${sources}</ul></section>
<section><h2>Downloads</h2><ul>
<li><a href="${media}field-guide.md" download>Case study field guide and checklist (Markdown)</a></li>
<li><a href="${media + post.extra}" download>${escape(post.extraLabel)}</a></li>
<li><a href="${media}poster.png" download>Social poster (PNG)</a></li>
</ul></section>
${relatedLinks ? `<section><h2>Related Lab Notes</h2><ul>${relatedLinks}</ul></section>` : ""}
<p><a href="${base}blog/">All Lab Notes</a></p>
</div></article>`
  });
}

function pages(base) {
  const cards = collection => collection.map(post => `<li><img src="${base + asset(post, "banner.webp")}" width="1200" height="420" alt="" loading="lazy">
<div><p class="topic">${escape(post.topic)} · ${escape(post.project)}</p>
<h2><a href="${base + articlePath(post)}">${escape(post.title)}</a></h2><p>${escape(post.desc)}</p></div></li>`).join("");
  const description = "Technical case studies and practical workflows from the AI & Software Engineering Lab.";
  const index = page({ base, path: "blog/", title: "Lab Notes", description, image: asset(posts[0], "poster.png"),
    body: `<header class="intro"><p class="topic">AI &amp; Software Engineering Lab</p><h1>Lab Notes</h1>
<p class="lede">${escape(description)}</p></header>
<section aria-labelledby="followups"><h2 id="followups">Follow-up studies</h2><ul class="cards">${cards(posts.filter(post => post.figure))}</ul></section>
<section aria-labelledby="launch"><h2 id="launch">Launch collection</h2><ul class="cards">${cards(posts.filter(post => !post.figure))}</ul></section>` });
  return new Map([["blog/", index], ...posts.map(post => [articlePath(post), article(post, base)])]);
}

export default function blogPages() {
  let base;
  return {
    name: "portfolio-blog",
    configResolved(config) { base = config.base; },
    configureServer(server) {
      const routes = pages(base);
      server.middlewares.use((request, response, next) => {
        const path = new URL(request.url, "http://localhost").pathname;
        const relative = path.startsWith(base) ? path.slice(base.length) : "";
        const route = relative.endsWith("/") ? relative : relative + "/";
        if (!routes.has(route)) return next();
        if (relative !== route) {
          response.writeHead(302, { Location: base + route }).end();
          return;
        }
        response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(routes.get(route));
      });
    },
    generateBundle() {
      for (const [route, source] of pages(base)) {
        this.emitFile({ type: "asset", fileName: route + "index.html", source });
      }
    },
  };
}
