import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion, ArrowLink, Button, Reveal, cx } from "../components/ui.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { ChevronLeft, ChevronRight } from "../components/icons.jsx";
import BookingButton from "../components/BookingButton.jsx";
import { services, servicePath } from "../content/services.js";

const heroSlides = [
  { src: "/images/hero-shield.jpg", alt: "Network security operations room with a glowing shield" },
  { src: "/images/hero-network.jpg", alt: "Connected network hardware in a darkened server room" },
];

const trio = [
  {
    title: "Find the gaps",
    body: "Pentesting that shows which routes into an environment actually work, and what closes them",
    to: "/services/penetration-testing",
  },
  {
    title: "Keep watch",
    body: "Managed support and help desk work: patching, backups, accounts and everyday tickets",
    to: "/services/managed-it-support",
  },
  {
    title: "Respond clearly",
    body: "On-call response when something breaks, with containment and a written record",
    to: "/services/on-call-support",
  },
];

const cycle = ["Discover assets", "Test access", "Reduce exposure", "Review changes"];

const lenses = [
  {
    label: "Intelligence",
    heading:
      "See the environment as an intruder might, including the routes that are easy to overlook during ordinary operations.",
    items: ["Connected-device inventory", "External exposure review", "Account and access checks"],
  },
  {
    label: "Defense",
    heading:
      "Prioritize the fixes that limit access, improve visibility and help people respond without losing time.",
    items: ["Network and wireless hardening", "Monitoring recommendations", "Containment and recovery planning"],
  },
];

const scenarios = [
  {
    image: "/images/office.jpg",
    alt: "Office network with several connected workstations",
    title: "A growing office with more devices than visibility",
    body: "New workstations, wireless devices and shared systems can arrive faster than the network plan changes. An assessment maps what is connected and which access routes need tightening.",
    to: "/services/managed-it-support",
    cta: "See managed IT support",
  },
  {
    image: "/images/wifi.jpg",
    alt: "Business wireless access point in an office ceiling",
    title: "Business Wi-Fi that needs firmer boundaries",
    body: "Guest access, employee devices and essential equipment should not all have the same route through a network. We review separation, settings and the controls around who can connect.",
    to: "/services/penetration-testing",
    cta: "See penetration testing",
  },
  {
    image: "/images/incident.jpg",
    alt: "Analyst investigating an unexpected network connection",
    title: "An unexpected connection that calls for a response",
    body: "When activity does not look right, the first steps matter. We help establish what is affected, contain the immediate concern and identify the changes needed to reduce a repeat.",
    to: "/services/on-call-support",
    cta: "See on-call support",
  },
  {
    image: "/images/family.jpg",
    alt: "Family home network with connected devices",
    title: "A home network carrying a family’s digital life",
    body: "Personal networks connect work, communication and everyday devices. A focused review can improve router settings, account protection and the way family devices share access.",
    to: "/services",
    cta: "See all services",
  },
];

const plans = [
  {
    audience: "For personal networks",
    name: "Home Network Review",
    price: "$249",
    period: null,
    meta: "One-time review",
    description:
      "A clear look at the connection and devices your household uses, with practical improvements you can act on.",
    features: [
      "Router and wireless-setting review",
      "Connected-device overview",
      "Guest access recommendations",
      "Account-protection priorities",
      "Written next steps",
    ],
  },
  {
    audience: "For smaller workplaces",
    name: "Business Network Assessment",
    price: "$599",
    period: null,
    meta: "One-time assessment",
    description:
      "A structured review of the network, its access points and its most important exposure paths.",
    features: [
      "Network and device inventory",
      "Wireless and guest-access review",
      "External exposure checks",
      "Access-control review",
      "Prioritized findings and action plan",
    ],
  },
  {
    audience: "For changing networks",
    name: "Defense Check-In",
    price: "$299",
    period: "/ month",
    meta: "Ongoing service",
    description:
      "A regular opportunity to review network changes, revisit priorities and keep security work moving.",
    features: [
      "Scheduled security check-in",
      "Review of new devices and access",
      "Configuration-change guidance",
      "Updated action priorities",
      "Response-plan review",
    ],
  },
  {
    audience: "For broader needs",
    name: "Managed Network Defense",
    price: "$899",
    period: "/ month",
    meta: "Ongoing service",
    description:
      "Continuing security oversight for a business that needs deeper attention to its network and response readiness.",
    features: [
      "Initial network assessment",
      "Ongoing configuration review",
      "Access and exposure oversight",
      "Security-priority updates",
      "Incident-response planning",
    ],
  },
];

const additionalServices = [
  {
    title: "Penetration testing",
    body: "Authorized Kali-based testing of VPN, wireless and wide-area networks across Windows, Unix and Linux.",
  },
  {
    title: "Cryptography & VPN setup",
    body: "Encryption, SSL/TLS and VPN design so data in transit stays private.",
  },
  {
    title: "Active Directory & Group Policy",
    body: "Secure AD structures, user groups and policies, plus Windows enterprise administration.",
  },
  {
    title: "Wireless security redesign",
    body: "Rework Wi-Fi protocols and settings to block intrusion and exploitation over wireless.",
  },
  {
    title: "Anti-botnet & malware defense",
    body: "Custom software to detect and block botnet and spyware activity on Windows machines.",
  },
  {
    title: "Server & virtualization security",
    body: "Hardening Linux, Unix, Windows, Novell and VMware environments, with storage design.",
  },
  {
    title: "Custom security software",
    body: "Tools and applications built in Python, C++, C#, Java and web stacks for your needs.",
  },
  {
    title: "Database & web server management",
    body: "Setup and upkeep of MySQL, CouchDB and Access databases and secure web servers.",
  },
  {
    title: "IT support & hardware repair",
    body: "Troubleshooting, upgrades, OS imaging and end-user support for homes and offices.",
  },
  {
    title: "Staff security training",
    body: "Clear, practical security training and presentations for your team.",
  },
];

const faqs = [
  {
    question: "What does a network review cover?",
    answer:
      "We start with the equipment, wireless access, accounts and internet-facing services in the agreed scope. The review ends with findings in priority order and a conversation about the next steps.",
  },
  {
    question: "Is this only for businesses?",
    answer:
      "No. Our primary focus is network security for small and medium-sized businesses, and we also provide dedicated digital protection tailored to individuals and families.",
  },
  {
    question: "What if I am worried about a breach?",
    answer:
      "Contact us and describe what you have noticed. We can discuss the affected network, the immediate steps already taken and the best way to approach containment and recovery.",
  },
  {
    question: "Do you work on anything beyond networks?",
    answer:
      "Yes. Alongside testing and network work we provide managed IT support, on-call response, a help desk, SEO and website services, and secure data destruction for retired drives and devices. Each one has its own page under Services.",
  },
];

function RadarGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        <defs>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6F5F2" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#F6F5F2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" fill="url(#ringGlow)" r="192" />
        <circle cx="200" cy="200" fill="none" r="72" stroke="rgba(246,245,242,0.14)" strokeWidth="1" />
        <circle cx="200" cy="200" fill="none" r="112" stroke="rgba(246,245,242,0.14)" strokeWidth="1" />
        <circle cx="200" cy="200" fill="none" r="152" stroke="rgba(246,245,242,0.14)" strokeWidth="1" />
        <circle
          className="origin-center animate-[spin_80s_linear_infinite]"
          cx="200"
          cy="200"
          fill="none"
          r="170"
          stroke="rgba(246,245,242,0.3)"
          strokeDasharray="2 9"
          strokeWidth="1"
        />
        <circle cx="200" cy="30" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="330" cy="92" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="370" cy="200" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="330" cy="308" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="200" cy="370" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="70" cy="308" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="30" cy="200" fill="rgba(246,245,242,0.55)" r="2.5" />
        <circle cx="70" cy="92" fill="rgba(246,245,242,0.55)" r="2.5" />
        <line stroke="rgba(246,245,242,0.18)" strokeDasharray="3 5" x1="200" x2="200" y1="200" y2="30" />
        <line stroke="rgba(246,245,242,0.18)" strokeDasharray="3 5" x1="200" x2="370" y1="200" y2="200" />
        <line stroke="rgba(246,245,242,0.18)" strokeDasharray="3 5" x1="200" x2="30" y1="200" y2="200" />
        <line stroke="rgba(246,245,242,0.18)" strokeDasharray="3 5" x1="200" x2="200" y1="200" y2="370" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-[9px] tracking-[0.45em] text-bone/55">YOUR</p>
        <p className="mt-2 font-display text-[1.4rem] tracking-[0.2em] text-bone sm:text-[1.6rem]">
          NETWORK
        </p>
      </div>
      <p className="absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap text-[8.5px] uppercase tracking-[0.24em] text-bone/60 sm:text-[10px]">
        Visibility · Devices · Connections
      </p>
      <p className="absolute bottom-[16%] left-0 max-w-[42%] text-[8.5px] uppercase tracking-[0.24em] text-bone/60 sm:text-[10px]">
        Access · Accounts · Configuration
      </p>
      <p className="absolute bottom-[16%] right-0 max-w-[42%] text-right text-[8.5px] uppercase tracking-[0.24em] text-bone/60 sm:text-[10px]">
        Monitoring &amp; Defense
      </p>
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((index) => (index + 1) % heroSlides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const scrollScenarios = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const step = (card ? card.offsetWidth : 340) + 24;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={index === activeSlide ? slide.alt : ""}
              aria-hidden={index !== activeSlide}
              className={cx(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms]",
                index === activeSlide ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
        </div>

        <div className="container-x relative flex min-h-[78vh] flex-col justify-center pb-40 pt-20 lg:min-h-[82vh] lg:pb-48">
          <h1 className="max-w-3xl font-display text-[clamp(2.6rem,5.6vw,4.9rem)] font-light leading-[1.02] tracking-[-0.015em] text-bone">
            Know your network.
            <br />
            Defend what depends on it.
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-bone/65">
            GLOBAL THREAT CYBER SECURITY brings hacker-minded intelligence and defense to the
            networks small and medium-sized businesses rely on—and to the personal networks
            families use every day. Testing, managed support, a website that can be found and a
            documented end for old hardware sit alongside that network work.
          </p>
          <div className="mt-9">
            <BookingButton />
          </div>
          <div className="mt-12 flex items-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Slide ${index + 1}`}
                onClick={() => setActiveSlide(index)}
                className={cx(
                  "h-[3px] transition-all duration-500",
                  index === activeSlide ? "w-10 bg-bone" : "w-6 bg-bone/30 hover:bg-bone/60"
                )}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="container-x relative z-20 -mt-24 lg:-mt-32">
        <div className="grid border border-bone/10 bg-navy/95 backdrop-blur-sm md:grid-cols-3">
          {trio.map((item, index) => (
            <Link
              key={item.title}
              to={item.to}
              className={cx(
                "group flex flex-col justify-between gap-6 p-8 transition-colors duration-300 hover:bg-white/[0.04] lg:p-10",
                index > 0 && "border-t border-bone/10 md:border-l md:border-t-0"
              )}
            >
              <div>
                <h2 className="font-display text-[1.55rem] font-light leading-snug text-bone">
                  {item.title}
                </h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-bone/55">{item.body}</p>
              </div>
              <svg
                className="h-4 w-4 text-bone/55 transition-all duration-300 group-hover:translate-x-1 group-hover:text-bone"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      <section className="relative isolate overflow-hidden">
        <img
          src="/images/cables.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
        <div className="container-x relative py-28 lg:py-36">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              One connected defense for the whole network
            </h2>
            <p className="mt-7 text-[15px] leading-[1.85] text-bone/60">
              Securing Technology, Operations, Networks, and Enterprises starts with understanding
              what is connected. We look at the devices, accounts, wireless access and
              internet-facing services that make up your working environment.
            </p>
            <p className="mt-5 text-[15px] leading-[1.85] text-bone/60">
              Then we turn that view into priorities: close exposed paths, strengthen everyday
              access and make sure there is a clear way to act when something changes. The same
              careful approach can protect a business network or a household’s connected life.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep py-24 lg:py-28">
        <div className="container-x">
          <RadarGraphic />
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <p className="font-display text-[1.35rem] font-light text-bone">
              Intelligence &amp; Defense
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-bone/60">
              Assess the exposure · Strengthen the controls · Watch for change · Respond with
              purpose
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
            <Reveal>
              <h2 className="max-w-xl font-display text-[clamp(1.9rem,3.8vw,3.2rem)] font-light leading-[1.1] text-bone">
                Think like an attacker.
                <br />
                Build like a defender.
              </h2>
            </Reveal>
            <Reveal>
              <p className="max-w-lg text-[15px] leading-[1.85] text-bone/60">
                It takes a hacker to stop one. Our work begins with the paths someone might actually
                use to enter a network: a poorly protected account, a forgotten device, an open
                service or a weak wireless setup. We turn those findings into a manageable defense
                plan rather than a stack of unexplained alerts.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button to="/contact">Talk about your setup</Button>
                <ArrowLink to="/contact">Ask a question</ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 lg:mt-20">
            <p className="eyebrow">A practical network-security cycle</p>
            <div className="mt-6 grid border-t border-bone/10 sm:grid-cols-2 lg:grid-cols-4">
              {cycle.map((step, index) => (
                <div
                  key={step}
                  className="flex items-baseline gap-3 border-b border-bone/10 py-6 lg:border-b-0 lg:py-8 lg:pr-6"
                >
                  <span className="text-[10px] tracking-[0.2em] text-bone/55">
                    0{index + 1}
                  </span>
                  <span className="text-[13.5px] text-bone/75">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-deep py-24 lg:py-32">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            {lenses.map((lens) => (
              <Reveal key={lens.label}>
                <p className="eyebrow">{lens.label}</p>
                <h3 className="mt-5 max-w-md font-display text-[clamp(1.5rem,2.4vw,2rem)] font-light leading-snug text-bone">
                  {lens.heading}
                </h3>
                <ul className="mt-8 space-y-0 border-t border-bone/10">
                  {lens.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 border-b border-bone/10 py-4 text-[13.5px] text-bone/65"
                    >
                      <span className="h-1 w-1 rounded-full bg-bone/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <div className="mt-20 flex items-center gap-4 sm:gap-6">
            <span className="hidden h-px flex-1 bg-bone/10 sm:block" />
            <p className="w-full text-center text-[10.5px] uppercase tracking-[0.26em] text-bone/55 sm:w-auto sm:whitespace-nowrap">
              Find the path · Close the gap · Check again
            </p>
            <span className="hidden h-px flex-1 bg-bone/10 sm:block" />
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 className="max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
                Where stronger networks begin
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => scrollScenarios(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 text-bone/60 transition hover:border-bone/50 hover:text-bone"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => scrollScenarios(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 text-bone/60 transition hover:border-bone/50 hover:text-bone"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {scenarios.map((scenario) => (
              <article
                key={scenario.title}
                className="group w-[84%] shrink-0 snap-start border border-bone/10 bg-white/[0.02] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={scenario.image}
                    alt={scenario.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-[1.35rem] font-light leading-snug text-bone">
                    {scenario.title}
                  </h3>
                  <p className="mt-4 text-[13px] leading-relaxed text-bone/55">{scenario.body}</p>
                  <div className="mt-6">
                    <ArrowLink to={scenario.to}>{scenario.cta}</ArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Choose a starting point</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Protection matched to what you run
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-bone/60">
              Start with a focused review or build a longer-term plan. Each engagement begins by
              confirming the environment, priorities and scope together.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <BookingButton />
              <ArrowLink to="/contact">Discuss the options</ArrowLink>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <article key={plan.name} className="flex flex-col bg-ink p-8">
                <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                  {plan.audience}
                </p>
                <h3 className="mt-4 min-h-[3.5rem] font-display text-[1.35rem] font-light leading-snug text-bone">
                  {plan.name}
                </h3>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-[2.4rem] font-light leading-none text-bone">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-[13px] text-bone/60">{plan.period}</span>
                  )}
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-bone/55">
                  {plan.meta}
                </p>
                <p className="mt-5 text-[13px] leading-relaxed text-bone/55">
                  {plan.description}
                </p>
                <div className="mt-6">
                  <ArrowLink to="/contact">Discuss this plan</ArrowLink>
                </div>
                <ul className="mt-8 space-y-3 border-t border-bone/10 pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[12.5px] leading-relaxed text-bone/60">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-bone/35" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-bone/10 bg-deep">
        <div className="container-x grid items-center gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <Reveal>
            <p className="eyebrow">Ongoing attention</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-light leading-[1.14] text-bone">
              Defense should change when your network does.
            </h2>
            <p className="mt-7 text-[15px] leading-[1.85] text-bone/60">
              A new location, a new device or a changed way of working can alter the paths into a
              business. Managed Network Defense combines an initial understanding of the environment
              with regular reviews of access, configuration and emerging concerns.
            </p>
            <p className="mt-5 text-[15px] leading-[1.85] text-bone/60">
              That means a clearer record of what matters, a practical order for improvements and a
              response plan people can follow when something needs attention.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ArrowLink to="/contact">Talk through your needs</ArrowLink>
              <ArrowLink to="/contact">Contact us</ArrowLink>
            </div>
          </Reveal>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden border border-bone/10">
              <img
                src="/images/analyst.jpg"
                alt="Security specialist reviewing network activity"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/50 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="max-w-3xl font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Business networks first. Personal networks too.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr_0.9fr] lg:gap-8">
            <Reveal className="order-2 lg:order-1">
              <div className="relative aspect-[4/5] overflow-hidden border border-bone/10">
                <img
                  src="/images/install.jpg"
                  alt="Technician installing a wireless router at home"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal className="order-1 flex flex-col justify-center lg:order-2">
              <blockquote className="border-l border-bone/20 pl-6 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-light italic leading-[1.4] text-bone/85">
                “The network at home deserves the same clear thinking as the network at work.”
              </blockquote>
              <p className="mt-8 text-[14px] leading-[1.85] text-bone/60">
                GLOBAL THREAT CYBER SECURITY provides dedicated digital protection services tailored
                to meet the specific needs of individuals and families. We focus on understandable
                changes: better access settings, a clearer view of connected devices and sensible
                steps for protecting the accounts people depend on.
              </p>
              <p className="mt-5 text-[14px] leading-[1.85] text-bone/60">
                For small and medium-sized businesses, that same attention expands to shared
                systems, employee access, wireless boundaries and continuity when a concern appears.
                Beyond the network, the same practice covers websites that can be found in search
                and the secure retirement of hardware that held data.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ArrowLink to="/contact">Book a review</ArrowLink>
                <ArrowLink to="/about">About our approach</ArrowLink>
              </div>
            </Reveal>
            <Reveal className="order-3">
              <div className="relative aspect-[4/5] overflow-hidden border border-bone/10">
                <img
                  src="/images/router.jpg"
                  alt="Home router on a shelf in a living room"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-deep py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <h2 className="max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Focused services. A stronger whole.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-bone/60">
              Six services, each with its own page: testing that proves where a network is exposed,
              support that keeps the working day running, a web presence that can be found, and a
              defensible end for the hardware that held your data.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-2">
            {services.map((service) => (
              <Reveal key={service.id} className="bg-deep">
                <article className="flex h-full flex-col p-8 lg:p-10">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                    {service.number} / {service.label}
                  </p>
                  <h3 className="mt-4 font-display text-[1.5rem] font-light leading-snug text-bone">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[13.5px] leading-[1.8] text-bone/55">{service.lede}</p>
                  <div className="mt-auto pt-8">
                    <ArrowLink to={servicePath(service)}>Read the detail</ArrowLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Additional services</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Beyond the review: hands-on expertise
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              Eighteen years of engineering means we can also build, configure and repair what we
              find.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => (
              <Reveal key={service.title} className="bg-ink">
                <article className="h-full p-8">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-[1.3rem] font-light leading-snug text-bone">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-bone/55">{service.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowLink to="/services">See the full service list</ArrowLink>
            <ArrowLink to="/contact">Ask about a service</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="See the opening. Close the path."
        description="It takes a hacker to stop one. Bring us the network you depend on; we will help you understand its exposure and decide what to strengthen next."
        actions={<BookingButton />}
      />

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.14] text-bone">
              Good questions to ask first
            </h2>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <CtaBand
        title="Start with a clearer view of what you run."
        actions={
          <>
            <BookingButton />
            <ArrowLink to="/contact">Contact us</ArrowLink>
            <ArrowLink href="tel:+16266406411">Call +1 (626) 640-6411</ArrowLink>
          </>
        }
      />
    </>
  );
}
