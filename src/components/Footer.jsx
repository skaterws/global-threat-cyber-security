import { Link } from "react-router-dom";
import { Eyebrow } from "./ui.jsx";
import { bookingUrl } from "../config/booking.js";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Services", to: "/services" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Book a consultation", href: bookingUrl },
      { label: "Send an enquiry", to: "/contact" },
      { label: "Call +1 (626) 640-6411", href: "tel:+16266406411" },
    ],
  },
  {
    title: "Business security",
    links: [
      { label: "Penetration testing", to: "/services/penetration-testing" },
      { label: "Managed IT support", to: "/services/managed-it-support" },
      { label: "On-call support", to: "/services/on-call-support" },
      { label: "Help desk", to: "/services/help-desk" },
    ],
  },
  {
    title: "Web & data",
    links: [
      { label: "SEO & website services", to: "/services/seo-website-services" },
      { label: "Secure data destruction", to: "/services/secure-data-destruction" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-deep">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.4fr]">
          <div>
            <Link to="/" className="inline-flex">
              <img
                src="/images/logo.png"
                alt="Global Threat Cyber Security"
                className="h-32 w-32 rounded-[4px] object-contain"
              />
            </Link>
            <p className="mt-6 max-w-xs font-display text-lg italic text-bone/70">
              Intelligence &amp; Defense
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <Eyebrow>{column.title}</Eyebrow>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="text-[13.5px] text-bone/60 transition-colors hover:text-bone"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-[13.5px] text-bone/60 transition-colors hover:text-bone"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-bone/10 pt-8">
          <div className="flex flex-col gap-4 text-[12px] text-bone/60 md:flex-row md:items-center md:justify-between">
            <p>
              <span className="text-bone/55">Based in </span>Los Angeles, United States
            </p>
            <p>Securing Technology, Operations, Networks, and Enterprises.</p>
          </div>
          <div className="mt-6 flex flex-col gap-2 border-t border-bone/10 pt-6 text-[11.5px] text-bone/55 md:flex-row md:items-center md:justify-between">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© GLOBAL THREAT CYBER SECURITY</span>
              <Link
                to="/privacy"
                className="underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone/60"
              >
                Privacy policy
              </Link>
            </p>
            <p>Security, support and web services for businesses, individuals and families.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
