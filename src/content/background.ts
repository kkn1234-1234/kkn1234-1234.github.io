/** Education, training and credentials, checked against the certificates. */

export const degree = {
  place: "KL University (Koneru Lakshmaiah Education Foundation)",
  award: "B.Tech, Computer Science and Engineering",
  period: "2023 to 2027 (expected)",
  result: "CGPA 9.63",
};

export const earlierEducation = [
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

export type Programme = { period: string; title: string; org: string; detail: string };

/** Training and internships, newest first. */
export const training: Programme[] = [
  {
    period: "Jul to Oct 2026",
    title: "TalentNext Java Full Stack training programme",
    org: "Wipro",
    detail:
      "Completed the programme and earned its certification. It covered core Java, collections, JDBC, SQL, JUnit, Servlets, JSP, HTML, CSS and JavaScript.",
  },
  {
    period: "Feb to Jul 2026",
    title: "PwC Launchpad Program (pre-internship training)",
    org: "PwC Acceleration Center India",
    detail:
      "Completed the Cloud Engineering learning path and cleared all five micro-certification assessments, including prompt engineering and AI agents. Hands-on AWS labs with EC2, S3, VPC, RDS and CloudWatch.",
  },
  {
    period: "May to Jul 2024",
    title: "Networking virtual internship",
    org: "Cisco Networking Academy",
    detail: "Covered IP addressing, routing, switching and troubleshooting, with Packet Tracer labs.",
  },
];

export type Credential = { name: string; issuer: string; date: string; url: string };

/** Associate and professional level exams, newest first. Every one links to the issuer's own record. */
export const credentials: Credential[] = [
  {
    name: "GitHub Foundations",
    issuer: "GitHub",
    date: "Sep 2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-in/MarlaKarthikeyan-5842/8EFF5BFE5B8FE7C3?sharingId=1D3722A6BD188134",
  },
  {
    name: "Azure AI Engineer Associate",
    issuer: "Microsoft",
    date: "Jun 2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-in/MarlaKarthikeyan-5842/F34C9BE35660CC4F?sharingId",
  },
  {
    name: "Data Science Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=65FD64E4423B7D5B2413B05CA044333DD663DFE66EB8A5FEF1D19405FCA26D80",
  },
  {
    name: "Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=95C59F062190FF130A34092F05492F594F82701CAF41E80D30A7A648D3BDFC4C",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    issuer: "Google Cloud",
    date: "Jun 2025",
    url: "https://www.credly.com/badges/5991c1ee-dea7-46c6-aba6-be7976751f25/public_url",
  },
];

/** LinkedIn Learning paths titled "Professional Certificate", all completed in December 2026. */
export const learningPaths: { partner: string; names: string[] }[] = [
  { partner: "GitHub", names: ["Career Essentials in GitHub", "Career Essentials in GitHub Copilot"] },
  {
    partner: "Microsoft",
    names: [
      "Career Essentials in Software Development",
      "Azure Essentials",
      "Azure AI Essentials",
      "Security Essentials",
      "Microsoft 365 Copilot Essentials",
    ],
  },
  { partner: "JetBrains", names: ["Java Foundations", "Kotlin"] },
  { partner: "Mozilla", names: ["JavaScript Foundations"] },
  { partner: "C++ Institute", names: ["C++ Programming"] },
  { partner: "Docker", names: ["Docker Foundations"] },
  { partner: "Kong", names: ["Microservices Foundations"] },
  { partner: "PagerDuty", names: ["DevOps"] },
  { partner: "Canonical", names: ["Ubuntu Linux"] },
  { partner: "Atlassian", names: ["Agile Project Management"] },
  { partner: "TestMu AI", names: ["Software Testing"] },
  { partner: "Anaconda", names: ["Python for Data Science", "Machine Learning with Python"] },
];
