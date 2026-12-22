import type { TopicRoadmapProps } from "../../components/TopicRoadmap";

export const CRYPTOGRAPHY_ROADMAP: TopicRoadmapProps["stages"] = [
  {
    name: "Core ideas",
    stops: [
      {
        name: "Core concepts",
        at: "sec-1",
        left: {
          title: "Three different jobs",
          topics: [
            ["Encoding", "sec-1-2"],
            ["Hashing", "sec-1-2"],
            ["Encryption", "sec-1-2"],
          ],
        },
        right: {
          title: "Security properties",
          topics: [
            ["Confidentiality", "sec-1-1"],
            ["Integrity", "sec-1-1"],
            ["Authentication", "sec-1-1"],
            ["Non-repudiation", "sec-1-1"],
            ["Forward secrecy", "sec-1-1"],
          ],
        },
      },
      {
        name: "Hash functions",
        at: "sec-2",
        left: {
          topics: [
            ["Avalanche effect", "sec-2-1"],
            ["Pre-image resistance", "sec-2-2"],
            ["Collision resistance", "sec-2-2"],
            ["Birthday paradox", "sec-2-2", "later"],
          ],
        },
        right: {
          title: "Algorithms",
          topics: [
            ["SHA-256", "sec-2-3"],
            ["SHA-3", "sec-2-3", "later"],
            ["BLAKE3", "sec-2-3", "later"],
            ["SHA-1", "sec-2-3", "old"],
            ["MD5", "sec-2-3", "old"],
          ],
        },
      },
      {
        name: "Secret keys",
        at: "sec-2-4",
        left: {
          topics: [
            ["Kerckhoffs's principle", "sec-1-3"],
            ["IND-CPA and IND-CCA2", "sec-1-3", "later"],
          ],
        },
        right: {
          topics: [
            ["Symmetric key", "sec-2-4"],
            ["Asymmetric key pair", "sec-2-4"],
          ],
        },
      },
    ],
  },
  {
    name: "Symmetric cryptography",
    stops: [
      {
        name: "Symmetric encryption",
        at: "sec-3-1",
        right: {
          title: "Ciphers",
          topics: [
            ["AES", "sec-3-1"],
            ["ChaCha20", "sec-3-1"],
            ["3DES", "sec-3-1", "old"],
            ["RC4", "sec-3-1", "old"],
          ],
        },
      },
      {
        name: "Cipher modes",
        at: "sec-3-2",
        left: {
          title: "Modes",
          topics: [
            ["GCM", "sec-3-2"],
            ["CTR", "sec-3-2", "later"],
            ["CBC", "sec-3-2", "old"],
            ["ECB", "sec-3-2", "old"],
          ],
        },
        right: {
          topics: [
            ["AEAD", "sec-3-2"],
            ["Nonce and IV", "sec-3-2"],
            ["Associated data (AAD)", "sec-3-2"],
            ["Padding oracle", "sec-3-2", "later"],
          ],
        },
      },
      {
        name: "Message authentication",
        at: "sec-3-3",
        left: {
          topics: [
            ["HMAC", "sec-3-3"],
            ["Constant-time compare", "sec-3-3"],
            ["Poly1305", "sec-3-3", "later"],
            ["Encrypt-then-MAC", "sec-3-3", "later"],
          ],
        },
      },
      {
        name: "Key derivation",
        at: "sec-3-4",
        left: {
          topics: [
            ["HKDF", "sec-3-4"],
            ["PRF", "sec-3-4", "later"],
            ["Seed", "sec-3-4", "later"],
          ],
        },
        right: {
          title: "Storing passwords",
          topics: [
            ["Argon2id", "sec-3-5"],
            ["Salt", "sec-3-4"],
            ["Pepper", "sec-3-4", "later"],
            ["scrypt", "sec-3-5", "later"],
            ["bcrypt", "sec-3-5", "later"],
            ["PBKDF2", "sec-3-5", "later"],
          ],
        },
      },
      {
        name: "Key management",
        at: "sec-3-6",
        left: {
          topics: [
            ["Envelope encryption", "sec-3-6"],
            ["DEK and KEK", "sec-3-6"],
            ["Key rotation", "sec-3-6"],
          ],
        },
      },
    ],
  },
  {
    name: "Asymmetric cryptography",
    stops: [
      {
        name: "Asymmetric encryption",
        at: "sec-4-2",
        left: {
          title: "RSA",
          topics: [
            ["RSA-OAEP", "sec-4-1"],
            ["Hybrid encryption", "sec-4-2"],
            ["Small-prime example", "sec-4-2", "later"],
          ],
        },
      },
      {
        name: "Digital signatures",
        at: "sec-4-3",
        left: {
          topics: [
            ["Hash, then sign", "sec-4-3"],
            ["Nonce k reuse", "sec-4-3"],
            ["RFC 6979", "sec-4-3", "later"],
          ],
        },
        right: {
          title: "Algorithms",
          topics: [
            ["Ed25519", "sec-4-3"],
            ["ECDSA", "sec-4-3"],
            ["RSA-PSS", "sec-4-3", "later"],
            ["PKCS#1 v1.5", "sec-4-3", "later"],
          ],
        },
      },
      {
        name: "Key exchange",
        at: "sec-5",
        left: {
          title: "Methods",
          topics: [
            ["Diffie-Hellman", "sec-5-3"],
            ["ECDHE", "sec-5-1"],
            ["Static RSA", "sec-5-1", "old"],
          ],
        },
        right: {
          topics: [
            ["Shared secret", "sec-5-1"],
            ["Forward secrecy", "sec-5-1"],
            ["Discrete logarithm", "sec-5-2", "later"],
          ],
        },
      },
      {
        name: "Elliptic curves",
        at: "sec-6-1",
        left: {
          topics: [
            ["X25519", "sec-6-2"],
            ["P-256", "sec-6-2"],
            ["Point addition", "sec-6-1", "later"],
          ],
        },
      },
    ],
  },
  {
    name: "PKI, TLS and post-quantum",
    stops: [
      {
        name: "Certificates",
        at: "sec-7-1",
        left: {
          topics: [
            ["X.509", "sec-7-1"],
            ["Chain of trust", "sec-7-1"],
            ["Revocation", "sec-7-1", "later"],
            ["Renewal with ACME", "sec-7-3"],
          ],
        },
      },
      {
        name: "TLS 1.3 handshake",
        at: "sec-7-2",
        right: {
          title: "In this order",
          ordered: true,
          topics: [
            ["Key shares", "sec-7-2"],
            ["Handshake keys", "sec-7-2"],
            ["Server signature", "sec-7-2"],
            ["AEAD records", "sec-7-2"],
          ],
        },
      },
      {
        name: "Post-quantum",
        at: "sec-8",
        left: {
          title: "Quantum attacks",
          topics: [
            ["Shor's algorithm", "sec-8-1", "later"],
            ["Grover's algorithm", "sec-8-1", "later"],
          ],
        },
        right: {
          title: "Standards",
          topics: [
            ["X25519 + ML-KEM", "sec-8-2", "later"],
            ["ML-KEM", "sec-8-2", "later"],
            ["ML-DSA", "sec-8-2", "later"],
            ["SLH-DSA", "sec-8-2", "later"],
          ],
        },
      },
      {
        name: "Go live",
        at: "sec-9",
        left: {
          topics: [
            ["Production defaults", "sec-9"],
            ["Security checklist", "sec-10"],
          ],
        },
      },
    ],
  },
];
