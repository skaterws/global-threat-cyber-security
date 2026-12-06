import { ArrowLink, Button } from "../components/ui.jsx";

export default function NotFound() {
  return (
    <section className="bg-ink py-24 lg:py-32">
      <div className="container-x">
        <p className="eyebrow">Error 404 / Page not found</p>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-light leading-[1.07] tracking-[-0.01em] text-bone">
          This page isn’t here.
        </h1>
        <p className="mt-7 max-w-xl text-[15px] leading-[1.85] text-bone/60">
          The address may have been mistyped, or the page that used to live here has moved. Every
          service still has its own page, and the enquiry form is one click away.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button to="/services">See all six services</Button>
          <Button to="/contact" variant="outline">
            Send an enquiry
          </Button>
        </div>

        <div className="mt-10">
          <ArrowLink to="/">Back to the home page</ArrowLink>
        </div>

        <div className="mt-16 max-w-xl border-t border-bone/10 pt-6">
          <p className="text-[12.5px] leading-relaxed text-bone/55">
            Looking for something specific? The services index lists penetration testing, managed IT
            support, on-call support, help desk, SEO and website services, and secure data
            destruction.
          </p>
        </div>
      </div>
    </section>
  );
}
