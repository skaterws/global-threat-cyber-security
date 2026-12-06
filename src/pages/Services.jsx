import { Link } from "react-router-dom";
import { ArrowLink, Button, Reveal } from "../components/ui.jsx";
import CtaBand from "../components/CtaBand.jsx";
import BookingButton from "../components/BookingButton.jsx";
import { services, servicePath } from "../content/services.js";

const engagement = [
  {
    label: "One-time project",
    title: "A defined piece of work",
    body: "An assessment, a penetration test, a website rebuild or a destruction batch with a fixed scope, a fixed price and a written result at the end.",
  },
  {
    label: "Monthly retainer",
    title: "Ongoing coverage",
    body: "Managed IT support, help desk, on-call response or continuing security review, billed monthly against an agreed device and user count.",
  },
  {
    label: "Incident response",
    title: "When something is wrong now",
    body: "An urgent engagement to contain, investigate and recover, which can then settle into one of the ongoing arrangements above.",
  },
];

export default function Services() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src="/images/cables.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="container-x relative pb-20 pt-20 lg:pb-24 lg:pt-28">
          <p className="eyebrow">Global Threat Cyber Security / Services</p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.3rem,4.8vw,4rem)] font-light leading-[1.05] tracking-[-0.01em] text-bone">
            Security, support and the work around them.
          </h1>
          <p className="mt-7 max-w-2xl text-[15px] leading-relaxed text-bone/65">
            Testing that proves where a network is exposed. Support that keeps the working day
            running. A web presence that can be found. And a defensible end for the hardware that
            held your data. Each service stands alone; together they cover the whole life of a
            small business network.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BookingButton />
            <ArrowLink href="#services-index">See what is covered</ArrowLink>
          </div>
        </div>
      </section>

      <section id="services-index" className="border-t border-bone/10 bg-deep py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">Six services / one practice</p>
          <div className="mt-8 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                id={service.id}
                to={servicePath(service)}
                className="group flex flex-col justify-between gap-8 bg-deep p-7 transition-colors duration-300 hover:bg-white/[0.04] lg:p-8"
              >
                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                    {service.number} / {service.label}
                  </p>
                  <h2 className="mt-4 font-display text-[1.35rem] font-light leading-snug text-bone">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[13px] leading-[1.8] text-bone/55">{service.lede}</p>
                </div>
                <span className="flex items-center gap-2 text-[12.5px] text-bone/60 transition-colors duration-300 group-hover:text-bone">
                  Read the detail
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-deep py-24 lg:py-28">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">How engagements are shaped</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Fixed scope, ongoing coverage or an urgent call.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              Most work starts as a one-time project and turns into a regular arrangement once the
              environment is understood. Either way, the scope, the price and the result are agreed
              before the work begins.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-3">
            {engagement.map((item) => (
              <article key={item.label} className="bg-deep p-8 lg:p-10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-bone/55">
                  {item.label}
                </p>
                <h3 className="mt-5 font-display text-[1.4rem] font-light leading-snug text-bone">
                  {item.title}
                </h3>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-bone/55">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/contact">Talk through the options</Button>
            <ArrowLink href="tel:+16266406411">Call +1 (626) 640-6411</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start"
        title="Tell us what is exposed, unsupported or out of date."
        description="A short conversation is usually enough to decide whether you need a test, ongoing support, a better website or a documented end for old hardware."
        actions={
          <>
            <BookingButton />
            <ArrowLink to="/about">How we work</ArrowLink>
          </>
        }
      />
    </>
  );
}
