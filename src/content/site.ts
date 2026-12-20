/** Identity, contact details and page copy. Edit this file first. */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Set by the GitHub Pages build when the site lives under /repository. Empty everywhere else. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Marla Karthikeyan",
  role: "Software engineer, applied AI",
  /** Set NEXT_PUBLIC_SITE_URL once you have a final domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  title: "Marla Karthikeyan, software engineer working in applied AI",
  description:
    "Full-stack and applied AI engineer in India. Case studies in Java, Spring Boot, React and Python, plus research on how medical image models are evaluated. Open to roles from 2027.",

  email: "2300031642cseird@gmail.com",
  linkedin: "https://www.linkedin.com/in/-marla-karthikeyan/",
  github: "https://github.com/kkn1234-1234",
  resume: `${basePath}/resume/Marla-Karthikeyan-Resume.pdf`,
  location: "Andhra Pradesh, India",
} as const;

/** Served from public/. Pages with their own Open Graph data replace the inherited image, so they pass it again. */
export const socialImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Marla Karthikeyan, software engineer in applied AI. I build systems, then test whether the results hold up.",
};

export const hero = {
  statement: "I build full-stack and AI systems, then test whether their results hold up.",
  intro:
    "Final-year computer science student at KL University. Recent work: a disaster response simulator, a shared-expense ledger, and a study of why a perfect model score deserves suspicion.",
  availability:
    "Open to full-time roles from 2027 and to research positions. Happy to relocate or work remotely.",
} as const;

export const about = {
  paragraphs: [
    "I’m a final-year computer science student at KL University in Andhra Pradesh. Most of what I build runs on Java, Spring Boot and React. For machine learning and research I work in Python.",
    "I’m drawn to problems where a small error matters: two coordinators sending the same rescue team, a bill split that loses a rupee, a model that scores well because it has already seen the patient. I look for the way it could fail, then design around that.",
    "I’m looking for a team that ships software people depend on, or a lab that cares how models are evaluated. In the long run I want to build AI systems whose results can be checked by the people who rely on them.",
  ],
} as const;

export const contact = {
  heading: "Building something that has to be right? I’d like to help.",
  body: "Email is the quickest way to reach me. I’m based in Andhra Pradesh, India (UTC+5:30).",
} as const;

export const navigation = [
  { label: "Work", id: "work" },
  { label: "Research", id: "research" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;
