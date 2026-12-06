import { Link, useParams } from "react-router-dom";
import { ArrowLink, Button, Reveal } from "../components/ui.jsx";
import CtaBand from "../components/CtaBand.jsx";
import NotFound from "./NotFound.jsx";
import { services, serviceBySlug, servicePath } from "../content/services.js";
import { topicForService } from "../content/contactTopics.js";

function DiscussLink({ service, children }) {
  return (
    <Button to={`/contact?topic=${encodeURIComponent(topicForService(service.id))}`}>
      {children}
    </Button>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const others = services.filter((item) => item.id !== service.id);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src={service.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="container-x relative pb-20 pt-12 lg:pb-24 lg:pt-16">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.18em] text-bone/55">
            <Link to="/" className="transition-colors hover:text-bone">
              Home
            </Link>
            <span className="px-2 text-bone/55">/</span>
            <Link to="/services" className="transition-colors hover:text-bone">
              Services
            </Link>
            <span className="px-2 text-bone/55">/</span>
            <span className="text-bone/65">{service.title}</span>
          </nav>

          <div className="mt-10 flex items-baseline gap-4">
            <span className="font-display text-[2.4rem] font-light leading-none text-bone/40">
              {service.number}
            </span>
            <p className="eyebrow">{service.label}</p>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.06] tracking-[-0.01em] text-bone">
            {service.title}
          </h1>
          <p className="mt-7 max-w-2xl text-[15.5px] leading-[1.8] text-bone/70">{service.lede}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <DiscussLink service={service}>{service.cta}</DiscussLink>
            <ArrowLink to="/services">All services</ArrowLink>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            {service.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-[14.5px] leading-[1.85] text-bone/55 first:mt-0">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 border-l border-bone/20 pl-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-bone/55">Best suited to</p>
              <p className="mt-2 text-[13.5px] leading-[1.8] text-bone/60">{service.bestFor}</p>
            </div>

            <p className="mt-7 max-w-xl text-[12.5px] leading-[1.8] text-bone/55">{service.note}</p>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-bone/10">
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
            </div>
          </Reveal>

          <Reveal>
            <div className="border border-bone/10 bg-white/[0.02] p-7 sm:p-9">
              <p className="eyebrow">What the work covers</p>
              <ul className="mt-6 space-y-3">
                {service.covered.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-[1.7] text-bone/60">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-bone/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-px border border-bone/10 bg-white/[0.02] p-7 sm:p-9">
              <p className="eyebrow">What you end up with</p>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-[1.7] text-bone/60">
                    <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-bone/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <DiscussLink service={service}>Ask about this service</DiscussLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-deep py-20 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Other services</p>
          <div className="mt-8 grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.id}
                to={servicePath(item)}
                className="group flex items-start justify-between gap-4 bg-deep p-6 transition-colors duration-300 hover:bg-white/[0.04]"
              >
                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                    {item.number} / {item.label}
                  </p>
                  <p className="mt-3 font-display text-[1.15rem] font-light leading-snug text-bone">
                    {item.title}
                  </p>
                </div>
                <span className="mt-1 text-bone/55 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-bone">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start"
        title="Tell us what is exposed, unsupported or out of date."
        description="A short conversation is usually enough to decide whether you need a test, ongoing support, a better website or a documented end for old hardware."
        actions={
          <>
            <DiscussLink service={service}>Discuss this service</DiscussLink>
            <ArrowLink to="/services">See every service</ArrowLink>
          </>
        }
      />
    </>
  );
}
