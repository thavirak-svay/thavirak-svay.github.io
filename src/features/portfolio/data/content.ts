// Site and resume copy.

export const contact = {
  email: "thaavirak@gmail.com",
  phone: "+855 70 933 433",
  phoneHref: "tel:+85570933433",
  linkedin: "https://linkedin.com/in/thavirak-svay",
  github: "https://github.com/thavirak-svay",
};

// first full-time role; the internship before it isn't counted
const careerStart = new Date(2020, 10, 1);
export const experienceYears = () =>
  Math.floor(
    (Date.now() - careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

const siteBio =
  "Building platform infrastructure, account security, and real-time event streaming at Wing Bank. Started in frontend before moving into backend systems across banking, e-commerce, and healthcare. Writes engineering handbooks on cryptography and API security.";

export const profile = {
  name: "Thavirak Svay",
  title: "Backend Developer",
  location: "Phnom Penh, Cambodia",
  website: "thavirak-svay.github.io",
  // The site shows the years in its facts grid. The CV skips the career arc,
  // which its work history already covers, to stay on one A4 page.
  summary: (years?: number) =>
    years
      ? `Backend developer with ${years}+ years of experience building platform infrastructure, account security, and real-time event streaming at Wing Bank. Background spans backend and full-stack systems across banking, e-commerce, and healthcare.`
      : siteBio,
};

export const shortCompany = (name: string) =>
  name.replace(/ (Co\., Ltd|\(Cambodia\) Plc)$/, "");

export interface Stage {
  title: string;
  period?: string;
  items: string[];
}

export interface Job {
  id: string;
  company: string;
  period: string;
  stages: Stage[]; // newest first
  stack: string[];
}

export const experiences: Job[] = [
  {
    id: "wing-bank",
    company: "Wing Bank (Cambodia) Plc",
    period: "October 2022 – Present",
    stages: [
      {
        title: "Backend Developer, Platform Team",
        period: "February 2024 – Present",
        items: [
          "Maintain and extend the internal Java and Spring Boot framework that all of Wing Bank's microservices run on.",
          "Build account security microservices and update their authentication and authorization flows whenever the bank launches a new account type or product.",
          "Develop distributed Server-Sent Events (SSE) services that consume Apache Kafka events, stream real-time updates to the Wing mobile app, and scale horizontally with traffic.",
          "Implement device attestation so only requests from genuine devices reach the API gateway and microservices.",
          "Use WSO2 API Manager for gateway routing and rate limiting, and WSO2 Identity Server for OAuth 2.0 and OpenID Connect authentication.",
        ],
      },
      {
        title: "Full-Stack Developer, Wing Commerce",
        period: "October 2022 – February 2024",
        items: [
          "Built the NestJS and Firebase backends for WingShopping (online store) and WingTicketing (ticket booking), covering product catalogs, checkout, booking flows, and third-party API integrations.",
          "Developed Java and Spring Boot order and payment services for Wing Unified, a shared commerce platform handling order management, transaction processing, and multi-provider payments.",
          "Built the bank's configuration management database (CMDB) with a Spring Boot backend and Next.js frontend, automating inventory sync across servers, apps, databases, and network devices from monitoring tools.",
          "Shipped React features for WingMall, Wing's food delivery platform, as part of a Scrum team.",
          "Built serverless APIs and event-driven triggers for the WingMall web and mobile apps using Cloud Functions for Firebase.",
          "Designed Cloud Firestore data models and wrote Firebase Security Rules to enforce authorization on application data.",
        ],
      },
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "WSO2 API Manager",
      "WSO2 Identity Server",
      "NestJS",
      "Firebase",
      "Next.js",
      "React",
    ],
  },
  {
    id: "web-essentials",
    company: "Web Essentials Co., Ltd",
    period: "February 2022 – September 2022",
    stages: [
      {
        title: "Web Developer",
        items: [
          "Built the Nuxt frontend of a global identity verification platform for politically exposed person (PEP) screening, integrating KYC and AML data providers.",
          "Developed Go microservices backed by Dgraph for graph data and Elasticsearch for search.",
          "Integrated third-party services for billing, external data providers, and CRM.",
        ],
      },
    ],
    stack: ["Nuxt", "Go", "Dgraph", "Elasticsearch"],
  },
  {
    id: "udaya",
    company: "Udaya Technology Co., Ltd",
    period: "November 2020 – January 2022",
    stages: [
      {
        title: "Frontend Developer",
        items: [
          "Built React frontends for business systems in healthcare, payroll, and GPS fleet tracking alongside designers and the API team.",
          "Developed Node.js and Express APIs along with chatbots for Telegram and Facebook Messenger.",
        ],
      },
    ],
    stack: ["React", "JavaScript", "Node.js", "Express"],
  },
];
export const education = [
  {
    id: "setec",
    institution: "SETEC Institute",
    degree: "Management Information Systems",
    period: "2018 – 2022",
  },
];
export interface Project {
  title: string;
  company: string;
  summary: string;
  tags: string[];
  href?: string;
}

export const projects: Project[] = [
  {
    title: "Internal service framework",
    company: "Wing Bank",
    summary:
      "Wing Bank's shared Java and Spring Boot foundation for microservices, maintained and extended by the platform team.",
    tags: ["Java", "Spring Boot"],
  },
  {
    title: "Account and device security services",
    company: "Wing Bank",
    summary:
      "Microservices for account authentication, authorization, and device attestation that block untrusted clients before the API gateway.",
    tags: ["Java", "Spring Boot", "WSO2 IS", "WSO2 APIM"],
  },
  {
    title: "CMDB",
    company: "Wing Bank",
    summary:
      "Configuration management database built end to end in Spring Boot and Next.js, syncing servers, applications, databases, and network devices from monitoring tools.",
    tags: ["Java", "Spring Boot", "Next.js"],
  },
  {
    title: "Wing commerce platforms",
    company: "Wing Commerce",
    summary:
      "Full-stack delivery across WingMall (food delivery), WingShopping (online retail), WingTicketing (bookings), and Wing Unified (shared order and payment services).",
    tags: ["React", "NestJS", "Firebase", "Java", "Spring Boot"],
  },
  {
    title: "Engineering handbooks",
    company: "Personal",
    summary:
      "Standalone technical guides on Cryptography and Identity and API Security, with worked math examples, sequence diagrams, and production defaults.",
    tags: ["Cryptography", "OAuth 2.0", "OIDC", "WSO2"],
    href: "/handbooks/",
  },
];
export const stack = [
  { category: "Languages", items: ["Java", "Go", "TypeScript", "JavaScript"] },
  {
    category: "Backend",
    items: ["Spring Boot", "NestJS", "Node.js", "Express"],
  },
  {
    category: "Data and messaging",
    items: [
      "PostgreSQL",
      "Oracle Database",
      "Apache Kafka",
      "Firebase",
      "Cloud Firestore",
      "Elasticsearch",
      "Dgraph",
    ],
  },
  {
    category: "APIs and security",
    items: [
      "REST",
      "Server-Sent Events",
      "OAuth 2.0",
      "OpenID Connect",
      "WSO2 API Manager",
      "WSO2 Identity Server",
    ],
  },
  { category: "Frontend", items: ["React", "Next.js", "Nuxt"] },
];
