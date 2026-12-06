import { useEffect } from "react";
import { SITE, breadcrumbSchema, routeMeta, routeUrl } from "./routes.js";

function upsertMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href) {
  let tag = document.head.querySelector('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

function upsertStructuredData(route) {
  const id = "route-structured-data";
  let tag = document.getElementById(id);

  if (route.noindex) {
    tag?.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = id;
    document.head.appendChild(tag);
  }

  const breadcrumbs = breadcrumbSchema(route);
  tag.textContent = JSON.stringify({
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
  });
}

// Keeps the document head in step with the current route. The initial HTML for
// each path is already written with these tags at build time; this covers
// in-app navigation so links, sharing and titles stay correct.
export default function useSeo(pathname) {
  useEffect(() => {
    const route = routeMeta(pathname);
    const url = routeUrl(route);
    const image = SITE.url + route.image;

    document.title = route.title;
    upsertMeta("name", "description", route.description);
    upsertMeta("name", "robots", route.noindex ? "noindex,follow" : "index,follow");

    if (route.noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      upsertCanonical(url);
    }

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:locale", SITE.locale);
    upsertMeta("property", "og:title", route.title);
    upsertMeta("property", "og:description", route.description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:alt", route.imageAlt);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", route.title);
    upsertMeta("name", "twitter:description", route.description);
    upsertMeta("name", "twitter:image", image);
    upsertMeta("name", "twitter:image:alt", route.imageAlt);

    upsertStructuredData(route);
  }, [pathname]);
}
