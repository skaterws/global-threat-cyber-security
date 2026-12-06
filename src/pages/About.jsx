import { Accordion, ArrowLink, Button, Reveal } from "../components/ui.jsx";
import CtaBand from "../components/CtaBand.jsx";
import BookingButton from "../components/BookingButton.jsx";

const stats = [
  { value: "18+", label: "Years in systems & networks" },
  { value: "2005", label: "Pen testing with Kali / BackTrack" },
  { value: "22", label: "Years building for the web" },
];

const skills = [
  {
    title: "Offensive security",
    items: [
      "Penetration testing on Windows, Unix and Linux networks",
      "Kali / BackTrack testing over wireless and wide-area links",
      "Wireless intrusion and exploit defense",
      "Anti-botnet and anti-spyware software development",
    ],
  },
  {
    title: "Cryptography & secure access",
    items: [
      "Encryption, VPN, SSL/TLS and hybrid schemes",
      "Cryptography and machine-learning concepts in Python and SQL",
      "Workstation security, firewalls, Terminal Services and RDP",
      "Wireless security protocol redesign",
    ],
  },
  {
    title: "Systems & enterprise",
    items: [
      "Active Directory structures, groups and Group Policy",
      "Windows Enterprise administration, OS imaging and automated deployment",
      "Linux, Unix, VMware virtualization and storage design",
      "Novell and IBM server configuration",
    ],
  },
  {
    title: "Software & data",
    items: [
      "C, C++, C#, Python, Java and Delphi — 17+ years",
      "Web: HTML5, CSS, PHP, Perl, ASP, Django",
      "MySQL, CouchDB and Microsoft Access databases",
      "Android apps and C++ / DirectX graphics engines",
    ],
  },
];

const experience = [
  {
    period: "2015, 2018 – Present",
    role: "Cyber Security Engineer",
    company: "Global Threat Cyber Security",
    description:
      "Penetration testing for VPN networks across Windows, Unix and Linux, over wireless interfaces and wide-area networks. Over 15 years of cyber security experience, including a level 3 security clearance held 2001–2005.",
  },
  {
    period: "2008 – 2015",
    role: "CEO / CTO / Owner",
    company: "Advanced Computer Resources",
    description:
      "Ran a technology business serving retail, business and home customers: network security upgrades, hardware and software support, and a six-person customer service team.",
  },
  {
    period: "2001",
    role: "A+ Certified",
    company: "Cerritos College — Computer Science (AA)",
    description:
      "A+ and MSC certifications, with an associate degree in Computer Science (1999–2001).",
  },
];

const approach = [
  {
    label: "01 / See",
    title: "Map what connects",
    body: "Identify devices, wireless access, accounts and internet-facing services so overlooked connections become visible.",
  },
  {
    label: "02 / Strengthen",
    title: "Reduce exposure",
    body: "Review settings and access boundaries, then prioritize the changes that close the most useful routes into the network.",
  },
  {
    label: "03 / Respond",
    title: "Know what comes next",
    body: "Revisit changes and establish clear steps for containment and recovery when activity raises a concern.",
  },
];

const environments = [
  {
    image: "/images/team.jpg",
    alt: "Team working together in a small business office",
    label: "Small & medium-sized businesses",
    title: "Protect the working day",
    body: "We examine workplace devices, shared access, wireless boundaries and external exposure, then organize findings into an action plan your team can use.",
  },
  {
    image: "/images/hero-network.jpg",
    alt: "Changing network infrastructure",
    label: "Changing networks",
    title: "Keep up with what changes",
    body: "New devices and new ways of working can alter a network’s risk. Regular reviews help revisit access, configuration and response priorities.",
  },
  {
    image: "/images/family.jpg",
    alt: "Family at home with connected devices",
    label: "Personal networks",
    title: "Make home access clearer",
    body: "For individuals and families, we focus on router settings, connected devices, guest access and account protection, with understandable next steps.",
  },
  {
    image: "/images/incident.jpg",
    alt: "Incident response investigation",
    label: "When something doesn’t look right",
    title: "A response needs a direction",
    body: "Critical Yield Breach Eradication & Response starts with understanding what may be affected, then containing the immediate concern and investigating the route involved.",
  },
];

const testimonials = [
  {
    quote:
      "They helped us see where access had become too broad and gave us a clear order for addressing it. The recommendations made sense to our team.",
    name: "Marcus R.",
    role: "Small business customer",
  },
  {
    quote:
      "I had questions about the devices connected at home. They explained the risks without making the conversation overwhelming and showed us what to tackle first.",
    name: "Elena P.",
    role: "Home network customer",
  },
  {
    quote:
      "What stood out was the practical approach. We came away with a better understanding of our network and a plan we could actually follow.",
    name: "David L.",
    role: "Business customer",
  },
];

const faqs = [
  {
    question: "What happens in an initial conversation?",
    answer:
      "We discuss the network you use, the people and devices that depend on it, and any specific concern. That helps define whether a focused review, an assessment or ongoing attention makes sense.",
  },
  {
    question: "Do you work with home networks as well as businesses?",
    answer:
      "Yes. Business network security is a primary focus, and we also provide dedicated digital protection for individuals and families. A home review concentrates on the router, wireless settings, connected devices and account-protection priorities.",
  },
  {
    question: "What will we receive after a network assessment?",
    answer:
      "The aim is a prioritized account of what was reviewed, which access or configuration issues deserve attention, and practical next steps. Findings should help you decide what to change first rather than leave you with unexplained alerts.",
  },
  {
    question: "Can you help if we suspect a network issue now?",
    answer:
      "Describe what you have noticed when you get in touch. We can discuss the affected systems and immediate concerns, then determine the appropriate next steps for investigation and containment.",
  },
];

export default function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src="/images/analyst.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="container-x relative pb-24 pt-20 lg:pb-32 lg:pt-28">
          <p className="eyebrow">About Global Threat Cyber Security / Los Angeles</p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.3rem,4.8vw,4rem)] font-light leading-[1.05] tracking-[-0.01em] text-bone">
            It takes a hacker to stop one
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-bone/60">
            We look at networks with an attacker’s curiosity and a defender’s responsibility. Our
            focus is practical network security for small and medium-sized businesses, with
            dedicated protection for individuals and families too.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BookingButton />
            <ArrowLink href="#about-approach">See how we work</ArrowLink>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Intelligence &amp; Defense / 01</p>
            <div className="mt-8 border border-bone/10 p-8">
              <p className="font-display text-[1.3rem] font-light leading-snug text-bone">
                GLOBAL THREAT
              </p>
              <p className="font-display text-[1.3rem] font-light leading-snug text-bone">
                CYBER SECURITY
              </p>
              <p className="mt-6 text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                What guides the work
              </p>
            </div>
          </Reveal>
          <Reveal>
            <h2 className="max-w-xl font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.14] text-bone">
              Security begins with seeing the whole network
            </h2>
            <p className="mt-7 text-[15px] leading-[1.85] text-bone/60">
              A network is more than the equipment in a cabinet. It is every device that connects,
              every account that grants access and every change that can create a new opening. We
              start by understanding those relationships before recommending a fix.
            </p>
            <p className="mt-5 text-[15px] leading-[1.85] text-bone/60">
              Based in Los Angeles, GLOBAL THREAT CYBER SECURITY brings that approach to workplaces
              that need clearer control of shared systems—and to households whose connected devices
              carry everyday life.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">The person behind the work</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              William M. Stone — a whitehat with 18 years inside the machine
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              A technology leader across Unix, Linux and Windows systems, virtualization, storage and
              network infrastructure. William takes a pragmatic approach to complex business needs,
              designing solutions that hold up against the people who would try to break them.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink p-8">
                <p className="font-display text-[2.6rem] font-light leading-none text-bone">
                  {stat.value}
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-bone/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-px grid gap-px border border-t-0 border-bone/10 bg-bone/10 md:grid-cols-2">
            {skills.map((skill) => (
              <article key={skill.title} className="bg-ink p-8 lg:p-10">
                <h3 className="font-display text-[1.35rem] font-light text-bone">{skill.title}</h3>
                <ul className="mt-5 space-y-3">
                  {skill.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-[1.7] text-bone/55">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-bone/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-20">
            <p className="eyebrow">Experience &amp; credentials</p>
            <div className="mt-8 divide-y divide-bone/10 border-y border-bone/10">
              {experience.map((entry) => (
                <Reveal key={entry.role} className="grid gap-4 py-8 lg:grid-cols-[0.5fr_1.5fr] lg:gap-12">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-bone/55">
                    {entry.period}
                  </p>
                  <div>
                    <h3 className="font-display text-[1.35rem] font-light text-bone">{entry.role}</h3>
                    <p className="mt-1 text-[13px] text-bone/60">{entry.company}</p>
                    <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.8] text-bone/55">
                      {entry.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about-approach" className="border-t border-bone/10 bg-deep py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Our network-security lens</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Find the path in. Make the path harder.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              Intelligence &amp; Defense means examining the ways access could be misused, then
              turning what we find into changes people can maintain.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-3">
            {approach.map((step) => (
              <article key={step.title} className="bg-deep p-8 lg:p-10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-bone/55">{step.label}</p>
                <h3 className="mt-5 font-display text-[1.4rem] font-light leading-snug text-bone">
                  {step.title}
                </h3>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-bone/55">{step.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="text-[9.5px] uppercase tracking-[0.4em] text-bone/55">Your network</p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bone/55">
              Visibility → Access → Defense → Review
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Where we put that thinking to work</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Built around the networks people actually use
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              Different environments call for different priorities. The work starts with the
              connections and decisions that matter most in yours.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {environments.map((environment) => (
              <article
                key={environment.title}
                className="group border border-bone/10 bg-white/[0.02]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={environment.image}
                    alt={environment.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                </div>
                <div className="p-8">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-bone/55">
                    {environment.label}
                  </p>
                  <h3 className="mt-4 font-display text-[1.45rem] font-light leading-snug text-bone">
                    {environment.title}
                  </h3>
                  <p className="mt-4 text-[13.5px] leading-[1.8] text-bone/55">
                    {environment.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <Reveal className="mt-16 max-w-3xl">
            <p className="text-[14px] leading-[1.85] text-bone/60">
              That same discipline shapes preventive work: explain the finding, agree on the
              priority and check the network again after changes are made.
            </p>
            <div className="mt-8">
              <BookingButton />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-deep py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Customer reviews</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.12] text-bone">
              Clarity when the stakes feel high
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              The measure of good defense is not just what gets checked. It is whether people
              understand what needs attention next.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex flex-col justify-between bg-deep p-8 lg:p-10"
              >
                <blockquote className="font-display text-[1.15rem] font-light leading-[1.6] text-bone/85">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-bone/10 pt-5">
                  <p className="text-[13px] text-bone/80">{testimonial.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-bone/55">
                    {testimonial.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">A few useful answers</p>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.14] text-bone">
              Before we look at your network
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.85] text-bone/55">
              You do not need a complete device list or a technical diagnosis to start a
              conversation. Tell us what the network supports and what is worrying you.
            </p>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <CtaBand
        eyebrow="The next move"
        title="Know your network before someone else finds its gaps"
        description="Tell us what you rely on. We’ll start with the connections, access and priorities that shape your defense."
        actions={
          <>
            <BookingButton />
            <ArrowLink to="/contact">Or call +1 (626) 640-6411</ArrowLink>
          </>
        }
      />
    </>
  );
}
