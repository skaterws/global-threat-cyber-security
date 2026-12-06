import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "./icons.jsx";

export const cx = (...classes) => classes.filter(Boolean).join(" ");

const buttonVariants = {
  primary: "bg-bone text-ink border border-bone hover:bg-white hover:border-white",
  dark: "bg-ink text-bone border border-ink hover:bg-deep hover:border-deep",
  outline: "border border-bone/25 text-bone hover:border-bone/70 hover:bg-bone/5",
  outlineDark: "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink/5",
};

export function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  withArrow = true,
  className,
  children,
  ...rest
}) {
  const classes = cx(
    "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] text-[13.5px] font-medium leading-none transition-all duration-300 disabled:opacity-60",
    size === "sm" ? "px-5 py-3" : "px-6 py-3.5",
    buttonVariants[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}

export function ArrowLink({ to, href, className, children, ...rest }) {
  const classes = cx(
    "group inline-flex items-center gap-2 whitespace-nowrap text-[13.5px] font-medium transition-colors duration-300 text-bone/70 hover:text-bone",
    className
  );

  const content = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
      </span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}

export function Eyebrow({ className, children }) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

export function Reveal({ as: Tag = "div", className, delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      {...rest}
      className={cx("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function Accordion({ items, className }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={cx("border-t border-bone/10", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={item.question} className="border-b border-bone/10">
            <h3 className="flex">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex flex-1 items-center justify-between py-6 text-left font-display text-[1.15rem] font-light leading-snug text-bone/90 transition-all"
              >
                {item.question}
                <ChevronDown
                  className={cx(
                    "h-4 w-4 shrink-0 text-bone/55 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>
            <div
              className={cx(
                "grid text-sm transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-6 text-[13.5px] leading-[1.8] text-bone/55">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
