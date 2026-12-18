import { mkdir, readFile, writeFile } from "node:fs/promises";

process.env.NODE_ENV = "production";
const { renderPages, site } = await import("../dist-ssr/prerender.js");
const template = await readFile("dist/index.html", "utf8");
const pages = renderPages();

for (const { path, head, body } of pages) {
  const html = template
    .replace("</head>", () => head + "</head>")
    .replace('<div id="root"></div>', () => body);
  if (!head.includes('rel="canonical"') || !html.includes("<main")) {
    throw new Error(`Incomplete static page: ${path}`);
  }
  await mkdir("dist" + path, { recursive: true });
  await writeFile(`dist${path}index.html`, html);
}

const urls = pages.map(({ path }) => `  <url><loc>${site}${path}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
await writeFile("dist/robots.txt", `User-agent: *
Allow: /
Sitemap: ${site}/sitemap.xml
`);
