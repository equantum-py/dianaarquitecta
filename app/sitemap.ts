import { origin, routes } from "./seo";
export default function sitemap() {
  return Object.keys(routes).map((path) => ({ url: origin + path }));
}
