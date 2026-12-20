import {
  siC,
  siCplusplus,
  siDocker,
  siFastapi,
  siFlask,
  siGit,
  siGooglecloud,
  siJavascript,
  siJenkins,
  siK6,
  siMongodb,
  siMysql,
  siNumpy,
  siOpenjdk,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siSpringboot,
  siTypescript,
  siVitest,
} from "simple-icons";

/** `icon` is an SVG path on a 24 by 24 grid. Leave it out when no mark exists. */
export type Skill = { name: string; icon?: string };
export type SkillGroup = { name: string; skills: Skill[]; evidence: string };

export const skillGroups: SkillGroup[] = [
  {
    name: "Backend",
    skills: [
      { name: "Java", icon: siOpenjdk.path },
      { name: "Spring Boot", icon: siSpringboot.path },
      { name: "FastAPI", icon: siFastapi.path },
      { name: "Flask", icon: siFlask.path },
    ],
    evidence: "Row locking and role-based access in ResQNet, two JWT services in TabMates",
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: siReact.path },
      { name: "TypeScript", icon: siTypescript.path },
      { name: "JavaScript", icon: siJavascript.path },
    ],
    evidence: "Offline queue and live updates in ResQNet, an installable app in TabMates",
  },
  {
    name: "Machine learning",
    skills: [
      { name: "Python", icon: siPython.path },
      { name: "PyTorch", icon: siPytorch.path },
      { name: "scikit-learn", icon: siScikitlearn.path },
      { name: "NumPy", icon: siNumpy.path },
    ],
    evidence: "Transfer learning for facial paralysis, text classification in ResQNet",
  },
  {
    name: "Data",
    skills: [
      { name: "MySQL", icon: siMysql.path },
      { name: "PostgreSQL", icon: siPostgresql.path },
      { name: "MongoDB", icon: siMongodb.path },
    ],
    evidence: "A 40-table PostGIS schema in ResQNet, an integer ledger in TabMates",
  },
  {
    name: "Testing",
    skills: [
      { name: "Playwright" },
      { name: "JUnit" },
      { name: "Vitest", icon: siVitest.path },
      { name: "k6", icon: siK6.path },
    ],
    evidence: "60 tests in ResQNet, nine end-to-end tests in TabMates",
  },
  {
    name: "Delivery",
    skills: [
      { name: "Docker", icon: siDocker.path },
      { name: "Jenkins", icon: siJenkins.path },
      { name: "Git", icon: siGit.path },
      { name: "Google Cloud", icon: siGooglecloud.path },
    ],
    evidence: "Six-service Compose stack in ResQNet, Associate Cloud Engineer certificate",
  },
  {
    name: "Also studied",
    skills: [
      { name: "C", icon: siC.path },
      { name: "C++", icon: siCplusplus.path },
    ],
    evidence: "Data structures and algorithms, operating systems, database systems",
  },
];
