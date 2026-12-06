// Service content shared by the services index, the individual service pages
// and the SEO metadata. `id` doubles as the URL slug.
export const services = [
  {
    id: "penetration-testing",
    number: "01",
    label: "Offensive security",
    title: "Penetration testing",
    cta: "Discuss penetration testing",
    lede:
      "Authorized, attacker-perspective testing of the routes into a network: VPN, wireless and wide-area links across Windows, Unix and Linux.",
    body: [
      "Testing has been part of this practice since 2005, when it ran on BackTrack and Kali over wireless and wide-area links. The method has not changed: agree the scope in writing, test the paths an intruder would actually take, and stay well short of anything that puts production at risk.",
      "Engagements run inside a defined testing window against a named scope. Every finding arrives with the evidence behind it, the route that produced it and the change that closes it—so the result is a work order, not a score.",
    ],
    covered: [
      "Scope, rules of engagement and written authorization",
      "External footprint and internet-facing service review",
      "VPN and remote-access testing, including credential paths",
      "Wireless intrusion attempts: rogue access points, weak encryption, guest-network separation",
      "Active Directory, group and policy review for privilege paths",
      "Controlled exploitation, privilege escalation and lateral-movement checks",
      "Web application and exposed-service probing",
      "Evidence capture, safe proof-of-concept limits and cleanup",
    ],
    deliverables: [
      "Prioritized findings with severity and reproduction notes",
      "Remediation guidance written for the team who will apply it",
      "Debrief session to walk through what was found and why it matters",
      "Retest of the agreed fixes once they are in place",
    ],
    note:
      "Testing is only performed on systems you own or are authorized to test, and never against third-party infrastructure without written permission.",
    image: "/images/analyst.jpg",
    imageAlt: "Security engineer reviewing penetration test results",
    bestFor:
      "Businesses that need evidence of exposure for a client, insurer, auditor or acquisition—and want the fixes explained in plain language.",
    seo: {
      title: "Penetration Testing in Los Angeles | Global Threat",
      description:
        "Authorized penetration testing for Los Angeles businesses and households: VPN, wireless, Active Directory and web exposure, with prioritized fixes and a retest.",
    },
  },
  {
    id: "managed-it-support",
    number: "02",
    label: "Ongoing administration",
    title: "Managed IT support services",
    cta: "Discuss managed IT support",
    lede:
      "Continuing management of the systems a small business runs on: workstations, servers, accounts, patching, backups and the vendors around them.",
    body: [
      "Most small networks do not fail because nobody cares. They fail because patching, backups and account changes are everyone's side job. Managed support puts those tasks on a schedule with a named person accountable for them.",
      "The service is built around the environment you already have. Where something is unsupported or fragile, it is documented and scheduled for replacement rather than quietly left in place.",
    ],
    covered: [
      "Workstation and server administration across Windows, macOS and Linux",
      "Patch and update cadence for operating systems and line-of-business software",
      "Backup configuration, verification and periodic restore testing",
      "Active Directory, Group Policy and account lifecycle management",
      "Endpoint protection, disk encryption and device baseline checks",
      "Asset, license and warranty tracking",
      "Vendor and ISP coordination on your behalf",
      "Documented environment, changes and known issues",
    ],
    deliverables: [
      "A written environment summary and current risk list",
      "Scheduled maintenance with a record of what changed",
      "Monthly or quarterly review of priorities and upcoming work",
      "A clear escalation path when something breaks",
    ],
    note:
      "Support is scoped to an agreed device and user count so response expectations stay realistic.",
    image: "/images/office.jpg",
    imageAlt: "Office workstations and network equipment under management",
    bestFor:
      "Workplaces of roughly 5–75 people with no dedicated IT staff, or with one person who should not be the only line of defense.",
    seo: {
      title: "Managed IT Support in Los Angeles | Global Threat",
      description:
        "Ongoing IT support for small Los Angeles businesses: patching, backups, accounts, endpoint protection and vendor coordination, with a named person accountable.",
    },
  },
  {
    id: "on-call-support",
    number: "03",
    label: "Urgent response",
    title: "On-call technical support",
    cta: "Discuss on-call support",
    lede:
      "After-hours and escalation support for the moments when a system is down, data is unreachable or activity on the network does not look right.",
    body: [
      "An outage at 9pm on a Sunday is a different problem from a help-desk ticket. On-call support defines who answers, how quickly, and what happens in the first hour—before decisions get made under pressure.",
      "When the cause is security-related, containment comes first: stop the spread, preserve the evidence, then work toward recovery. The same call covers both the technical recovery and the sequence of steps that follows it.",
    ],
    covered: [
      "Agreed response windows for business hours, evenings and weekends",
      "Triage to separate an outage from a security incident",
      "Remote diagnosis and remediation, with on-site attendance when required",
      "Server, network, VPN and remote-access recovery",
      "First-response containment for suspected compromise",
      "Coordination with ISPs, software vendors and hardware suppliers",
      "Post-incident summary with the cause and the changes that follow",
    ],
    deliverables: [
      "A written escalation plan with names and numbers",
      "Response-time expectations agreed in advance",
      "Incident notes covering what happened and what was changed",
      "Recommendations to prevent a repeat",
    ],
    note:
      "On-call coverage is a retainer, not a per-call rate, so there is no hesitation about making the first call.",
    image: "/images/incident.jpg",
    imageAlt: "Analyst responding to an urgent network incident",
    bestFor:
      "Businesses whose revenue, scheduling or safety depends on systems staying reachable outside office hours.",
    seo: {
      title: "On-Call & After-Hours IT Support | Global Threat",
      description:
        "After-hours escalation and incident response for Los Angeles businesses: agreed response windows, containment, recovery and a written post-incident summary.",
    },
  },
  {
    id: "help-desk",
    number: "04",
    label: "Day-to-day support",
    title: "Help desk",
    cta: "Discuss help desk",
    lede:
      "A single place for staff to report a problem, with a ticket trail that shows what was fixed and what keeps recurring.",
    body: [
      "Help desk work is mostly small things: a locked account, a printer that disappeared, a laptop that will not join the wireless, a phone that stopped receiving mail. Handled one at a time by whoever is nearby, they quietly consume a working week.",
      "Tickets are logged, prioritized and closed with a note. Patterns are reviewed monthly, because the same request three times is usually a configuration problem rather than three unlucky users.",
    ],
    covered: [
      "Ticket intake by email and phone with a tracked reference",
      "Account, password and multi-factor authentication support",
      "Device setup, replacement and reimaging",
      "Email, calendar, printing and file-share problems",
      "Remote sessions for diagnosis and repair",
      "New-starter setup and leaver offboarding, including access removal",
      "A short knowledge base for repeat questions",
      "Monthly summary of volume, themes and unresolved items",
    ],
    deliverables: [
      "Agreed response and resolution targets by priority",
      "Ticket history you can search",
      "Onboarding and offboarding checklists",
      "Recurring-issue review with recommended fixes",
    ],
    note:
      "Offboarding is treated as a security task: access removal is recorded, not assumed.",
    image: "/images/team.jpg",
    imageAlt: "Support team working with business users",
    bestFor:
      "Teams that lose hours a week to individual technical problems and want a predictable way to get them resolved.",
    seo: {
      title: "Help Desk Support for Small Teams | Global Threat",
      description:
        "A tracked help desk for staff issues—accounts, devices, email and printing—with onboarding, offboarding and a monthly review of recurring problems.",
    },
  },
  {
    id: "seo-website-services",
    number: "05",
    label: "Web presence",
    title: "SEO & website services",
    cta: "Discuss SEO & website services",
    lede:
      "Websites that load quickly, describe themselves correctly to search engines, and stay maintained and secure after launch.",
    body: [
      "Twenty-two years of building for the web sits behind this work, from hand-written HTML and PHP to modern JavaScript front ends. That history is useful in two directions: sites that are fast and crawlable, and sites that are not an easy target.",
      "Search work starts with the technical foundation—speed, structure, metadata, sitemaps, redirects—then moves to the words on the page and the local signals that decide whether a nearby customer finds you.",
    ],
    covered: [
      "Technical SEO review: crawlability, speed, metadata, headings, structured data",
      "Per-page titles, descriptions and social sharing tags",
      "XML sitemaps, robots directives and canonical URLs",
      "Local SEO: service-area pages, consistent name, address and phone details",
      "Content structure and copy for the pages that bring enquiries",
      "Analytics and conversion tracking set up correctly",
      "Secure hosting, TLS, hardening and dependency updates",
      "Backups, monitoring and ongoing site maintenance",
    ],
    deliverables: [
      "A prioritized list of technical fixes with expected impact",
      "Implemented metadata, sitemap and indexing setup",
      "A measurement plan so progress is visible",
      "A maintenance schedule for updates and backups",
    ],
    note:
      "No ranking is promised. What is promised is that the site is technically sound and measured honestly.",
    image: "/images/cables.jpg",
    imageAlt: "Network and web infrastructure supporting a business site",
    bestFor:
      "Businesses with a site that looks fine but is slow, invisible in search, or has not been updated since launch.",
    seo: {
      title: "SEO & Website Services in Los Angeles | Global Threat",
      description:
        "Technical SEO, per-page metadata, sitemaps, local search and secure, maintained websites for Los Angeles businesses. Measured honestly, with no ranking promises.",
    },
  },
  {
    id: "secure-data-destruction",
    number: "06",
    label: "End of life",
    title: "Secure data destruction",
    cta: "Discuss secure data destruction",
    lede:
      "Retiring drives and devices so the data on them cannot come back—with a record you can hand to a client, auditor or insurer.",
    body: [
      "Old laptops, failed drives and decommissioned servers are the most common place business data quietly survives. Deleting files and reinstalling an operating system leaves recoverable remnants; the drive has to be sanitized or physically destroyed.",
      "Devices are inventoried before anything is touched, sanitized or destroyed according to the media type, and documented as they go. Where a drive has failed and cannot be wiped, physical destruction is the only defensible option.",
    ],
    covered: [
      "Inventory and chain-of-custody record for every device",
      "Sanitization of hard drives, SSDs, NVMe and USB media",
      "Cryptographic erase where the device supports it",
      "Physical destruction—shredding or drilling—for failed or untrusted drives",
      "Retirement of laptops, desktops, servers, phones and tablets",
      "Verification and photographic evidence of destruction",
      "Certificates of destruction listing serial numbers and method",
      "Guidance on what to keep for retention requirements",
    ],
    deliverables: [
      "A signed certificate of destruction per batch",
      "Serial-number inventory matched to the devices collected",
      "Method recorded per device, including failed-media handling",
      "A short retention note for your records",
    ],
    note:
      "Devices are handled on your premises or collected under a documented chain of custody; nothing leaves without a record.",
    image: "/images/install.jpg",
    imageAlt: "Technician preparing equipment for secure retirement",
    bestFor:
      "Offices retiring hardware, practices handling client records, and households disposing of phones and computers that held accounts and documents.",
    seo: {
      title: "Secure Data Destruction in Los Angeles | Global Threat",
      description:
        "Drive and device destruction with a serial-number inventory, documented chain of custody and signed certificates, for Los Angeles businesses and households.",
    },
  },
];

export const serviceBySlug = (slug) => services.find((service) => service.id === slug);

export const servicePath = (service) => `/services/${service.id}`;
