import { access, readFile } from "node:fs/promises";

const site = "https://velmuruganvaradharaj1122.github.io/MY_portfolio";
const failures = [];
const read = (path) => readFile(new URL("../dist/" + path, import.meta.url), "utf8");
const ensure = (condition, message) => {
  if (!condition) failures.push(message);
};
const attribute = (tag, name) => {
  const match = tag.match(new RegExp("(?:^|\\s)" + name + '="([^"]*)"'));
  return match?.[1] ?? "";
};
const meta = (html, selector, value) => {
  const tag = html.match(new RegExp("<meta\\b(?=[^>]*" + selector + '="' + value + '")[^>]*>', "i"))?.[0];
  return tag ? attribute(tag, "content") : "";
};
const canonical = (html) => html.match(/<link\\b(?=[^>]*rel="canonical")[^>]*>/i)?.[0] ?? "";
const title = (html) => html.match(/<title>(.*?)<\\/title>/i)?.[1] ?? "";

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

const jsonLd = [...home.matchAll(/<script type="application\\/ld\\+json">([\\s\\S]*?)<\\/script>/g)];
ensure(jsonLd.length === 1, "Homepage should contain exactly one JSON-LD block.");
if (jsonLd.length === 1) {
  try {
    const schema = JSON.parse(jsonLd[0][1]);
    ensure(schema["@type"] === "ProfilePage" && schema.mainEntity?.["@type"] === "Person", "Homepage schema should describe a profile and its person.");
    ensure(schema.mainEntity?.name === "Velmurugan V", "Profile schema name does not match the portfolio owner.");
  } catch {
    failures.push("Homepage JSON-LD is not valid JSON.");
  }
}

ensure(title(certificates).toLowerCase().includes("certificate"), "Certificate page title is missing its page topic.");
ensure(attribute(canonical(certificates), "href") === site + "/certificates/", "Certificate page canonical URL is incorrect.");
ensure(!certificates.includes('type="application/ld+json"'), "Certificate page should not inherit the homepage profile schema.");

const expectedUrls = [site + "/", site + "/certificates/"];
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\\/loc>/g)].map((match) => match[1]);
ensure(expectedUrls.every((url) => sitemapUrls.includes(url)), "Sitemap must list the homepage and certificate page canonical URLs.");
ensure(sitemapUrls.length === expectedUrls.length, "Sitemap contains unexpected or duplicate URLs.");
ensure(robots.includes("User-agent: *") && robots.includes("Allow: /"), "robots.txt must allow public crawling.");
ensure(robots.includes("Sitemap: " + site + "/sitemap.xml"), "robots.txt must point to the live sitemap.");

try {
  await access(new URL("../dist/portfolio-preview.jpg", import.meta.url));
} catch {
  failures.push("Social preview image is missing from the production build.");
}

if (failures.length) {
  console.error("SEO build checks failed:");
  for (const failure of failures) console.error("- " + failure);
  process.exitCode = 1;
} else {
  console.log("SEO build checks passed for homepage, certificates, sitemap, robots.txt and social preview.");
}
