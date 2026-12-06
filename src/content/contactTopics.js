// Topic options for the contact form. The service topics reuse the headings on
// the services page so a "Discuss …" button can preselect the matching option.
export const contactTopics = {
  assessment: "Business network assessment",
  wireless: "Wireless or access security",
  defense: "Ongoing network defense",
  home: "Home network review",
  incident: "Unexpected network activity",
  "penetration-testing": "Penetration testing",
  "managed-it-support": "Managed IT support services",
  "on-call-support": "On-call technical support",
  "help-desk": "Help desk",
  "seo-website-services": "SEO & website services",
  "secure-data-destruction": "Secure data destruction",
};

export const topics = Object.values(contactTopics);

export function topicForService(serviceId) {
  return contactTopics[serviceId] ?? "";
}
