// Updates the page title, description, canonical URL and robots tag.
// Used by the homepage (per language) and each case study page.
export function setPageMeta({ title, description, canonical, robots = "index, follow" }) {
  if (title) document.title = title;
  if (description) {
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }
  if (canonical) {
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  }
  let robotsTag = document.querySelector('meta[name="robots"]');
  if (!robotsTag) {
    robotsTag = document.createElement("meta");
    robotsTag.setAttribute("name", "robots");
    document.head.appendChild(robotsTag);
  }
  robotsTag.setAttribute("content", robots);
}
