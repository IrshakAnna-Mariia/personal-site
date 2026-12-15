export const profile = {
  name: "Anna-Mariia Irshak",
  title: "Full-Stack Engineer",
  focus: "TypeScript · React · Node.js",
  location: "Cherkasy, Ukraine (UTC+2)",
  availability: "Open to remote and relocation",
  email: "irshakam@gmail.com",
  linkedin: "https://www.linkedin.com/in/anna-mariia-irshak-1848a420b",
  github: "https://github.com/IrshakAnna-Mariia",
  cv: "/Anna-Mariia-Irshak-CV.pdf",
  intro:
    "Full-Stack Engineer with 5+ years of experience building production healthcare products with TypeScript, React and Node.js.",
  summary: [
    "Grew from Frontend to Full-Stack Engineer on a US telehealth platform serving hundreds of thousands of patients, owning features from requirements to release: Express.js REST APIs with MongoDB, complex forms, scheduling, payments, real-time chat and video, and shared packages used by 3 products.",
    "Integrated streamed LLM responses into a clinical product and works AI-first every day.",
  ],
};

export const highlights = [
  { value: "5+", label: "Years building production software" },
  { value: "~100", label: "Production releases delivered end to end" },
  { value: "100K+", label: "Patients on the telehealth platform" },
  { value: "50", label: "US states covered by the provider network" },
];

export type Role = {
  title: string;
  period: string;
  note?: string;
  points: string[];
  stack: string[];
};

export type Company = {
  name: string;
  context?: string;
  roles: Role[];
};

export const experience: Company[] = [
  {
    name: "Ekreative",
    context:
      "Client: US public telehealth company (under NDA) — a virtual primary care platform serving hundreds of thousands of patients across all 50 states.",
    roles: [
      {
        title: "Full-Stack Engineer",
        period: "Mar 2025 – Aug 2026",
        points: [
          "Built and maintained Express.js REST APIs in TypeScript with MongoDB data models in Mongoose: schemas, entity relations and indexes for key read flows.",
          "Shaped backend architecture as part of the planning group: API design, endpoint contracts and error-handling conventions. Introduced shared Zod schemas as the single source of truth for data contracts between UI and API.",
          "Integrated streamed LLM responses into the provider portal: AI-generated patient summaries and pre-appointment recommendations, so doctors could review a patient's context before the visit.",
          "Raised the engineering bar as one of the key code reviewers on a large cross-functional team: enforced shared patterns for forms, API contracts and tests, covered critical user flows with unit and integration tests, and mentored a mobile engineer moving to web.",
          "Improved the delivery process with an AI-first workflow: Claude Code for task decomposition and architecture planning, Cursor for daily coding and tests, GitHub Copilot for PR review, and Claude Code connected to Notion, Figma and Git via MCP.",
        ],
        stack: [
          "Node.js",
          "Express.js",
          "TypeScript",
          "MongoDB",
          "Mongoose",
          "Zod",
          "React",
          "LLM APIs",
          "Jest",
          "Vitest",
          "GitHub Actions",
        ],
      },
      {
        title: "Frontend Engineer",
        period: "Oct 2021 – Mar 2025",
        note: "Same telehealth client; promoted to Full-Stack Engineer in March 2025.",
        points: [
          "Joined the core team that took over the platform from a previous offshore vendor and helped define the architecture of the rebuilt provider and patient portals; delivered ~100 production releases end to end in daily communication with English-speaking stakeholders.",
          "Owned the real-time messaging module between patients and providers end to end, from architecture decisions to optimization (Socket.IO), and built video consultations with Zoom Video SDK; reduced message-sync issues tracked in Sentry and Datadog.",
          "Established the standard patterns for forms and tables across new screens: re-architected form state with React Hook Form and Zod and introduced reusable TanStack Table patterns, reducing form-related production errors.",
          "Drove the extraction of shared UI into a design-system package (Storybook, Tailwind CSS, Headless UI) adopted by 3 products, and owned the AWS Cognito authentication package, shipping major upgrades with zero breaking changes.",
          "Improved patient portal page load time by ~30% during the ground-up rewrite and set up an extensible frontend architecture.",
          "Designed and shipped the patient queue flow for clinical roles across a 50-state provider network, FullCalendar-based shift management for doctors, and admin payment logic with multiple cards per patient and Google Pay.",
          "Designed a config-driven sign-up and onboarding package that replaced a separate monolithic form per plan, so adding a plan became a configuration task; instrumented it with Firebase Analytics and implemented the same flow in the Flutter app.",
        ],
        stack: [
          "React",
          "TypeScript",
          "Redux Toolkit",
          "React Hook Form",
          "Zod",
          "TanStack Table",
          "Vite",
          "Socket.IO",
          "Zoom Video SDK",
          "AWS Cognito",
          "Tailwind CSS",
          "Storybook",
          "Sentry",
          "Datadog",
          "Flutter",
        ],
      },
    ],
  },
  {
    name: "UniCode Studio",
    roles: [
      {
        title: "Frontend Engineer",
        period: "Apr 2021 – Sep 2021",
        points: [
          "Developed and maintained landing pages and corporate websites with React, TypeScript and Ant Design: responsive layouts and cross-browser compatibility.",
          "Applied SEO and accessibility best practices: semantic markup, heading structure, color contrast and indexing.",
        ],
        stack: ["React", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Ant Design"],
      },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SQL"] },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "React Context API",
      "React Hook Form",
      "TanStack Table",
      "Vite",
      "Web Performance",
      "Accessibility",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Zod",
      "AWS S3",
      "AWS Cognito",
    ],
  },
  {
    group: "Real-Time & Integrations",
    items: ["WebSockets (Socket.IO)", "Zoom Video SDK", "Google Pay", "LLM APIs (streaming)"],
  },
  {
    group: "UI & Design Systems",
    items: ["Tailwind CSS", "Headless UI", "Ant Design", "Storybook", "Figma"],
  },
  {
    group: "Testing",
    items: ["Jest", "Vitest", "React Testing Library", "Unit & integration testing"],
  },
  { group: "Monitoring & Analytics", items: ["Sentry", "Datadog", "Firebase Analytics"] },
  {
    group: "DevOps & Workflow",
    items: ["Git", "GitHub Actions (CI/CD)", "Agile / Scrum", "Code Review"],
  },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "AI Tools", items: ["Claude Code", "Cursor", "GitHub Copilot", "MCP"] },
];

export const education = [
  {
    degree: "Master's Degree in Information and Communication Technologies in Education",
    school: "Bohdan Khmelnytsky National University of Cherkasy",
    period: "2023 – 2025",
  },
  {
    degree: "Bachelor's Degree in Automation and Computer-Integrated Technologies",
    school: "Bohdan Khmelnytsky National University of Cherkasy",
    period: "2019 – 2023",
    note: "Diploma with Honours",
  },
];

export const certifications = [
  { issuer: "Anthropic", names: ["Claude Code 101", "Introduction to MCP", "Introduction to Subagents"] },
  { issuer: "SPD-Ukraine", names: ["Node.js Developer"] },
  { issuer: "GeekHub Season X", names: ["JavaScript Developer"] },
  { issuer: "Meta", names: ["Meta Front-End Developer"] },
  { issuer: "Academind", names: ["GitHub Actions"] },
  { issuer: "Matt Pocock", names: ["Zod Workshop"] },
];

export const languages = [
  { name: "English", level: "Upper-Intermediate (B2), daily client communication" },
  { name: "Ukrainian", level: "Native" },
  { name: "Russian", level: "Native" },
];
