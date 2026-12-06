import { Reveal } from "./ui.jsx";

export default function CtaBand({ eyebrow, title, description, actions }) {
  return (
    <section className="relative isolate overflow-hidden border-t border-bone/10 bg-navy">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(246,245,242,0.07),transparent_65%)]" />
      <div className="container-x relative py-24 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.9rem)] font-light leading-[1.14] text-bone">
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.85] text-bone/60">
              {description}
            </p>
          )}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {actions}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
