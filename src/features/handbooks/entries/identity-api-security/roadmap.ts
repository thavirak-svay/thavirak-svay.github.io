import type { TopicRoadmapProps } from "../../components/TopicRoadmap";

export const IDENTITY_API_ROADMAP: TopicRoadmapProps["stages"] = [
  {
    name: "Identity foundations",
    stops: [
      {
        name: "Access control",
        at: "sec-1-1",
        left: {
          title: "Three questions",
          ordered: true,
          topics: [
            ["Authentication", "sec-1-1"],
            ["Delegation", "sec-1-1"],
            ["Authorization", "sec-1-1"],
          ],
        },
        right: {
          topics: [
            ["RBAC", "sec-1-1"],
            ["ABAC", "sec-1-1"],
          ],
        },
      },
      {
        name: "Protocols",
        at: "sec-1-2",
        left: {
          title: "Actors",
          topics: [
            ["Identity provider", "sec-1-2"],
            ["Relying party", "sec-1-2"],
            ["Resource server", "sec-1-2"],
          ],
        },
        right: {
          title: "Standards",
          topics: [
            ["OAuth 2.0", "sec-1-2"],
            ["OpenID Connect", "sec-1-2"],
            ["SAML 2.0", "sec-1-2", "later"],
            ["LDAP", "sec-1-2", "later"],
            ["SCIM 2.0", "sec-1-2", "later"],
          ],
        },
      },
    ],
  },
  {
    name: "OAuth 2.0 and OIDC",
    stops: [
      {
        name: "Grant types",
        at: "sec-2",
        left: {
          topics: [
            ["PKCE", "sec-2-1"],
            ["state and nonce", "sec-2-1"],
            ["Exact redirect URI", "sec-2-1"],
          ],
        },
        right: {
          title: "Grants",
          topics: [
            ["Authorization code", "sec-2-2"],
            ["Client credentials", "sec-2-2"],
            ["Refresh token", "sec-2-2"],
            ["Token exchange", "sec-2-2", "later"],
            ["Device authorization", "sec-2-2", "later"],
            ["Implicit", "sec-2-2", "old"],
            ["Password (ROPC)", "sec-2-2", "old"],
          ],
        },
      },
      {
        name: "OIDC and SSO",
        at: "sec-3",
        left: {
          title: "Tokens and sessions",
          topics: [
            ["ID token", "sec-3-1"],
            ["Access token", "sec-3-1"],
            ["UserInfo", "sec-3-1"],
            ["BFF pattern", "sec-3-2"],
            ["localStorage", "sec-3-2", "old"],
          ],
        },
        right: {
          title: "Single logout",
          topics: [
            ["RP-initiated", "sec-3-3"],
            ["Back-channel", "sec-3-3"],
            ["Front-channel", "sec-3-3", "later"],
          ],
        },
      },
    ],
  },
  {
    name: "Token architecture",
    stops: [
      {
        name: "JWT verification",
        at: "sec-4-1",
        left: {
          topics: [
            ["Header and payload", "sec-4-1"],
            ["JWKS", "sec-4-1"],
          ],
        },
        right: {
          title: "Verify in this order",
          ordered: true,
          topics: [
            ["alg", "sec-4-1"],
            ["kid", "sec-4-1"],
            ["Signature", "sec-4-1"],
            ["iss and aud", "sec-4-1"],
            ["Time claims", "sec-4-1"],
            ["typ and scope", "sec-4-1"],
          ],
        },
      },
      {
        name: "Token formats",
        at: "sec-4-2",
        left: {
          title: "Formats",
          topics: [
            ["JWS", "sec-4-2"],
            ["Opaque token", "sec-4-2", "later"],
            ["Phantom token", "sec-4-2", "later"],
            ["JWE", "sec-4-2", "later"],
          ],
        },
        right: {
          topics: [
            ["Access token lifetime", "sec-4-3"],
            ["Refresh token rotation", "sec-4-3"],
            ["Key rotation", "sec-4-3"],
          ],
        },
      },
    ],
  },
  {
    name: "WSO2 platform",
    stops: [
      {
        name: "Identity Server",
        at: "sec-5",
        left: {
          topics: [
            ["Applications", "sec-5-1"],
            ["User stores", "sec-5-1"],
            ["Claim dialects", "sec-5-1"],
            ["Federated IdP", "sec-5-1", "later"],
          ],
        },
        right: {
          topics: [
            ["Adaptive authentication", "sec-5-2"],
            ["MFA", "sec-5-2"],
            ["Keystore separation", "sec-5-3"],
          ],
        },
      },
      {
        name: "API Manager",
        at: "sec-6",
        left: {
          title: "Control plane",
          topics: [
            ["Publisher", "sec-6-1"],
            ["Developer Portal", "sec-6-1"],
            ["Key Manager", "sec-6-1"],
            ["Traffic Manager", "sec-6-1"],
          ],
        },
        right: {
          title: "Data plane",
          topics: [
            ["API Gateway", "sec-6-1"],
            ["Throttling", "sec-6-2"],
            ["Mediation", "sec-6-2"],
            ["X-JWT-Assertion", "sec-6-2"],
          ],
        },
      },
    ],
  },
  {
    name: "Microservices",
    stops: [
      {
        name: "Backend security",
        at: "sec-7",
        left: {
          topics: [
            ["Request sequence", "sec-7-1"],
            ["Backend JWT", "sec-7-2"],
            ["BOLA", "sec-7-2"],
          ],
        },
        right: {
          title: "Sender-constrained tokens",
          topics: [
            ["mTLS", "sec-7-3", "later"],
            ["DPoP", "sec-7-3", "later"],
            ["Device attestation", "sec-7-3", "later"],
          ],
        },
      },
      { name: "Go live", at: "sec-9" },
    ],
  },
];
