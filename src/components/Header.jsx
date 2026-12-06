import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cx } from "./ui.jsx";
import BookingButton from "./BookingButton.jsx";
import { Menu, X } from "./icons.jsx";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// Treat /services/<slug> as being on the Services section.
const isActive = (pathname, to) => pathname === to || (to !== "/" && pathname.startsWith(`${to}/`));

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="relative z-50">
      <div className="bg-navy">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-bone/75">
          <span>It takes a hacker to stop one.</span>
          <Link
            to="/contact"
            className="text-bone underline decoration-bone/30 underline-offset-4 transition hover:decoration-bone"
          >
            Plan your defense →
          </Link>
        </div>
      </div>

      <div className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur-md">
        <div className="container-x flex h-[74px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Global Threat Cyber Security"
              className="h-11 w-11 rounded-[3px] object-contain"
            />
            <span className="text-[11px] font-semibold uppercase leading-[1.35] tracking-[0.2em] text-ink">
              Global Threat
              <br />
              Cyber Security
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(pathname, item.to) ? "page" : undefined}
                className={cx(
                  "text-[13.5px] transition-colors hover:text-ink",
                  isActive(pathname, item.to) ? "text-ink" : "text-ink/70"
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+16266406411"
              className="hidden text-[13.5px] text-ink/70 transition-colors hover:text-ink xl:block"
            >
              +1 (626) 640-6411
            </a>
          </nav>

          <div className="hidden lg:block">
            <BookingButton variant="dark" size="sm" />
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-ink lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-ink/10 bg-white px-6 pb-6 pt-2 lg:hidden">
            <nav className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cx(
                    "border-b border-ink/10 py-3.5 text-[14px] transition-colors",
                    isActive(pathname, item.to) ? "text-ink" : "text-ink/70"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <a href="tel:+16266406411" className="border-b border-ink/10 py-3.5 text-[14px] text-ink/70">
                +1 (626) 640-6411
              </a>
            </nav>
            <BookingButton variant="dark" size="sm" className="mt-5 w-full" />
          </div>
        )}
      </div>
    </header>
  );
}
