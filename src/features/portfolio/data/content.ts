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
  "Builds platform infrastructure, account security, and real-time event streaming at Wing Bank. Started in frontend before moving into backend systems across banking, e-commerce, and healthcare. Keeps production services observable and predictable under load. Uses AI coding agents in the engineering workflow for design and debugging.";

export const profile = {
  name: "Thavirak Svay",
  title: "Backend Developer",
  location: "Phnom Penh, Cambodia",
  website: "thavirak-svay.github.io",
  // The site shows the years in its facts grid. The CV skips the career arc,
  // which its work history already covers, to stay on one A4 page.
  summary: (years?: number) =>
    years
      ? `Backend developer with ${years}+ years of experience building platform infrastructure, account security, and real-time event streaming at Wing Bank. Keeps production services observable and predictable under load. Uses AI coding agents in the engineering workflow for design and debugging.`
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
          "Maintain and extend Wing Bank's internal microservice framework in Java and Spring Boot.",
          "Build account security microservices and adapt authentication and authorization flows for new account types and banking products.",
          "Develop distributed Server-Sent Events services that consume Apache Kafka topics, stream live updates to the Wing mobile app, and scale horizontally with traffic.",
          "Implement device attestation so only requests from genuine devices reach the API gateway and microservices.",
          "Configure WSO2 API Manager for gateway routing and rate limiting, and WSO2 Identity Server for OAuth 2.0 and OpenID Connect authentication.",
          "Built the bank's internal configuration management platform in Spring Boot and Next.js to sync server, application, database, and network inventory from monitoring tools.",
        ],
      },
      {
        title: "Full-Stack Developer, Wing Commerce",
        period: "October 2022 – February 2024",
        items: [
          "Developed order and payment services in Java and Spring Boot for Wing Unified, a shared commerce platform supporting transaction processing and multi-provider payments.",
          "Delivered backends in NestJS and Firebase for WingShopping and WingTicketing, covering product catalogs, checkout, ticket booking, and third-party API integrations.",
          "Enhanced the web portal in React for WingMall, Wing's food delivery platform.",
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
          "Built the web frontend in Nuxt for a global identity verification and politically exposed person screening platform.",
          "Developed microservices in Go backed by Dgraph for entity relationships, Elasticsearch for screening search, and external KYC and AML data providers.",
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
          "Built the web frontend for an electronic medical records system covering patient records, appointments, and role-based access.",
          "Developed the web interface for a payroll management system handling salary calculation, leave tracking, and performance reviews.",
          "Built real-time GPS fleet tracking dashboards for vehicle monitoring, zone management, and driver records.",
        ],
      },
    ],
    stack: ["React", "JavaScript"],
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
      "Shared microservice framework in Java and Spring Boot that powers Wing Bank's backend services.",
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
    title: "Configuration management platform",
    company: "Wing Bank",
    summary:
      "Internal platform in Spring Boot and Next.js that syncs server, application, database, and network inventory from monitoring tools.",
    tags: ["Java", "Spring Boot", "Next.js"],
  },
  {
    title: "Wing commerce platforms",
    company: "Wing Commerce",
    summary:
      "Commerce backends and web apps across WingMall for food delivery, WingShopping for online retail, WingTicketing for bookings, and Wing Unified for shared orders and payments.",
    tags: ["React", "NestJS", "Firebase", "Java", "Spring Boot"],
  },
  {
    title: "Engineering handbooks",
    company: "Personal",
    summary:
      "Standalone engineering guides covering cryptography, identity, and API security, with worked examples, sequence diagrams, and production defaults.",
    tags: ["Cryptography", "OAuth 2.0", "OIDC", "WSO2"],
    href: "/handbooks/",
  },
];
export const stack = [
  { category: "Languages", items: ["Java", "Go", "TypeScript", "JavaScript"] },
  {
    category: "Backend",
    items: ["Spring Boot", "NestJS", "Node.js", "Express", "Firebase"],
  },
  {
    category: "Data and messaging",
    items: [
      "PostgreSQL",
      "Oracle Database",
      "Apache Kafka",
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
