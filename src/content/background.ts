/** Education, training and credentials, checked against the certificates. */

export const education = [
  {
    place: "KL University (Koneru Lakshmaiah Education Foundation)",
    award: "B.Tech, Computer Science and Engineering",
    period: "2023 to 2027",
    result: "CGPA 9.63",
  },
  {
    place: "Narayana Junior College, Vijayawada",
    award: "Intermediate (Class 12)",
    period: "2021 to 2023",
    result: "CGPA 9.6",
  },
  {
    place: "PVKR M K School, Nuzvid",
    award: "Secondary school (Class 10)",
    period: "2020 to 2021",
    result: "CGPA 9.6",
  },
];

export const training = [
  {
    period: "Jul to Oct 2026",
    title: "Java full-stack course",
    org: "Wipro TalentNext",
    detail: "Completed the TalentNext Java Full Stack programme.",
  },
  {
    period: "Jul to Sep 2025",
    title: "Android developer virtual internship",
    org: "AICTE and EduSkills, supported by Google for Developers",
    detail:
      "Built Android screens in Kotlin to Material Design guidelines, with Firebase sign-in and a real-time database.",
  },
  {
    period: "Apr to Jun 2025",
    title: "Generative AI virtual internship",
    org: "AICTE and EduSkills, curriculum by Google Cloud",
    detail: "Worked through prompt design and generative models on Vertex AI.",
  },
  {
    period: "Jul to Sep 2024",
    title: "AI and machine learning virtual internship",
    org: "AICTE and EduSkills, supported by Google for Developers",
    detail: "A ten-week introduction to applied machine learning.",
  },
  {
    period: "May to Jul 2024",
    title: "Networking virtual internship",
    org: "Cisco Networking Academy and AICTE",
    detail: "Covered IP addressing, routing, switching and troubleshooting, with Packet Tracer labs.",
  },
];

export type Credential = { name: string; issuer: string; date: string; url?: string };

export const credentials: Credential[] = [
  {
    name: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    date: "Jun 2025",
    url: "https://www.credly.com/badges/5991c1ee-dea7-46c6-aba6-be7976751f25/public_url",
  },
  {
    name: "Azure AI Engineer Associate",
    issuer: "Microsoft",
    date: "Jun 2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-in/MarlaKarthikeyan-5842/F34C9BE35660CC4F?sharingId",
  },
  {
    name: "Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=95C59F062190FF130A34092F05492F594F82701CAF41E80D30A7A648D3BDFC4C",
  },
  {
    name: "Data Science Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=65FD64E4423B7D5B2413B05CA044333DD663DFE66EB8A5FEF1D19405FCA26D80",
  },
  {
    name: "AI Vector Search Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=16D51F754ADDDCAAF6661636FB3417A9A3E1EA5F4E33DA94682F4B05CF30F10A",
  },
  {
    name: "GitHub Foundations",
    issuer: "GitHub",
    date: "Sep 2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-in/MarlaKarthikeyan-5842/8EFF5BFE5B8FE7C3?sharingId=1D3722A6BD188134",
  },
];

export const moreCredentials: Credential[] = [
  {
    name: "Implementation Specialist, Data Foundations",
    issuer: "ServiceNow",
    date: "Aug 2026",
    url: "https://www.credly.com/badges/b05fd6db-3034-451b-8b85-3439ea08f255/public_url",
  },
  { name: "Advanced Automation", issuer: "Automation Anywhere", date: "Jun 2026" },
  {
    name: "Essentials Automation",
    issuer: "Automation Anywhere",
    date: "Nov 2025",
    url: "https://certificates.automationanywhere.com/a76526b0-4410-4c31-934f-41471a9e9dd0",
  },
  {
    name: "Multicloud Network Associate",
    issuer: "Aviatrix",
    date: "Sep 2025",
    url: "https://www.credly.com/badges/6db27a17-2e22-4b54-a152-17f5367017f6/public_url",
  },
  {
    name: "Scrum Fundamentals",
    issuer: "SCRUMstudy",
    date: "May 2025",
    url: "https://www.scrumstudy.com/certification/verify?type=SFC&number=1078778",
  },
];
