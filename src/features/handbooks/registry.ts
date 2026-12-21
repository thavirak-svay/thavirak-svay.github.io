import type { HandbookMeta } from "./types";
import { CRYPTOGRAPHY_TOC } from "./entries/cryptography/toc";
import { CI_CD_TOC } from "./entries/ci-cd/toc";
import { IDENTITY_API_TOC } from "./entries/identity-api-security/toc";
import { MONITORING_OBSERVABILITY_TOC } from "./entries/monitoring-observability/toc";

export const HANDBOOKS: HandbookMeta[] = [
  {
    slug: "cryptography",
    title: "Cryptography Handbook",
    shortTitle: "Cryptography",
    category: "Security",
    readingTimeMinutes: 22,
    tags: [
      "Hashing",
      "AES-GCM",
      "RSA",
      "ECC",
      "Post-Quantum",
      "PKI",
      "TLS 1.3",
    ],
    description:
      "A reference for engineers who use cryptography in real systems. It explains what each tool protects, shows how it works with small worked examples, and says which settings to use.",
    toc: CRYPTOGRAPHY_TOC,
  },
  {
    slug: "identity-api-security",
    title: "Identity & API Security Handbook",
    shortTitle: "Identity & API",
    category: "Security",
    readingTimeMinutes: 20,
    tags: [
      "OAuth 2.0",
      "OIDC",
      "JWT",
      "SSO",
      "WSO2 IS",
      "WSO2 APIM",
      "mTLS",
      "PKCE",
    ],
    description:
      "A reference for engineers who build sign-in and protect APIs. It follows one request from the user to the service, and shows what to configure in WSO2 Identity Server and API Manager.",
    toc: IDENTITY_API_TOC,
  },
  {
    slug: "ci-cd",
    title: "CI/CD Handbook",
    shortTitle: "CI/CD",
    category: "Delivery",
    readingTimeMinutes: 32,
    tags: [
      "GitLab CI",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitOps",
      "Vault",
      "Gateway API",
    ],
    description:
      "A reference for engineers who ship services to Kubernetes. It traces one change from merge request to production using GitLab CI, Helm, and Vault, and lists the settings to keep deploys reversible.",
    toc: CI_CD_TOC,
  },
  {
    slug: "monitoring-observability",
    title: "Monitoring & Observability Handbook",
    shortTitle: "Observability",
    category: "Operations",
    readingTimeMinutes: 24,
    tags: [
      "Grafana",
      "Elasticsearch",
      "Coroot",
      "Headlamp",
      "Prometheus",
      "OpenTelemetry",
      "eBPF",
    ],
    description:
      "A reference for engineers who operate services on Kubernetes. It connects metrics, logs, traces, and profiles across Grafana, Elasticsearch, Coroot, and Headlamp so on-call can move from an alert to root cause in minutes.",
    toc: MONITORING_OBSERVABILITY_TOC,
  },
];

export const DEFAULT_HANDBOOK_SLUG = HANDBOOKS[0].slug;

export function getHandbookBySlug(slug: string): HandbookMeta | undefined {
  return HANDBOOKS.find((item) => item.slug === slug);
}

export function getHandbookCategories(): string[] {
  return Array.from(new Set(HANDBOOKS.map((book) => book.category)));
}
