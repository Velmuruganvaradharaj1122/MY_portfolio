export const homeSEO = {
  "title": "Velmurugan V | Full-Stack Developer & SEO Specialist",
  "description": "Explore Velmurugan V’s interactive portfolio, MERN stack projects, software engineering experience at Walkaroo International, technical skills and professional certifications.",
  "url": "https://velmuruganvaradharaj1122.github.io/MY_portfolio/"
};

export const certificatesSEO = {
  "title": "Certificates | Velmurugan V – Full-Stack Developer",
  "description": "Explore and download Velmurugan V’s verified full-stack development, React, JavaScript, SQL, AI tools and UI/UX certificates.",
  "url": "https://velmuruganvaradharaj1122.github.io/MY_portfolio/certificates/"
};

export function updatePageSEO(page) {
  document.title = page.title;
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", page.url);
  for (const [selector, value] of [
    ['meta[name="description"]', page.description],
    ['meta[property="og:title"]', page.title],
    ['meta[property="og:description"]', page.description],
    ['meta[property="og:url"]', page.url],
    ['meta[name="twitter:title"]', page.title],
    ['meta[name="twitter:description"]', page.description],
  ]) {
    document.querySelector(selector)?.setAttribute("content", value);
  }
}
