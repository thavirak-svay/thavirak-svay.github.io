import type { HandbookMeta } from "./types";
import { CRYPTOGRAPHY_TOC } from "./entries/cryptography/toc";
import { CI_CD_TOC } from "./entries/ci-cd/toc";
import { IDENTITY_API_TOC } from "./entries/identity-api-security/toc";
import { MONITORING_OBSERVABILITY_TOC } from "./entries/observability/toc";

export const HANDBOOKS: HandbookMeta[] = [
  {
    slug: "cryptography",
    title: "Cryptography Handbook",
    shortTitle: "Cryptography",
    category: "Security",
    readingTimeMinutes: 23,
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
      "A guide for engineers who use cryptography in their applications. It covers hashing, symmetric and asymmetric cryptography, key exchange, PKI, and TLS 1.3, with safe defaults and the mistakes that break them.",
    toc: CRYPTOGRAPHY_TOC,
  },
  {
    slug: "identity-api-security",
    title: "Identity & API Security Handbook",
    shortTitle: "Identity & API Security",
    category: "Security",
    readingTimeMinutes: 21,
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
      "A guide for engineers who build sign-in and protect APIs. It covers OAuth 2.0, OpenID Connect, SSO, JWT architecture, and where authentication and authorization belong, with examples in WSO2 Identity Server and WSO2 API Manager.",
    toc: IDENTITY_API_TOC,
  },
  {
    slug: "ci-cd",
    title: "CI/CD Handbook",
    shortTitle: "CI/CD",
    category: "Delivery",
    readingTimeMinutes: 26,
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
      "A guide for engineers who ship services to Kubernetes. It covers continuous integration, immutable images, promotion, Helm, zero-downtime rollouts, secrets, and database migrations, with examples in GitLab CI, Helm, and Vault.",
    toc: CI_CD_TOC,
  },
  {
    slug: "observability",
    title: "Observability Handbook",
    shortTitle: "Observability",
    category: "Operations",
    readingTimeMinutes: 22,
    tags: [
      "Monitoring",
      "Grafana",
      "Elasticsearch",
      "Coroot",
      "Headlamp",
      "Prometheus",
      "OpenTelemetry",
      "eBPF",
    ],
    description:
      "A guide for engineers who run services on Kubernetes. It covers metrics, logs, traces, profiles, SLO alerting, incident triage, and telemetry cost, with examples in Grafana, Elasticsearch, Coroot, and Headlamp.",
    toc: MONITORING_OBSERVABILITY_TOC,
  },
];

export function getHandbookBySlug(slug: string): HandbookMeta | undefined {
  return HANDBOOKS.find((item) => item.slug === slug);
}

export function getHandbookCategories(): string[] {
  return Array.from(new Set(HANDBOOKS.map((book) => book.category)));
}
