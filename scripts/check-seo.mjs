import { access, readFile } from "node:fs/promises";
import { blogPaths } from "../blog/pages.mjs";

const site = "https://velmuruganvaradharaj1122.github.io/MY_portfolio";
const failures = [];
const read = (path) => readFile(new URL("../dist/" + path, import.meta.url), "utf8");
const ensure = (condition, message) => {
  if (!condition) failures.push(message);
};
const tags = (html, name) => html.split("<" + name).slice(1).map((part) => "<" + name + part.split(">")[0] + ">");
const attribute = (tag, name) => {
  const start = tag.indexOf(name + '="');
  return start < 0 ? "" : tag.slice(start + name.length + 2).split('"')[0];
};
const meta = (html, selector, value) => {
  const tag = tags(html, "meta").find((candidate) => attribute(candidate, selector) === value);
  return tag ? attribute(tag, "content") : "";
};
const canonical = (html) => tags(html, "link").find((tag) => attribute(tag, "rel") === "canonical") ?? "";
const title = (html) => html.split("<title>")[1]?.split("</title>")[0] ?? "";

const [home, certificates, sitemap, robots] = await Promise.all([
  read("index.html"),
  read("certificates/index.html"),
  read("sitemap.xml"),
  read("robots.txt")
]);

ensure(title(home).trim().length > 0, "Homepage title is missing.");
ensure(meta(home, "name", "description").trim().length >= 50, "Homepage meta description is missing or too short.");
ensure(attribute(canonical(home), "href") === site + "/", "Homepage canonical URL does not match the live Pages URL.");
ensure(meta(home, "name", "robots").includes("index"), "Homepage is not explicitly indexable.");
ensure(meta(home, "property", "og:url") === site + "/", "Open Graph URL does not match the homepage canonical.");
ensure(meta(home, "name", "twitter:card") === "summary_large_image", "Twitter large-image card is missing.");
ensure(meta(home, "property", "og:image").startsWith(site + "/"), "Open Graph image must use the portfolio URL.");
ensure(meta(home, "name", "twitter:image").startsWith(site + "/"), "Twitter image must use the portfolio URL.");

const marker = '<script type="application/ld+json">';
const jsonLd = home.includes(marker) ? home.split(marker)[1]?.split("</script>")[0] : "";
ensure(Boolean(jsonLd), "Homepage JSON-LD block is missing.");
if (jsonLd) {
  try {
    const schema = JSON.parse(jsonLd);
    ensure(schema["@type"] === "ProfilePage" && schema.mainEntity?.["@type"] === "Person", "Homepage schema should describe a profile and its person.");
    ensure(schema.mainEntity?.name === "Velmurugan V", "Profile schema name does not match the portfolio owner.");
  } catch {
    failures.push("Homepage JSON-LD is not valid JSON.");
  }
}

ensure(title(certificates).toLowerCase().includes("certificate"), "Certificate page title is missing its page topic.");
ensure(attribute(canonical(certificates), "href") === site + "/certificates/", "Certificate page canonical URL is incorrect.");
ensure(!certificates.includes(marker), "Certificate page should not inherit the homepage profile schema.");

const expectedUrls = [site + "/", site + "/certificates/", ...blogPaths.map(path => site + "/" + path)];
const sitemapUrls = sitemap.split("<loc>").slice(1).map((part) => part.split("</loc>")[0]);
ensure(expectedUrls.every((url) => sitemapUrls.includes(url)), "Sitemap must list the home, certificate, and blog canonical URLs.");
ensure(sitemapUrls.length === expectedUrls.length, "Sitemap contains unexpected or duplicate URLs.");
ensure(robots.includes("User-agent: *") && robots.includes("Allow: /"), "robots.txt must allow public crawling.");
ensure(robots.includes("Sitemap: " + site + "/sitemap.xml"), "robots.txt must point to the live sitemap.");

try {
  await access(new URL("../dist/portfolio-preview.jpg", import.meta.url));
} catch {
  failures.push("Social preview image is missing from the production build.");
}

for (const path of blogPaths) {
  const html = await read(path + "index.html");
  ensure(attribute(canonical(html), "href") === site + "/" + path, "Incorrect blog canonical for " + path);
  ensure(tags(html, "h1").length === 1, "Expected one main heading on " + path);
  const localFiles = [...html.matchAll(/(?:href|src)="\/MY_portfolio\/((?:blog\/media|project-previews)\/[^"]+)"/g)];
  for (const [, file] of localFiles) {
    try {
      await access(new URL("../dist/" + file, import.meta.url));
    } catch {
      failures.push("Missing article asset " + file);
    }
  }
}

if (failures.length) {
  console.error("SEO build checks failed:");
  for (const failure of failures) console.error("- " + failure);
  process.exitCode = 1;
} else {
  console.log("SEO build checks passed for homepage, certificates, blog, sitemap, robots.txt and social preview.");
}
