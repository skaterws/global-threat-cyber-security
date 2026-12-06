// Writes one real HTML file per route (with its own title, description, canonical,
// Open Graph and structured data) plus robots.txt and sitemap.xml into dist/.
// Runs after `vite build`; the SPA still boots from each file as normal.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { SITE, breadcrumbSchema, notFoundRoute, routes, routeUrl } from "../src/seo/routes.js";

const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");

const escape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function withoutManagedTags(html) {
  return html
    .replace(/[ \t]*<meta\s+property="og:[^"]*"[^>]*\/?>\s*\n?/g, "")
    .replace(/[ \t]*<meta\s+name="twitter:[^"]*"[^>]*\/?>\s*\n?/g, "")
    .replace(/[ \t]*<meta\s+name="robots"[^>]*\/?>\s*\n?/g, "")
    .replace(/[ \t]*<link\s+rel="canonical"[^>]*\/?>\s*\n?/g, "")
    .replace(/[ \t]*<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*\n?/g, "");
}

function structuredData(route) {
  const breadcrumbs = breadcrumbSchema(route);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": routeUrl(route),
        url: routeUrl(route),
        name: route.title,
        description: route.description,
        inLanguage: "en-US",
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
      },
      ...(breadcrumbs.length > 0
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbs,
            },
          ]
        : []),
    ],
  };
}

function headTags(route) {
  const url = routeUrl(route);
  const image = SITE.url + route.image;

  return [
    `<meta name="robots" content="${route.noindex ? "noindex,follow" : "index,follow"}" />`,
    ...(route.noindex ? [] : [`<link rel="canonical" href="${url}" />`]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${escape(route.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(route.title)}" />`,
    `<meta name="twitter:description" content="${escape(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escape(route.imageAlt)}" />`,
    ...(route.noindex
      ? []
      : [`<script type="application/ld+json">${JSON.stringify(structuredData(route))}</script>`]),
  ].join("\n    ");
}

function pageHtml(route) {
  let html = withoutManagedTags(template);

  const title = `<title>${escape(route.title)}</title>`;
  html = /<title>[\s\S]*?<\/title>/.test(html)
    ? html.replace(/<title>[\s\S]*?<\/title>/, title)
    : html.replace("</head>", `  ${title}\n  </head>`);

  const description = `<meta name="description" content="${escape(route.description)}" />`;
  html = /<meta\s+name="description"[\s\S]*?\/>/.test(html)
    ? html.replace(/<meta\s+name="description"[\s\S]*?\/>/, description)
    : html.replace("</head>", `  ${description}\n  </head>`);

  return html.replace("</head>", `    ${headTags(route)}\n  </head>`);
}

for (const route of routes) {
  const html = pageHtml(route);
  const targets = [];

  if (route.path === "/") {
    targets.push(path.join(dist, "index.html"));
  } else {
    const relative = route.path.replace(/^\//, "");
    targets.push(path.join(dist, relative, "index.html"));
    targets.push(path.join(dist, `${relative}.html`));
  }

  for (const target of targets) {
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
  }

  console.log(`seo: ${route.path} -> ${targets.map((t) => path.relative(dist, t)).join(", ")}`);
}

await writeFile(path.join(dist, "404.html"), pageHtml(notFoundRoute), "utf8");
console.log("seo: /404 -> 404.html");

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${routeUrl(route)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.path === "/" ? "monthly" : "monthly"}</changefreq>
    <priority>${route.priority ?? (route.path === "/" ? "1.0" : "0.7")}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;

await writeFile(path.join(dist, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(dist, "robots.txt"), robots, "utf8");
console.log("seo: sitemap.xml, robots.txt");
