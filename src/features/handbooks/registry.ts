import type { HandbookMeta } from "./types";
import { CRYPTOGRAPHY_TOC } from "./entries/cryptography/toc";
import { IDENTITY_API_TOC } from "./entries/identity-api-security/toc";

export const HANDBOOKS: HandbookMeta[] = [
  {
    slug: "cryptography",
    title: "Cryptography Handbook",
    shortTitle: "Cryptography",
    category: "Security",
    readingTimeMinutes: 19,
    tags: ["Hashing", "AES-GCM", "RSA", "ECC", "Post-Quantum", "PKI", "TLS 1.3"],
    description:
      "A practical technical reference covering security properties, encoding vs. hashing vs. encryption, key spaces, symmetric ciphers and modes, RSA and DSA math, Diffie-Hellman forward secrecy, elliptic curves, post-quantum standards, PKI, and TLS 1.3.",
    toc: CRYPTOGRAPHY_TOC,
  },
  {
    slug: "identity-api-security",
    title: "Identity & API Security Handbook",
    shortTitle: "Identity & API",
    category: "Security",
    readingTimeMinutes: 18,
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
      "A practical engineering reference covering identity boundaries, OAuth 2.0 grant flows, OpenID Connect and SSO lifecycles, JWT / JWS / JWE token architecture, WSO2 Identity Server, WSO2 API Manager, end-to-end gateway-to-microservice enforcement, and production defaults.",
    toc: IDENTITY_API_TOC,
  },
];

export const DEFAULT_HANDBOOK_SLUG = HANDBOOKS[0].slug;

export function getHandbookBySlug(slug: string): HandbookMeta | undefined {
  return HANDBOOKS.find((item) => item.slug === slug);
}

export function getHandbookCategories(): string[] {
  return Array.from(new Set(HANDBOOKS.map((book) => book.category)));
}
