import { Link } from "react-router-dom";
import { ArrowLink, Button } from "../components/ui.jsx";

const sections = [
  {
    title: "What the enquiry form collects",
    body: [
      "When you send the enquiry form we collect the name you enter, your email address, the business or household you name (which is optional), the topic you choose from the list, and the message you write.",
      "Nothing else is collected by the form. There are no hidden fields beyond the topic you select, and the form does not ask for passwords, payment details or identity documents.",
    ],
  },
  {
    title: "Why it is used",
    body: [
      "The details are used to read your enquiry and reply to it, and to arrange any work that follows. If you ask about a service, that topic is used to route the enquiry to the right place.",
      "Your details are not added to a mailing list, and they are not sold or shared for marketing.",
    ],
  },
  {
    title: "Who processes it",
    body: [
      "The form is delivered by FormSubmit, a form-to-email service. FormSubmit receives the values you submit and forwards them to our inbox as an email, so it acts as a processor for this data rather than a recipient of its own.",
      "Consultations can also be booked directly through Cal.com. When you book that way, the details you enter are handled by Cal.com under its own privacy policy.",
      "The site is hosted on Cloudflare, which keeps standard request logs such as IP addresses and timestamps as part of serving any website. Page fonts are loaded from Google Fonts, which receives the visitor's IP address when the font files are requested.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: [
      "This site does not set cookies, and it does not run analytics, advertising or session-replay trackers.",
      "FormSubmit and Google Fonts may set their own cookies or process requests under their own policies when their services are used.",
    ],
  },
  {
    title: "How long it is kept",
    body: [
      "Enquiries are kept while the conversation or the work they relate to is active, and for a reasonable period afterwards so that past work can be referenced. If you would like an enquiry deleted, ask and it will be removed unless there is a legal reason to keep it.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask what has been recorded about you, ask for it to be corrected, or ask for it to be deleted. Use the contact page or call the number below, and say which enquiry you are asking about.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <section className="bg-ink pb-16 pt-20 lg:pb-20 lg:pt-28">
        <div className="container-x">
          <p className="eyebrow">Legal / Privacy</p>
          <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-light leading-[1.07] tracking-[-0.01em] text-bone">
            Privacy policy
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-[1.85] text-bone/60">
            What the enquiry form collects, why it is kept, and who handles it on the way to our
            inbox. Last updated 6 December 2026.
          </p>
        </div>
      </section>

      <section className="border-t border-bone/10 bg-ink pb-24 lg:pb-28">
        <div className="container-x">
          <div className="max-w-3xl">
            {sections.map((section) => (
              <div key={section.title} className="border-b border-bone/10 py-10 first:pt-0">
                <h2 className="font-display text-[1.5rem] font-light leading-snug text-bone">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[14px] leading-[1.85] text-bone/55">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div className="py-10">
              <h2 className="font-display text-[1.5rem] font-light leading-snug text-bone">
                Contact about privacy
              </h2>
              <p className="mt-4 text-[14px] leading-[1.85] text-bone/55">
                Questions about this policy, or about the details you have sent, can go through the{" "}
                <Link
                  to="/contact"
                  className="text-bone/75 underline decoration-bone/25 underline-offset-4 transition hover:text-bone"
                >
                  contact form
                </Link>{" "}
                or by phone on{" "}
                <a
                  href="tel:+16266406411"
                  className="text-bone/75 underline decoration-bone/25 underline-offset-4 transition hover:text-bone"
                >
                  +1 (626) 640-6411
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-bone/10 pt-10">
              <Button to="/contact">Send an enquiry</Button>
              <ArrowLink to="/services">See the services</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
