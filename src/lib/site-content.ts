export type Language = "en" | "np";
export const contactEmail = "codifytech.np@gmail.com";
// Demo destinations: replace with the agency's profile URLs when supplied.
export const socialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/" },
  { name: "Instagram", url: "https://www.instagram.com/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/" },
  { name: "TikTok", url: "https://www.tiktok.com/" },
];
export const projects = [
  {
    slug: "himalayan-commerce",
    name: "Himalayan Commerce",
    category: "E-commerce · Web development",
    npCategory: "ई-कमर्स · वेब विकास",
    kind: "commerce",
    description: "A considered shopping experience for a Nepal-based lifestyle brand.",
    npDescription: "नेपाली लाइफस्टाइल ब्रान्डका लागि सहज अनलाइन किनमेल अनुभव।",
    url: "",
  },
  {
    slug: "finflow",
    name: "Finflow",
    category: "Fintech · Product design",
    npCategory: "फिनटेक · प्रोडक्ट डिजाइन",
    kind: "finance",
    description: "A clear, connected workspace for everyday business finances.",
    npDescription: "दैनिक व्यावसायिक वित्त व्यवस्थापनका लागि सरल डिजिटल कार्यस्थल।",
    url: "",
  },
  {
    slug: "learnloop",
    name: "Learnloop",
    category: "EdTech · Learning platform",
    npCategory: "एडटेक · सिकाइ प्लेटफर्म",
    kind: "learning",
    description: "A practical learning platform connecting ambition with new skills.",
    npDescription: "नयाँ सीप र अवसरलाई जोड्ने व्यावहारिक सिकाइ प्लेटफर्म।",
    url: "",
  },
];
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
export function createBriefMailto(form: {
  name: string;
  email: string;
  service: string;
  message: string;
}) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(`${form.service} — ${form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`)}`;
}
