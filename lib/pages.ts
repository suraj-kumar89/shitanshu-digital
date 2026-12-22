import fs from "node:fs";
import path from "node:path";

type PageConfig = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  path: string;
  css: string | null;
};

const CONTENT = path.join(process.cwd(), "content");
const read = (file: string) => fs.readFileSync(path.join(CONTENT, file), "utf8");
const pageConfig = JSON.parse(read("pages.json")) as Record<string, PageConfig>;

export function getPage(slug: string) {
  const config = pageConfig[slug];
  if (!config) return null;

  return {
    ...config,
    slug,
    html: read(`${slug}.html`),
    faq: read(`${slug}.faq.json`),
    graph: read("graph.json"),
    css: config.css ? read(config.css) : null,
  };
}
