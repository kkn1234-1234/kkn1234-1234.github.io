/** Education, training and credentials, checked against the certificates. */

import * as icons from "simple-icons";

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

export type Partner = { name: string; logo?: Pick<icons.SimpleIcon, "slug" | "path"> };

/** Logos come from simple-icons, except Microsoft's four squares. Leave the logo out to show the first letter. */
const partners = {
  anaconda: { name: "Anaconda", logo: icons.siAnaconda },
  atlassian: { name: "Atlassian", logo: icons.siAtlassian },
  canonical: { name: "Canonical", logo: icons.siCanonical },
  cppInstitute: { name: "C++ Institute", logo: icons.siCplusplus },
  docker: { name: "Docker", logo: icons.siDocker },
  github: { name: "GitHub", logo: icons.siGithub },
  jetbrains: { name: "JetBrains", logo: icons.siJetbrains },
  kong: { name: "Kong", logo: icons.siKong },
  microsoft: {
    name: "Microsoft",
    logo: { slug: "microsoft", path: "M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z" },
  },
  mozilla: { name: "Mozilla", logo: icons.siMozilla },
  pagerduty: { name: "PagerDuty", logo: icons.siPagerduty },
  testmu: { name: "TestMu AI" },
} satisfies Record<string, Partner>;

export const partnerLogos = Object.values<Partner>(partners).flatMap(({ logo }) => logo ?? []);

const onLinkedIn = (id: string) => `https://www.linkedin.com/learning/certificates/${id}/`;

export type Certificate = { name: string; partner: Partner; url: string };

/** LinkedIn Learning paths titled "Professional Certificate", newest first in each area. Every link is public. */
export const certificates: { area: string; items: Certificate[] }[] = [
  {
    area: "Programming",
    items: [
      {
        name: "Career Essentials in Software Development",
        partner: partners.microsoft,
        url: onLinkedIn("8d3ca05c57056bd15a8954feab7ec1d13fb411dfb0e06dbac8a0bb6f76cffac7"),
      },
      {
        name: "Java Foundations",
        partner: partners.jetbrains,
        url: onLinkedIn("f731265e34f4b6b4c52285ecefa782aa4d24771a7c9912a76e3f920094960af6"),
      },
      {
        name: "JavaScript Foundations",
        partner: partners.mozilla,
        url: onLinkedIn("b64d75f472ea2f00edb20707b8e31a1c2d83bd6acd828ff092d7041b8d9bb7e2"),
      },
      {
        name: "Kotlin",
        partner: partners.jetbrains,
        url: onLinkedIn("76b5889a338fba494414ecddf33015b4ef5f0927414af8d72b6388b39959a6b4"),
      },
      {
        name: "C++ Programming",
        partner: partners.cppInstitute,
        url: onLinkedIn("e4092c0776e599febdd0cd7c72d86dbb78fc971ce5bb27893faca982f7d58eea"),
      },
    ],
  },
  {
    area: "Cloud and DevOps",
    items: [
      {
        name: "Ubuntu Linux",
        partner: partners.canonical,
        url: onLinkedIn("60cb5e0a1bd097334a474c2a79e012eb2cf0483a9acf96786f63ddca36c6c968"),
      },
      {
        name: "DevOps",
        partner: partners.pagerduty,
        url: onLinkedIn("9995f5d8b48e235a7c2305d7ac09a23ee17d3920a2a31ce183c39e7c590008ba"),
      },
      {
        name: "Microservices Foundations",
        partner: partners.kong,
        url: onLinkedIn("4f71a0ca867bc5aef8c6295c4788713547ecbe7df45bb5425d1d20878c9cc247"),
      },
      {
        name: "Docker Foundations",
        partner: partners.docker,
        url: onLinkedIn("6e1e2f1cb28d232682fc2c3da8e9015e8f7c7667078a6185d033d249810a5fe8"),
      },
      {
        name: "Azure Essentials",
        partner: partners.microsoft,
        url: onLinkedIn("28966927403854e9c400fcad568c88534ff5c4c33f9bc561ebc855944278d1b9"),
      },
    ],
  },
  {
    area: "AI and data",
    items: [
      {
        name: "Machine Learning with Python",
        partner: partners.anaconda,
        url: onLinkedIn("28d93601f1da12d20f3fd3fac389800653c1019bd4f1a318efcb9735699a40d9"),
      },
      {
        name: "Python for Data Science",
        partner: partners.anaconda,
        url: onLinkedIn("a9288e3615ce5b5f37ebb6d4b28f1cd37545b23be8856b1eaa31d753747bc3fd"),
      },
      {
        name: "Azure AI Essentials",
        partner: partners.microsoft,
        url: onLinkedIn("5ce991fda635059b3c47d153b9170a40a738d916f855762c8a663b751c012568"),
      },
      {
        name: "Microsoft 365 Copilot Essentials",
        partner: partners.microsoft,
        url: onLinkedIn("087262461937722720e41574027e913271909a2a749b022e82470f5d1f8cf507"),
      },
      {
        name: "Career Essentials in GitHub Copilot",
        partner: partners.github,
        url: onLinkedIn("92a88fdb93d4086099910048aa6295e049cee8b506dca1456f1670b51052b34b"),
      },
    ],
  },
  {
    area: "Engineering practice",
    items: [
      {
        name: "Agile Project Management",
        partner: partners.atlassian,
        url: onLinkedIn("1dfee5f039756136a03723b075d2e71d671dcda438f5492b5d36f6ef88ee466b"),
      },
      {
        name: "Software Testing",
        partner: partners.testmu,
        url: onLinkedIn("2f5a33e0dc9bab346cab6b9bf0a1a352a095a02dc17ddf7d7408a8cde87f9460"),
      },
      {
        name: "Security Essentials",
        partner: partners.microsoft,
        url: onLinkedIn("fd641b7ca19093da39b43b76d8ab647c882c261671054dfc2dd4d230502dceaa"),
      },
      {
        name: "Career Essentials in GitHub",
        partner: partners.github,
        url: onLinkedIn("98a86390252d09efa4c32b010459077677ad452aab3782cb1ba89dd64aee020b"),
      },
    ],
  },
];
