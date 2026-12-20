import type { StaticImageData } from "next/image";
import resqnetDashboardPhone from "@/assets/resqnet-dashboard-phone.png";
import resqnetDashboard from "@/assets/resqnet-dashboard.png";
import resqnetIncident from "@/assets/resqnet-incident.png";
import resqnetReport from "@/assets/resqnet-offline-1-report.png";
import resqnetQueued from "@/assets/resqnet-offline-2-queued.png";
import resqnetSynced from "@/assets/resqnet-offline-3-synced.png";
import resqnetMap from "@/assets/resqnet-map.png";
import tabmatesBalances from "@/assets/tabmates-balances.png";
import tabmatesBudgets from "@/assets/tabmates-budgets.png";
import tabmatesDashboard from "@/assets/tabmates-dashboard.png";
import tabmatesSplit from "@/assets/tabmates-split.png";

/** `phone` is a real capture of the same screen at phone width, shown on small screens. */
export type Shot = { src: StaticImageData; phone?: StaticImageData; alt: string; caption: string };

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
  | { type: "list"; heading: string; items: string[] }
  | { type: "audit"; heading: string; body: string[]; before: AuditRun; after: AuditRun; note: string }
  | { type: "video"; heading: string; body: string }
  | {
      type: "steps";
      heading: string;
      body: string;
      steps: { title: string; body: string; src: StaticImageData; alt: string }[];
    };

type AuditRun = { label: string; failed: number; checks: number; detail: string };

export type CaseStudy = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  /** What I did, in the first person. Leads the case study. */
  contribution: string;
  /** The one engineering decision shown straight after the first screenshot. */
  decision: {
    title: string;
    body: string;
    code?: { text: string; caption: string; href: string };
  };
  status: string;
  facts: { label: string; value: string }[];
  stack: string[];
  repo: string;
  evidence: { value: string; label: string }[];
  cover: Shot;
  blocks: Block[];
};

/** One report, captured in the running app at each moment. */
const offlineStory = [
  {
    title: "The signal drops",
    body: "Someone submits a report anyway. ResQNet saves it on their device.",
    src: resqnetReport,
    alt: "ResQNet report form on a phone, filled in: drinking water is needed because Footbridge road is flooded",
  },
  {
    title: "The report waits",
    body: "The app says it is offline and keeps the report in a queue until the connection returns.",
    src: resqnetQueued,
    alt: "ResQNet on a phone, marked Offline, with a button reading 1 pending, Retry",
  },
  {
    title: "It arrives once",
    body: "Back online, the report is sent with its own key. If it is ever sent twice, the server still keeps one record.",
    src: resqnetSynced,
    alt: "ResQNet on a phone, marked Live, with the message: queued reports confirmed by the server",
  },
];

export type Project = {
  id: string;
  name: string;
  headline: string;
  summary: string;
  stack: string;
  status: string;
  repo: string;
  caseStudy?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "resqnet",
    name: "ResQNet",
    headline: "Disaster coordination that never sends one team to two places",
    summary:
      "A full-stack simulator for reporting incidents, assigning teams and tracking supplies during a disaster. Several coordinators can act at once, the network can drop, and the records still agree.",
    contribution:
      "ResQNet is a disaster response simulator. I designed and built it on my own: the Spring Boot backend, the React and TypeScript interface, the database schema, an auxiliary classification service and the tests.",
    decision: {
      title: "The database decides who gets the team",
      body: "An approval locks the incident row and then the team row, and checks availability while it holds both. A second approval for the same team waits, then finds it taken. A unique constraint on the active team backs up the lock. Tests run two approvals against one team on both H2 and PostgreSQL, and exactly one succeeds.",
      code: {
        text: `var t = d.row("select * from teams where id=? for update", team);
d.check(
  (boolean) t.get("available") &&
    t.get("service").equals(c.get("service")) &&
    (int) t.get("capacity") >= (int) c.get("people") &&
    d.all("select id from assignments where active_team=?", team).isEmpty(),
  "Team busy, under capacity or unqualified"
);`,
        caption: "The check, from Cases.java",
        href: "https://github.com/kkn1234-1234/ResQNet/blob/main/backend/src/main/java/in/resqnet/Cases.java",
      },
    },
    status: "Runs locally with fictional data. There is no public demo.",
    facts: [
      { label: "Role", value: "Individual project: backend, frontend, database, testing" },
      { label: "When", value: "December 2026" },
      { label: "Status", value: "Complete academic project. Runs locally with fictional data" },
    ],
    stack: ["Java 21", "Spring Boot", "React", "TypeScript", "PostgreSQL + PostGIS", "Docker", "FastAPI"],
    repo: "https://github.com/kkn1234-1234/ResQNet",
    evidence: [
      {
        value: "249 of 249",
        label: "API checks passing on the final build, on an upgraded database and on a clean one",
      },
      { value: "60", label: "separate automated tests passing across Java, Python, React and Chrome" },
      { value: "240", label: "role and page combinations visited to confirm who can see what" },
    ],
    cover: {
      src: resqnetDashboard,
      phone: resqnetDashboardPhone,
      alt: "ResQNet command centre with 12 active incidents, 6 of 6 teams available, an incident map and a priority queue",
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
          "The Spring Boot service owns every decision. The auxiliary Python service can only give advice, and the browser can only queue new reports while offline.",
      },
      {
        type: "steps",
        heading: "A report sent with no signal still arrives, exactly once",
        body: "New reports wait in the browser until the connection returns. Each one carries its own key, so the server recognises a replay and returns the record it already has. I kept privileged edits out of the queue because approving stale data is worse than waiting.",
        steps: offlineStory,
      },
      {
        type: "decisions",
        heading: "How it works",
        items: [
          {
            title: "Suggestions never dispatch a team",
            body: "A small text classifier suggests a category and severity, and asks for review when its confidence falls below 0.55. Nothing is assigned without a person’s explicit approval. If that service goes down, reporting and dispatch keep working.",
          },
          {
            title: "Edits can’t overwrite each other",
            body: "Every change to a report carries the version it was based on. If somebody edited the report in the meantime, the server refuses the change and asks for another look.",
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
            alt: "Incident detail page with an advisory review panel and a possible duplicate report",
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
        type: "audit",
        heading: "An API audit found 16 gaps",
        body: [
          "Alongside the test suites, a separate script calls the API directly as different roles, with valid and invalid input. Its first run found real gaps: a citizen could see volunteer coordinates, and several commands accepted input they should have rejected.",
        ],
        before: { label: "First run", failed: 16, checks: 245, detail: "16 of 245 checks failed" },
        after: {
          label: "After the fixes",
          failed: 0,
          checks: 249,
          detail: "All 249 checks passed, on an upgraded database and on a clean one",
        },
        note: "These checks are separate from the 60 automated tests.",
      },
      {
        type: "list",
        heading: "How I tested it",
        items: [
          "Sixty distinct automated tests: 27 in Java, 5 for the classification service, 7 for React components, 16 in Chrome and 5 for the original prototype.",
          "A load check with four virtual users for 15 seconds on one workstation: 11 ms median response, 24 ms at the 95th percentile.",
          "A backup restored to an empty database, with row counts matching across all 40 tables.",
        ],
      },
      {
        type: "list",
        heading: "What it can’t claim",
        items: [
          "The classifier was trained and tested on synthetic reports written from the same templates, so its scores say nothing about real emergencies.",
          "It has never been connected to emergency services, live feeds or real personal data.",
          "It has had no independent security review, no accessibility review with real users and no cloud deployment.",
        ],
      },
    ],
  },
  {
    slug: "tabmates",
    name: "TabMates",
    headline: "Shared bills that add up to the last paisa",
    summary:
      "An expense app for groups and individuals. Each bill has its own payer and its own participants, repayments need both sides to agree, and personal spending stays private.",
    contribution:
      "TabMates is an expense app for groups and individuals. I designed and built it on my own: two Spring Boot services, the React interface, the MySQL schema and the end-to-end tests.",
    decision: {
      title: "Shared bills are stored in whole paise",
      body: "Every amount in a group is an integer in the smallest unit, so ₹1 is 100 paise and a share is never a rounded decimal. Split ₹100 three ways and one paisa is left over. Each person gets the rounded-down share, then the leftover goes to whoever lost the largest fraction: 3,334 + 3,333 + 3,333 paise, which is exactly ₹100. The server rejects any bill whose shares don’t add up to its total.",
    },
    status: "Runs locally with fictional data. There is no public demo, but there is a recorded walkthrough.",
    facts: [
      { label: "Role", value: "Individual project: backend, frontend, database, testing" },
      { label: "When", value: "December 2026" },
      { label: "Status", value: "Working application. Runs locally with fictional data" },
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
        body: "Every share is worked out in whole paise and always adds back to the total.",
      },
      {
        type: "decisions",
        heading: "How it works",
        items: [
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
        type: "video",
        heading: "The real app, in 66 seconds",
        body: "The same dinner and cab, recorded in TabMates. The video is silent, and captions on screen explain each step.",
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
          "It isn’t publicly deployed, so there is no live demo to try.",
        ],
      },
    ],
  },
];

/** The order of the home page. The first two also have case studies. */
export const projects: Project[] = [
  {
    id: "resqnet",
    name: "ResQNet",
    headline: "Disaster coordination that never sends one team to two places",
    summary: caseStudies[0].summary,
    stack: "Java 21, Spring Boot, React, TypeScript, PostgreSQL",
    status: "249 API checks and 60 automated tests pass. Runs locally with fictional data.",
    repo: caseStudies[0].repo,
    caseStudy: true,
  },
  {
    id: "tabmates",
    name: "TabMates",
    headline: "Shared bills that add up to the last paisa",
    summary: caseStudies[1].summary,
    stack: "Java 21, Spring Boot, React, MySQL, JWT",
    status: "Nine end-to-end tests. Runs locally, with a recorded walkthrough.",
    repo: caseStudies[1].repo,
    caseStudy: true,
  },
  {
    id: "job-portal",
    name: "Job Portal",
    headline: "Both sides can follow every application",
    summary:
      "Employers post jobs and review applicants from their own dashboard. Applicants search, apply once per job and see each decision as it is made.",
    stack: "Java 21, Spring Boot, React, MySQL, JWT",
    status: "Runs locally with fictional data.",
    repo: "https://github.com/kkn1234-1234/Job-Portal",
  },
  {
    id: "resume-screener",
    name: "Resume Screener",
    headline: "A pile of resumes, ranked against one job",
    summary:
      "Reads PDF resumes in bulk and pulls out skills, experience and education with pattern matching. Paste a job description and it ranks the candidates.",
    stack: "Python, Flask, React, PostgreSQL",
    status: "Runs locally with fictional data.",
    repo: "https://github.com/kkn1234-1234/AI-Powered-Resume-Screener",
  },
  {
    id: "food-recipe",
    name: "Food Recipe App",
    headline: "Thirty recipes, found by name or category",
    summary:
      "Each recipe has a photo, a video and step-by-step instructions. People can create an account, rate a dish and leave comments, which stay in their own browser.",
    stack: "Java 21, Spring Boot, React, MySQL",
    status: "Runs locally.",
    repo: "https://github.com/kkn1234-1234/Food-Recipe-App",
  },
];
