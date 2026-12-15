import type { HandbookMeta } from "./types";
import { CRYPTOGRAPHY_TOC } from "./entries/cryptography/toc";

export const HANDBOOKS: HandbookMeta[] = [
  {
    slug: "cryptography",
    title: "Cryptography Handbook",
    shortTitle: "Cryptography",
    category: "Security",
    tags: ["Hashing", "AES-GCM", "RSA", "ECC", "Post-Quantum", "PKI", "TLS 1.3"],
    description:
      "A practical technical reference covering security properties, encoding vs. hashing vs. encryption, key spaces, symmetric ciphers and modes, RSA and DSA math, Diffie-Hellman forward secrecy, elliptic curves, post-quantum standards, PKI, and TLS 1.3.",
    toc: CRYPTOGRAPHY_TOC,
  },
];

export const DEFAULT_HANDBOOK_SLUG = HANDBOOKS[0].slug;

export function getHandbookBySlug(slug: string): HandbookMeta | undefined {
  return HANDBOOKS.find((item) => item.slug === slug);
}

export function getHandbookCategories(): string[] {
  return Array.from(new Set(HANDBOOKS.map((book) => book.category)));
}
