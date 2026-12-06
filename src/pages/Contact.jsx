import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLink, Button, Reveal, cx } from "../components/ui.jsx";
import CtaBand from "../components/CtaBand.jsx";
import BookingButton from "../components/BookingButton.jsx";
import { bookingUrl } from "../config/booking.js";
import { Check } from "../components/icons.jsx";
import { topics } from "../content/contactTopics.js";

const emptyForm = { name: "", email: "", organisation: "", topic: "", message: "" };

const waysToReach = [
  {
    label: "01 / Plan",
    title: "Make time to talk",
    body: "Book a consultation to walk through your network, your team, your website or the hardware you need to retire, and the kind of help that fits.",
    action: { href: bookingUrl, label: "Book a consultation" },
  },
  {
    label: "02 / Write",
    title: "Explain the concern",
    body: "Use the enquiry form for penetration testing, managed support, help desk, a website or secure data destruction.",
    action: { href: "#contact-enquiry", label: "Go to the form" },
  },
  {
    label: "03 / Call",
    title: "Speak with us",
    body: "If you would rather explain your situation by phone, reach us directly.",
    action: { href: "tel:+16266406411", label: "+1 (626) 640-6411" },
  },
];

// Enquiries are emailed to Skaterws@gmail.com through FormSubmit's form backend.
// Override with VITE_CONTACT_ENDPOINT in .env to send them somewhere else.
const defaultEndpoint = "https://formsubmit.co/ajax/Skaterws@gmail.com";
const contactEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || defaultEndpoint).trim();

async function submitEnquiry(values) {
  const response = await fetch(contactEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: "New enquiry — Global Threat Cyber Security",
      ...values,
    }),
  });

  if (!response.ok) {
    throw new Error(`Enquiry submission failed with status ${response.status}.`);
  }

  // Form endpoints such as FormSubmit answer 200 and report failures in the body.
  const result = await response.json().catch(() => null);
  if (result && String(result.success) === "false") {
    throw new Error(result.message || "The form endpoint rejected the submission.");
  }
}

export default function Contact() {
  // Services-page buttons link here with ?topic=<service topic>.
  const [searchParams] = useSearchParams();
  const requestedTopic = searchParams.get("topic");
  const preselectedTopic = topics.includes(requestedTopic) ? requestedTopic : "";

  const [values, setValues] = useState(() => ({ ...emptyForm, topic: preselectedTopic }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const successHeadingRef = useRef(null);
  const errorCount = Object.keys(errors).length;

  // Move focus to the confirmation once the form has been replaced by it.
  useEffect(() => {
    if (status === "sent") successHeadingRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (!preselectedTopic) return;

    setValues((current) =>
      current.topic === preselectedTopic ? current : { ...current, topic: preselectedTopic }
    );

    // Take the visitor to the form itself, after the route's scroll-to-top runs.
    const frame = requestAnimationFrame(() => {
      document
        .getElementById("contact-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [preselectedTopic]);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please add a valid email address.";
    }
    if (!values.message.trim()) {
      nextErrors.message = "Tell us a little about what is happening.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = ["name", "email", "message"].find((field) => nextErrors[field]);
      if (firstInvalid) {
        requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus());
      }
      return;
    }

    setStatus("sending");
    try {
      await submitEnquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        organisation: values.organisation.trim(),
        topic: values.topic,
        message: values.message.trim(),
      });
      setStatus("sent");
      setValues(emptyForm);
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src="/images/office.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="container-x relative pb-24 pt-20 lg:pb-32 lg:pt-28">
          <p className="eyebrow">Global Threat Cyber Security / Contact</p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.3rem,4.8vw,4rem)] font-light leading-[1.05] tracking-[-0.01em] text-bone">
            Let’s talk about what your network needs.
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-bone/60">
            A growing business, a connected household, a website nobody finds or a cupboard of old
            drives: tell us what you’re dealing with. Whether the work is testing, ongoing support,
            a better site or retiring hardware, it starts with a short conversation about what you
            have.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BookingButton />
            <ArrowLink href="#contact-enquiry">Send an enquiry</ArrowLink>
          </div>
        </div>
      </section>

      <section id="contact-enquiry" className="border-t border-bone/10 bg-ink py-24 lg:py-28">
        <div role="status" aria-live="polite" className="sr-only">
          {status === "sending" && "Sending your enquiry."}
          {status === "sent" && "Your enquiry has been sent. Thank you."}
          {status === "idle" &&
            errorCount > 0 &&
            `${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} attention. Check the highlighted field.`}
        </div>
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">Start the conversation</p>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.14] text-bone">
              Tell us where to focus.
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.85] text-bone/60">
              Penetration testing, managed support, an urgent call, day-to-day help desk, a website
              or the retirement of old hardware: we work on all of it with small and medium-sized
              businesses, and with individuals and families. A short description of your setup and
              what you need helps us start in the right place.
            </p>
            <div className="mt-8 border-t border-bone/10 pt-6">
              <p className="text-[13px] text-bone/70">Send an enquiry</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-bone/55">
                Pick the closest topic and tell us what you have in front of you. We’ll come back
                with the right next step.
              </p>
              <p className="mt-4 text-[12.5px] leading-relaxed text-bone/60">
                Prefer a scheduled slot?{" "}
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-bone/25 underline-offset-4 transition hover:text-bone"
                >
                  Book a consultation
                </a>{" "}
                and choose a time that suits you.
              </p>
            </div>
          </div>

          {status === "sent" ? (
            <div className="border border-bone/12 bg-white/[0.03] p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/25">
                <Check className="h-4 w-4 text-bone" />
              </span>
              <h3
                ref={successHeadingRef}
                tabIndex={-1}
                className="mt-6 font-display text-2xl font-light text-bone focus:outline-none"
              >
                Thank you — your enquiry is in.
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-bone/55">
                We’ll read what you shared and come back to you about the work, the priorities and
                the right next step.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  requestAnimationFrame(() => document.getElementById("name")?.focus());
                }}
                className="mt-8 text-[13px] text-bone/60 underline decoration-bone/25 underline-offset-4 transition hover:text-bone"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              id="contact-form"
              noValidate
              aria-busy={status === "sending"}
              onSubmit={handleSubmit}
              className="border border-bone/12 bg-white/[0.03] p-7 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-bone/60"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    className="field-input"
                    value={values.name}
                    onChange={updateField("name")}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-2 text-[11.5px] text-red-300/80">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-bone/60"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="field-input"
                    value={values.email}
                    onChange={updateField("email")}
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-2 text-[11.5px] text-red-300/80">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-bone/60"
                  >
                    Business or household
                  </label>
                  <input
                    id="organisation"
                    className="field-input"
                    value={values.organisation}
                    onChange={updateField("organisation")}
                    placeholder="Company, or home"
                    autoComplete="organization"
                  />
                </div>
                <div>
                  <label
                    htmlFor="topic"
                    className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-bone/60"
                  >
                    What can we help with?
                  </label>
                  <select
                    id="topic"
                    className={cx("field-input", !values.topic && "text-bone/55")}
                    value={values.topic}
                    onChange={updateField("topic")}
                  >
                    <option value="">Select a topic</option>
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-bone/60"
                >
                  Tell us about the setup or project
                </label>
                <textarea
                  id="message"
                  rows="5"
                  className="field-input resize-none"
                  value={values.message}
                  onChange={updateField("message")}
                  placeholder="The network and devices, a website, hardware to retire, or something that does not look right."
                  required
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-[11.5px] text-red-300/80">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </Button>
                <p className="max-w-[240px] text-[11px] leading-relaxed text-bone/55">
                  Please do not include passwords or payment information.
                </p>
              </div>

              <p className="mt-6 border-t border-bone/10 pt-5 text-[11.5px] leading-relaxed text-bone/55">
                Your name, email and message are sent through FormSubmit to our inbox. Read the{" "}
                <Link
                  to="/privacy"
                  className="underline decoration-bone/25 underline-offset-4 transition hover:text-bone/70"
                >
                  privacy policy
                </Link>
                .
              </p>

              {status === "error" && (
                <p role="alert" className="mt-4 text-[12.5px] text-red-300/80">
                  Something went wrong sending that. Please try again, or call +1 (626) 640-6411.
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      <section className="border-t border-bone/10 bg-deep py-24 lg:py-28">
        <div className="container-x">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.14] text-bone">
              Choose the right way to reach us.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-bone/60">
              Based in Los Angeles, GLOBAL THREAT CYBER SECURITY works with businesses and households
              on security, support, websites and the safe retirement of hardware.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-3">
            {waysToReach.map((way) => (
              <article key={way.title} className="bg-deep p-8 lg:p-10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-bone/55">{way.label}</p>
                <h3 className="mt-5 font-display text-[1.4rem] font-light leading-snug text-bone">
                  {way.title}
                </h3>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-bone/55">{way.body}</p>
                <div className="mt-6">
                  <ArrowLink to={way.action.to} href={way.action.href}>
                    {way.action.label}
                  </ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Intelligence & Defense"
        title="A clearer defense starts with a conversation."
        actions={<BookingButton />}
      />
    </>
  );
}
