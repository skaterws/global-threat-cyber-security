// Single source of truth for page metadata. Imported by the React SEO hook
// (client-side navigation) and by scripts/generate-route-pages.mjs (static HTML).

import { services } from "../content/services.js";

export const SITE = {
  name: "Global Threat Cyber Security",
  url: "https://global-threat-cybersecurity.freebuff.site",
  locale: "en_US",
  phone: "+1 (626) 640-6411",
  phoneHref: "tel:+16266406411",
  locality: "Los Angeles",
  region: "California",
  country: "US",
};

const serviceRoutes = services.map((service) => ({
  path: `/services/${service.id}`,
  title: service.seo.title,
  description: service.seo.description,
  image: service.image,
  imageAlt: service.imageAlt,
  priority: 0.8,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.id}` },
  ],
}));

export const routes = [
  {
    path: "/",
    title: "Global Threat Cyber Security — Network Security in Los Angeles",
    description:
      "Hacker-minded network security for small and medium-sized businesses and for the personal networks families rely on. Assessments, managed defense and breach response in Los Angeles.",
    image: "/images/hero-shield.jpg",
    imageAlt: "Network security operations room with a glowing shield",
  },
  {
    path: "/services",
    title: "Cybersecurity, IT Support & Data Services | Global Threat",
    description:
      "Penetration testing, managed IT support, on-call response, help desk, SEO and website services, and secure data destruction for Los Angeles businesses and households.",
    image: "/images/cables.jpg",
    imageAlt: "Network cabling and switching equipment",
    priority: 0.9,
  },
  ...serviceRoutes,
  {
    path: "/about",
    title: "About Global Threat Cyber Security — Los Angeles",
    description:
      "Eighteen years inside systems and networks, penetration testing since 2005, and 22 years building for the web. Meet the hacker-minded defender behind Global Threat Cyber Security.",
    image: "/images/analyst.jpg",
    imageAlt: "Security analyst reviewing network activity",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Global Threat Cyber Security",
    description:
      "What the enquiry form collects, how FormSubmit delivers it to our inbox, and how to ask Global Threat Cyber Security about your information.",
    image: "/images/office.jpg",
    imageAlt: "Office network with connected workstations",
    priority: 0.4,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy policy", path: "/privacy" },
    ],
  },
  {
    path: "/contact",
    title: "Contact Global Threat Cyber Security — Los Angeles",
    description:
      "Book a consultation or send an enquiry about penetration testing, IT support, website services or secure data destruction. Call +1 (626) 640-6411 or write to us.",
    image: "/images/office.jpg",
    imageAlt: "Office network with connected workstations",
  },
];

export function routeMeta(pathname) {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  return routes.find((route) => route.path === clean) ?? notFoundRoute;
}

// Used for unknown paths: a real page, but never indexed or listed in the sitemap.
export const notFoundRoute = {
  path: "/404",
  title: "Page not found | Global Threat Cyber Security",
  description:
    "The page you were looking for is missing. Browse the services or send an enquiry to Global Threat Cyber Security in Los Angeles.",
  image: "/images/hero-shield.jpg",
  imageAlt: "Network security operations room with a glowing shield",
  noindex: true,
};

export function routeUrl(route) {
  return SITE.url + (route.path === "/" ? "/" : route.path);
}

// Home / section / page trails for visible breadcrumbs and BreadcrumbList data.
export function breadcrumbItems(route) {
  if (route.breadcrumbs) return route.breadcrumbs;
  if (route.path === "/") return [];
  return [
    { name: "Home", path: "/" },
    { name: route.title.split(" — ")[0], path: route.path },
  ];
}

export function breadcrumbSchema(route) {
  return breadcrumbItems(route).map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: SITE.url + (item.path === "/" ? "/" : item.path),
  }));
}
