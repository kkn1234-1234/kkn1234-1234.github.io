import * as icons from "simple-icons";

/** `icon` comes from simple-icons. Leave it out when no mark exists. */
export type Skill = { name: string; icon?: icons.SimpleIcon };
export type SkillGroup = { name: string; skills: Skill[]; note?: string };

const languages: Skill[] = [
  { name: "Java", icon: icons.siOpenjdk },
  { name: "Python", icon: icons.siPython },
  { name: "JavaScript", icon: icons.siJavascript },
  { name: "TypeScript", icon: icons.siTypescript },
  { name: "SQL" },
  { name: "C", icon: icons.siC },
  { name: "C++", icon: icons.siCplusplus },
  { name: "Kotlin", icon: icons.siKotlin },
];

const technical: SkillGroup[] = [
  {
    name: "Backend",
    skills: [
      { name: "Spring Boot", icon: icons.siSpringboot },
      { name: "Spring Security", icon: icons.siSpringsecurity },
      { name: "Spring Data JPA" },
      { name: "REST APIs" },
      { name: "JWT", icon: icons.siJsonwebtokens },
      { name: "WebSocket" },
      { name: "Microservices" },
      { name: "FastAPI", icon: icons.siFastapi },
      { name: "Flask", icon: icons.siFlask },
    ],
    note: "ResQNet locks rows so two approvals can’t book one team. TabMates runs login and the ledger as separate services.",
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: icons.siReact },
      { name: "Next.js", icon: icons.siNextdotjs },
      { name: "HTML", icon: icons.siHtml5 },
      { name: "CSS", icon: icons.siCss },
      { name: "Tailwind CSS", icon: icons.siTailwindcss },
      { name: "Vite", icon: icons.siVite },
      { name: "Responsive design" },
    ],
    note: "ResQNet keeps reports while offline. TabMates installs on a phone. This site is built with Next.js.",
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL", icon: icons.siPostgresql },
      { name: "MySQL", icon: icons.siMysql },
      { name: "MongoDB", icon: icons.siMongodb },
      { name: "PostGIS" },
      { name: "Flyway", icon: icons.siFlyway },
    ],
    note: "ResQNet has a 40-table PostGIS schema with migrations.",
  },
  {
    name: "Cloud and DevOps",
    skills: [
      { name: "Docker", icon: icons.siDocker },
      { name: "GitHub Actions", icon: icons.siGithubactions },
      { name: "Jenkins", icon: icons.siJenkins },
      { name: "CI/CD" },
      { name: "Google Cloud", icon: icons.siGooglecloud },
      { name: "Microsoft Azure" },
      { name: "Oracle Cloud" },
    ],
    note: "ResQNet runs six services in one Docker Compose stack. GitHub Actions deploys this site.",
  },
  {
    name: "Testing",
    skills: [
      { name: "JUnit" },
      { name: "Playwright" },
      { name: "Vitest", icon: icons.siVitest },
      { name: "k6", icon: icons.siK6 },
    ],
    note: "60 automated tests in ResQNet and nine end-to-end tests in TabMates.",
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: icons.siGit },
      { name: "GitHub", icon: icons.siGithub },
      { name: "Maven", icon: icons.siApachemaven },
      { name: "VS Code" },
      { name: "Firebase", icon: icons.siFirebase },
      { name: "Android Studio", icon: icons.siAndroidstudio },
    ],
  },
  {
    name: "AI services",
    skills: [
      { name: "Generative AI" },
      { name: "Prompt design" },
      { name: "Azure AI" },
      { name: "Vertex AI" },
      { name: "Machine learning basics" },
    ],
  },
  {
    name: "Computer science",
    skills: [
      { name: "Data structures and algorithms" },
      { name: "Object-oriented programming" },
      { name: "Database design" },
      { name: "Operating systems" },
      { name: "Computer networks" },
      { name: "System design basics" },
    ],
  },
  {
    name: "Ways of working",
    skills: [{ name: "Agile" }, { name: "Scrum" }, { name: "Software development life cycle" }, { name: "Debugging" }],
  },
  {
    name: "Personal skills",
    skills: [
      { name: "Problem solving" },
      { name: "Communication" },
      { name: "Team collaboration" },
      { name: "Adaptability" },
    ],
  },
];

export const skills = { languages, technical };
