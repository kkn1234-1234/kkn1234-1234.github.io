/** Identity, contact details and page copy. Edit this file first. */

/** Set by the GitHub Pages build when the site lives under /repository. Empty everywhere else. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Marla Karthikeyan",
  role: "Full-Stack Software Developer",
  /** Canonical address. Set NEXT_PUBLIC_SITE_URL if the site moves. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kkn1234-1234.github.io",
  title: "Marla Karthikeyan | Full-Stack Software Developer",
  description:
    "Full-stack developer working in Java, Spring Boot and React. See ResQNet, a disaster response simulator that prevents double bookings, and TabMates, an expense app that splits bills exactly.",

  email: "2300031642cseird@gmail.com",
  linkedin: "https://www.linkedin.com/in/-marla-karthikeyan/",
  github: "https://github.com/kkn1234-1234",
  resume: `${basePath}/resume/Marla-Karthikeyan-Resume.pdf`,
  logos: `${basePath}/logos`,
  tabmatesVideo: `${basePath}/video/tabmates-walkthrough.mp4`,
} as const;

/** Served from public/. Pages with their own Open Graph data replace the inherited image, so they pass it again. */
export const socialImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Marla Karthikeyan, Full-Stack Software Developer, beside the ResQNet dispatch panel: one request is assigned, the other reads team unavailable.",
};

export const hero = {
  stack: "Java · Spring Boot · React",
  statement:
    "I build web applications end to end, from secure APIs and databases to the screens people use. I test what I build, and I’m certified by Google Cloud, Microsoft and GitHub.",
  availability: "Available for full-time software roles from 2027",
} as const;

export const about = {
  paragraphs: [
    "I’m a final-year Computer Science and Engineering student at KL University in Andhra Pradesh. I expect to graduate with my B.Tech in 2027.",
    "I like software that has to behave correctly when a connection drops, when two people act at once, or when amounts must add up exactly. ResQNet and TabMates each started from one of those problems.",
    "I’m looking for a full-time role on a team that builds and maintains a real product, across the backend and the interface.",
  ],
} as const;

export const contact = {
  heading: "Contact",
  body: "I welcome enquiries about full-time software development roles. To discuss a position or arrange an interview, please contact me by email or on LinkedIn.",
  /** The icons are chosen in src/components/sections/contact.tsx. */
  facts: [
    { icon: "role", label: "Preferred role", value: "Full-stack or backend developer" },
    { icon: "start", label: "Available from", value: "2027, after graduation" },
    { icon: "location", label: "Location", value: "Andhra Pradesh, India" },
    { icon: "arrangement", label: "Open to", value: "Relocation and remote work" },
  ],
} as const;

export const navigation = [
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;
