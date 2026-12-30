import { readFile, writeFile, mkdir } from "node:fs/promises";
import { certificatesSEO } from "../src/seo.js";
import { blogPaths } from "../blog/pages.mjs";

const index = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const certificateHtml = index
  .replace(/<title>.*?<\/title>/, "<title>" + escape(certificatesSEO.title) + "</title>")
  .replace(/(<meta name="description" content=")[^"]*(")/, "$1" + escape(certificatesSEO.description) + "$2")
  .replace(/(<link rel="canonical" href=")[^"]*(")/, "$1" + certificatesSEO.url + "$2")
  .replace(/(<meta property="og:title" content=")[^"]*(")/, "$1" + escape(certificatesSEO.title) + "$2")
  .replace(/(<meta property="og:description" content=")[^"]*(")/, "$1" + escape(certificatesSEO.description) + "$2")
  .replace(/(<meta property="og:url" content=")[^"]*(")/, "$1" + certificatesSEO.url + "$2")
  .replace(/(<meta name="twitter:title" content=")[^"]*(")/, "$1" + escape(certificatesSEO.title) + "$2")
  .replace(/(<meta name="twitter:description" content=")[^"]*(")/, "$1" + escape(certificatesSEO.description) + "$2")
  .replace(/<link rel="preload" as="image"[^>]*>/, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
  .replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><main><h1>My Certificates – Velmurugan V</h1><p>Professional certificates in full-stack development, JavaScript, React, SQL, AI tools and UI/UX.</p><p>Enable JavaScript to view and download certificates.</p><a href="https://velmuruganvaradharaj1122.github.io/MY_portfolio/">Back to portfolio</a></main></noscript>');

const certificatesDirectory = new URL("../dist/certificates/", import.meta.url);
await mkdir(certificatesDirectory, { recursive: true });
await writeFile(new URL("index.html", certificatesDirectory), certificateHtml);

const sitemap = new URL("../dist/sitemap.xml", import.meta.url);
const sitemapXml = await readFile(sitemap, "utf8");
const siteRoot = new URL("../", certificatesSEO.url).href;
const blogEntries = blogPaths.map(path => "  <url><loc>" + siteRoot + path + "</loc></url>").join("\n");
await writeFile(sitemap, sitemapXml.replace("</urlset>", blogEntries + "\n</urlset>"));
