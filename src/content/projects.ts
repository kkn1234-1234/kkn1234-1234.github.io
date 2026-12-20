import type { StaticImageData } from "next/image";
import resqnetDashboard from "@/assets/resqnet-dashboard.png";
import resqnetIncident from "@/assets/resqnet-incident.png";
import resqnetMap from "@/assets/resqnet-map.png";
import tabmatesBalances from "@/assets/tabmates-balances.png";
import tabmatesBudgets from "@/assets/tabmates-budgets.png";
import tabmatesDashboard from "@/assets/tabmates-dashboard.png";
import tabmatesSplit from "@/assets/tabmates-split.png";

export type Shot = { src: StaticImageData; alt: string; caption: string };

/** Case studies are a list of blocks, so a new project needs no new page code. */
export type Block =
  | { type: "text"; heading: string; body: string[] }
  | { type: "decisions"; heading: string; items: { title: string; body: string }[] }
  | { type: "figure"; figure: "resqnet-architecture" | "tabmates-architecture"; caption: string }
  | { type: "split-demo"; heading: string; body: string }
  | { type: "shots"; layout: "wide" | "phones"; shots: Shot[] }
  | {
      type: "table";
      heading: string;
      body: string[];
      columns: string[];
      rows: string[][];
      note: string;
    }
  | { type: "list"; heading: string; items: string[] };

export type CaseStudy = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  status: string;
  facts: { label: string; value: string }[];
  stack: string[];
  repo: string;
  evidence: { value: string; label: string }[];
  cover: Shot;
  blocks: Block[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "resqnet",
    name: "ResQNet",
    headline: "Disaster coordination that never sends one team to two places",
    summary:
      "A full-stack simulator for reporting incidents, assigning teams and tracking supplies during a disaster. Several coordinators can act at once, the network can drop, and the records still agree.",
    status: "Complete academic project. Runs locally with fictional data.",
    facts: [
      { label: "Role", value: "Individual project: design, backend, frontend, AI service, testing" },
      { label: "When", value: "December 2026" },
      { label: "Status", value: "Complete. Local simulation with fictional data" },
    ],
    stack: [
      "Java 21",
      "Spring Boot",
      "React",
      "TypeScript",
      "FastAPI",
      "scikit-learn",
      "PostgreSQL + PostGIS",
      "Docker",
    ],
    repo: "https://github.com/kkn1234-1234/ResQNet",
    evidence: [
      { value: "60", label: "automated tests passing across Java, Python, React and the browser" },
      { value: "16", label: "failures my own audit exposed in 245 API checks, all fixed and retested" },
      { value: "240", label: "role and page combinations swept to confirm who can see what" },
    ],
    cover: {
      src: resqnetDashboard,
      alt: "ResQNet command centre showing 12 active incidents, an incident map and a priority queue",
      caption: "The command centre, with fictional incidents around Vijayawada.",
    },
    blocks: [
      {
        type: "text",
        heading: "The problem",
        body: [
          "In a disaster the same event is reported twice, phones lose signal, and several coordinators make decisions at the same moment. The failure I designed against was the simplest one: two people approve the same rescue team for different incidents, and both screens say it worked.",
          "The goal was a system where a report is never silently lost, a team is never committed twice, and a person always makes the final call.",
        ],
      },
      {
        type: "figure",
        figure: "resqnet-architecture",
        caption:
          "The Spring Boot service owns every decision. The Python service can only give advice, and the browser can only queue new reports while offline.",
      },
      {
        type: "decisions",
        heading: "Decisions that shaped it",
        items: [
          {
            title: "The database decides who wins",
            body: "An approval locks the incident row and then the team row, checks that nobody edited the report in the meantime, and confirms the team is free, qualified and large enough. All of it happens in one transaction. When two approvals compete for one team, exactly one succeeds. That test passes on both H2 and PostgreSQL.",
          },
          {
            title: "The model advises, a person approves",
            body: "A text classifier suggests a category and severity, and flags itself for review when its confidence falls below 0.55. Nothing is assigned without explicit approval. If the AI service goes down, reporting and dispatch keep working.",
          },
          {
            title: "An offline report arrives once",
            body: "New reports wait in the browser until the connection returns. The server recognises a replay, so after reconnecting it holds exactly one matching record. I kept privileged edits out of the queue because approving stale data is worse than waiting.",
          },
        ],
      },
      {
        type: "shots",
        layout: "wide",
        shots: [
          {
            src: resqnetMap,
            alt: "Operations map with incident and shelter markers and a 15 kilometre search radius",
            caption: "The operations map with a 15 km search radius.",
          },
          {
            src: resqnetIncident,
            alt: "Incident detail page with an advisory AI review panel and a possible duplicate report",
            caption: "An incident under review. The classifier’s suggestion needs a person to confirm it.",
          },
        ],
      },
      {
        type: "table",
        heading: "No assignment strategy wins outright",
        body: [
          "I compared five ways of matching six teams to 20 synthetic reports. Choosing the nearest team kept travel lowest. Minimum-cost matching served the most urgent reports but travelled further. That trade-off belongs to a coordinator, which is another reason the system recommends and a person decides.",
        ],
        columns: ["Strategy", "Priority points served", "Total distance"],
        rows: [
          ["List order", "13", "173 km"],
          ["Random", "13", "149 km"],
          ["Nearest team", "13", "124 km"],
          ["Priority weighted", "14", "147 km"],
          ["Minimum cost", "15", "146 km"],
        ],
        note: "One synthetic scenario. More priority points means more urgent reports were served. Every strategy produced zero double assignments.",
      },
      {
        type: "list",
        heading: "How I tested it",
        items: [
          "Sixty distinct automated tests: 27 in Java, 5 for the AI service, 7 for React components, 16 in Chrome and 5 for the original prototype.",
          "A separate API audit that failed 16 of 245 checks at first. After the fixes, all 249 checks passed on an upgraded database and on a clean one.",
          "A load check with four virtual users for 15 seconds on one workstation: 11 ms median response, 24 ms at the 95th percentile.",
          "A backup restored to an empty database, with row counts matching across all 40 tables.",
        ],
      },
      {
        type: "list",
        heading: "What it can’t claim",
        items: [
          "The classifier scored a macro F1 of 1.000 for category and 0.991 for severity on 108 held-out reports. Those reports come from the same synthetic templates as the training data, so the score says nothing about real emergencies.",
          "It has never been connected to emergency services, live feeds or real personal data.",
          "It has had no independent security review, no accessibility review with real users and no cloud deployment.",
        ],
      },
    ],
  },
  {
    slug: "tabmates",
    name: "TabMates",
    headline: "Shared bills that add up to the last coin",
    summary:
      "An expense app for groups and individuals. Each bill has its own payer and its own participants, repayments need both sides to agree, and personal spending stays private.",
    status: "Working application with a recorded demo. Runs locally.",
    facts: [
      { label: "Role", value: "Individual project: design, backend, frontend, testing" },
      { label: "When", value: "December 2026" },
      { label: "Status", value: "Working locally, with a recorded demo in the repository" },
    ],
    stack: ["Java 21", "Spring Boot", "React", "MySQL", "JWT", "Playwright", "Docker"],
    repo: "https://github.com/kkn1234-1234/Expense_Sharing_App",
    evidence: [],
    cover: {
      src: tabmatesDashboard,
      alt: "TabMates dashboard with balance, income, expenses, a spending chart and monthly budgets",
      caption: "The personal dashboard, with fictional data.",
    },
    blocks: [
      {
        type: "text",
        heading: "The problem",
        body: [
          "Four friends share dinner, but only three take the cab home. Splitting the evening’s total four ways is easy and wrong. Splitting it correctly by hand is where the arguments start.",
          "I wanted every balance to be explainable: tap a name and see which bills put that number there.",
        ],
      },
      {
        type: "split-demo",
        heading: "Try the evening yourself",
        body: "Change who shared each bill. Every share is worked out in whole paise and always adds back to the total.",
      },
      {
        type: "decisions",
        heading: "Decisions that shaped it",
        items: [
          {
            title: "Money is stored as whole numbers",
            body: "Amounts are integers in the smallest unit, never decimals. Any leftover coins go to the largest remainders, and the server rejects a bill whose shares don’t add up to its total.",
          },
          {
            title: "Both sides confirm a repayment",
            body: "When someone says they’ve paid, the balance doesn’t move until the recipient confirms. Partial repayments work the same way. TabMates records payments and never moves money.",
          },
          {
            title: "Paying twice has no effect",
            body: "Posting a recurring bill locks its row and checks its version, so a double tap or a stale browser tab can’t record the same payment again.",
          },
          {
            title: "Ownership comes from the signed token",
            body: "Login and the ledger run as two separate Spring Boot processes. The ledger takes the user’s identity from the verified JWT and never from the request, so nobody can ask for another person’s records.",
          },
        ],
      },
      {
        type: "figure",
        figure: "tabmates-architecture",
        caption: "Two processes built from one codebase. Login issues a signed token and the ledger verifies it.",
      },
      {
        type: "shots",
        layout: "phones",
        shots: [
          {
            src: tabmatesSplit,
            alt: "Adding a 300 rupee cab bill paid by Ravi, with Jo left out of the split",
            caption: "Jo walks home, so Jo is left out of the cab.",
          },
          {
            src: tabmatesBalances,
            alt: "Group balances listing who owes whom after the dinner and the cab",
            caption: "Each pair’s balance, with partial repayments.",
          },
          {
            src: tabmatesBudgets,
            alt: "Monthly budgets with the amount remaining in seven categories",
            caption: "Personal budgets, invisible to the group.",
          },
        ],
      },
      {
        type: "list",
        heading: "How I tested it",
        items: [
          "Nine end-to-end Playwright tests run against a disposable MySQL server, so they never touch real records.",
          "They cover access between users, rejected tokens, repeated payments, month-end dates, partial repayments and two people confirming at once.",
          "Two of them run on an emulated Android phone and check touch navigation, offline recovery and that no private data is cached.",
        ],
      },
      {
        type: "list",
        heading: "What it can’t do yet",
        items: [
          "Signing out clears the browser, but a token stays valid until it expires after eight hours. Server-side revocation is the next change I’d make.",
          "It needs the server for all data. Only the help page works offline.",
          "It isn’t publicly deployed, so there is no live demo to link.",
        ],
      },
    ],
  },
];

export const smallerBuilds = [
  {
    name: "Job Portal",
    description:
      "Employers post and manage jobs, applicants apply and follow their status. Separate dashboards, JWT login, password reset and notifications.",
    stack: "Spring Boot, React, MySQL",
    repo: "https://github.com/kkn1234-1234/Job-Portal",
  },
  {
    name: "Resume Screener",
    description:
      "Reads PDF resumes in bulk, extracts skills, experience and education with pattern matching, and ranks candidates by overlap with a job description.",
    stack: "Flask, React, PostgreSQL",
    repo: "https://github.com/kkn1234-1234/AI-Powered-Resume-Screener",
  },
  {
    name: "Food Recipe App",
    description:
      "Browse and search recipes by name or region, then rate and comment on them. Account sign-up with password recovery by email.",
    stack: "Spring Boot, React, MySQL",
    repo: "https://github.com/kkn1234-1234/Food-Recipe-App",
  },
];
