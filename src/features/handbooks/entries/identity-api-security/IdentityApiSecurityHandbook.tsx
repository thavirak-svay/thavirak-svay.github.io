import { ClockIcon } from "../../components/Icons";
import { HeroGlyphs } from "../../components/HeroGlyphs";
import { TopicOverview } from "../../components/TopicOverview";
import { TopicRoadmap } from "../../components/TopicRoadmap";
import { getHandbookBySlug } from "../../registry";

export function IdentityApiSecurityHandbook() {
  return (
    <>
      {/* HERO HEADER */}
      <header id="top" className="hero wash">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1>Identity &amp; API Security Handbook</h1>
            <p className="hero__lead">
              A practical engineering reference covering identity boundaries,
              OAuth 2.0 grant flows, OpenID Connect and SSO lifecycles, JWT /
              JWS / JWE token architecture, WSO2 Identity Server, WSO2 API
              Manager, end-to-end gateway-to-microservice enforcement, and
              production defaults.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />
                ~{getHandbookBySlug("identity-api-security")?.readingTimeMinutes} min read
              </span>
              <span className="hero__meta-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero__meta-item num">9 chapters</span>
            </div>
          </div>

          <HeroGlyphs handbook="identity-api-security" />

          <div className="hero__card">
            <h3>Contents</h3>
            <ul className="hero__toc">
              <li>
                <a href="#sec-1">
                  <span>01</span> Identity, Federation &amp; Trust Boundaries
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> OAuth 2.0 Grant Flows
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> OpenID Connect (OIDC) &amp; Single Sign-On
                  (SSO)
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> JWT, JWS, JWE &amp; Token Architecture
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> WSO2 Identity Server (IS) Architecture
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> WSO2 API Manager (APIM) Architecture
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> End-to-End Flow: Client → IS → APIM →
                  Microservices
                </a>
              </li>
              <li>
                <a href="#sec-8">
                  <span>08</span> Production Quick-Pick Defaults
                </a>
              </li>
              <li>
                <a href="#sec-9">
                  <span>09</span> Production Security Checklist
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <TopicRoadmap
          topic="Identity & API security"
          lead="What to learn, and in what order. Follow the line down. Every box opens the part of this handbook that explains it."
          stages={[
            {
              name: "The basics",
              stops: [
                {
                  name: "Three questions",
                  at: "sec-1-1",
                  left: {
                    title: "Who is involved",
                    topics: [
                      ["Identity Provider", "sec-1-2"],
                      ["Client", "sec-1-2"],
                      ["Resource Server", "sec-1-2"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Authentication", "sec-1-1"],
                      ["Delegation", "sec-1-1"],
                      ["Authorization", "sec-1-1"],
                    ],
                  },
                },
                {
                  name: "Protocols",
                  at: "sec-1-2",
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
              checkpoint:
                "At this point you can tell signing a user in apart from letting an app call an API for them.",
            },
            {
              name: "Signing in",
              stops: [
                {
                  name: "OAuth 2.0 grants",
                  at: "sec-2-2",
                  left: {
                    title: "Grants",
                    topics: [
                      ["Authorization Code + PKCE", "sec-2-2"],
                      ["Client Credentials", "sec-2-2"],
                      ["Refresh Token Rotation", "sec-2-2"],
                      ["Token Exchange", "sec-2-2", "later"],
                      ["Device Authorization", "sec-2-2", "later"],
                      ["Implicit", "sec-2-2", "old"],
                      ["Password (ROPC)", "sec-2-2", "old"],
                    ],
                  },
                },
                {
                  name: "PKCE",
                  at: "sec-2-1",
                  right: {
                    topics: [
                      ["code_verifier", "sec-2-1"],
                      ["code_challenge", "sec-2"],
                      ["state", "sec-2-2"],
                      ["Exact redirect_uri", "sec-2-2"],
                    ],
                  },
                },
                {
                  name: "OpenID Connect",
                  at: "sec-3-1",
                  left: {
                    topics: [
                      ["ID Token", "sec-3-1"],
                      ["/.well-known discovery", "sec-3-1"],
                      ["UserInfo", "sec-3-1", "later"],
                    ],
                  },
                },
                {
                  name: "Sessions",
                  at: "sec-3",
                  left: {
                    topics: [
                      ["Single sign-on", "sec-3"],
                      ["BFF pattern", "sec-3-2"],
                      ["HttpOnly cookie", "sec-3-2"],
                      ["Tokens in localStorage", "sec-3-2", "old"],
                    ],
                  },
                  right: {
                    title: "Signing out",
                    topics: [
                      ["Back-Channel Logout", "sec-3-2"],
                      ["RP-Initiated Logout", "sec-3-2"],
                      ["Front-Channel Logout", "sec-3-2", "old"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can add sign-in to an app without the app ever seeing a password.",
            },
            {
              name: "Tokens",
              stops: [
                {
                  name: "JWT",
                  at: "sec-4-1",
                  left: {
                    topics: [
                      ["Header", "sec-4-1"],
                      ["Payload claims", "sec-4-1"],
                      ["Signature", "sec-4-1"],
                    ],
                  },
                  right: {
                    title: "Check, in this order",
                    topics: [
                      ["alg allowlist", "sec-4-1"],
                      ["kid and JWKS", "sec-4-1"],
                      ["iss and aud", "sec-4-1"],
                      ["exp and nbf", "sec-4-1"],
                      ["scope and typ", "sec-4-1"],
                    ],
                  },
                },
                {
                  name: "Token formats",
                  at: "sec-4-2",
                  right: {
                    topics: [
                      ["Self-contained JWT", "sec-4-2"],
                      ["Opaque token", "sec-4-2", "later"],
                      ["Phantom Token", "sec-4-2", "later"],
                      ["JWE", "sec-4-2", "later"],
                    ],
                  },
                },
                {
                  name: "Token lifetime",
                  at: "sec-8",
                  left: {
                    topics: [
                      ["5–15 min access tokens", "sec-8"],
                      ["Reuse detection", "sec-2-2"],
                      ["JWKS key rotation", "sec-8"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can check a token properly, not just decode it.",
            },
            {
              name: "Running it with WSO2",
              stops: [
                {
                  name: "Identity Server",
                  at: "sec-5",
                  left: {
                    title: "Building blocks",
                    topics: [
                      ["Applications", "sec-5-1"],
                      ["User stores", "sec-5-1"],
                      ["Federated IdPs", "sec-5-1"],
                      ["Claim dialects", "sec-5-1"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Adaptive authentication", "sec-5-2"],
                      ["Passkeys", "sec-5-2"],
                      ["amr and acr", "sec-5-2", "later"],
                      ["Organizations", "sec-5-2", "later"],
                    ],
                  },
                },
                {
                  name: "API Manager",
                  at: "sec-6",
                  left: {
                    topics: [
                      ["API Gateway", "sec-6-1"],
                      ["Throttling", "sec-6"],
                      ["Mediation", "sec-6-2", "later"],
                    ],
                  },
                  right: {
                    title: "Control plane",
                    topics: [
                      ["Publisher", "sec-6-1"],
                      ["Developer Portal", "sec-6-1"],
                      ["Key Manager", "sec-6-1"],
                      ["Traffic Manager", "sec-6-1", "later"],
                    ],
                  },
                },
                {
                  name: "Gateway to service",
                  at: "sec-7-1",
                  right: {
                    topics: [
                      ["X-JWT-Assertion", "sec-6-2"],
                      ["mTLS between services", "sec-8"],
                      ["Ownership check", "sec-1-1"],
                    ],
                  },
                },
                {
                  name: "Stronger tokens",
                  at: "sec-7-2",
                  left: {
                    topics: [
                      ["DPoP", "sec-7-2", "later"],
                      ["OAuth 2.0 mTLS", "sec-7-2", "later"],
                      ["Device Attestation", "sec-7-2", "later"],
                    ],
                  },
                },
                {
                  name: "Defaults and checklist",
                  at: "sec-8",
                  right: {
                    topics: [
                      ["Quick-pick defaults", "sec-8"],
                      ["Security checklist", "sec-9"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can trace one request from sign-in to the database, and say who checks what.",
            },
          ]}
        />

        <div className="container">

        {/* ======================================================================
            SECTION 1: IDENTITY, FEDERATION & TRUST BOUNDARIES
            ====================================================================== */}
        <section id="sec-1" className="section">
          <div className="section__head">
            <div className="section__num">01</div>
            <div>
              <h2>Identity, Federation &amp; Trust Boundaries</h2>
              <p className="section__sub">
                Separating authentication, authorization, and delegation; core
                actors; and choosing between OIDC, OAuth 2.0, SAML 2.0, and
                LDAP.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Three Questions Every Request Answers
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Access Control{" "}
                  <span>· never blend identity proof with permission rules</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Incoming API Request</div>
                  <div className="mm-node-desc">
                    evaluate identity, delegation, and resource permissions in
                    order
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Authentication (AuthN · OIDC / SAML)
                    </div>
                    <div className="mm-node-desc">
                      &quot;Who are you?&quot; — verified via password, passkey,
                      OTP, or mTLS certificate
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Delegation (OAuth 2.0 Scopes)
                    </div>
                    <div className="mm-node-desc">
                      &quot;What may this client app do on your behalf?&quot; —
                      bounded by scopes &amp; audience
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Authorization (AuthZ · RBAC / ABAC)
                    </div>
                    <div className="mm-node-desc">
                      &quot;May you act on account #4821?&quot; — enforced by
                      the owning service
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    OAuth 2.0 is a delegated authorization framework; OpenID
                    Connect adds the standardized user authentication layer on
                    top.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;ID Token says who logged in; Access Token says what
                    API scope was granted.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 1.1 AuthN vs AuthZ vs Delegation */}
            <div id="sec-1-1" className="card">
              <h3>1.1 Authentication vs. Authorization vs. Delegation</h3>
              <p>
                Enterprise breaches frequently stem from treating a valid login
                token as blanket permission. Separating these three concepts
                clarifies which system owns each decision.
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Concept</th>
                      <th>Question Answered</th>
                      <th>Primary Owner</th>
                      <th>Typical Artifact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Authentication (AuthN)</strong>
                      </td>
                      <td>Who is the user or workload?</td>
                      <td>Identity Provider (<code>WSO2 IS</code>)</td>
                      <td>OIDC <code>ID Token</code>, IdP session, SAML Assertion</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Delegation</strong>
                      </td>
                      <td>
                        Which APIs may this client call on the user&apos;s
                        behalf?
                      </td>
                      <td>Authorization Server (<code>WSO2 IS</code>)</td>
                      <td>OAuth 2.0 <code>Access Token</code> + <code>scope</code></td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Coarse API AuthZ</strong>
                      </td>
                      <td>
                        Is this app subscribed and carrying the required scope?
                      </td>
                      <td>API Gateway (<code>WSO2 APIM</code>)</td>
                      <td>Subscription tier, scope check, rate-limit counter</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Fine-Grained AuthZ</strong>
                      </td>
                      <td>
                        Does user <code>sub</code> own this account or hold role{" "}
                        <code>approver</code>?
                      </td>
                      <td>Resource Server (Microservice)</td>
                      <td>RBAC / ABAC / ownership check against domain DB</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 1.2 Core Actors & Protocol Comparison */}
            <div id="sec-1-2" className="card">
              <h3>1.2 Core Actors &amp; Protocol Comparison</h3>
              <ul>
                <li>
                  <strong>Identity Provider (IdP) / Authorization Server:</strong>{" "}
                  Authenticates users, manages federation and MFA, and mints
                  signed tokens (e.g., <code>WSO2 IS</code>).
                </li>
                <li>
                  <strong>Client / Relying Party (RP):</strong> The mobile app,
                  SPA, or BFF server requesting identity and calling APIs.
                </li>
                <li>
                  <strong>Resource Server (RS):</strong> The API Gateway and
                  backend microservices protecting user and business data.
                </li>
              </ul>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap" style={{ marginTop: 14 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Protocol</th>
                      <th>Format</th>
                      <th>Primary Job</th>
                      <th>Best Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>OAuth 2.0</strong>
                      </td>
                      <td>JSON / HTTP</td>
                      <td>Delegated API authorization</td>
                      <td>
                        <span className="tag tag--good">APIs &amp; Mobile</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>OpenID Connect (OIDC)</strong>
                      </td>
                      <td>JSON / JWT</td>
                      <td>Authentication &amp; modern SSO over OAuth 2.0</td>
                      <td>
                        <span className="tag tag--good">Web &amp; Mobile SSO</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>SAML 2.0</strong>
                      </td>
                      <td>Signed XML</td>
                      <td>Enterprise browser SSO federation</td>
                      <td>
                        <span className="tag">Enterprise SaaS / Legacy IdP</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>LDAP / SCIM 2.0</strong>
                      </td>
                      <td>Directory / REST JSON</td>
                      <td>User directory lookup &amp; lifecycle provisioning</td>
                      <td>
                        <span className="tag">User Stores &amp; HR Sync</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 2: OAUTH 2.0 GRANT FLOWS
            ====================================================================== */}
        <section id="sec-2" className="section">
          <div className="section__head">
            <div className="section__num">02</div>
            <div>
              <h2>OAuth 2.0 Grant Flows</h2>
              <p className="section__sub">
                Authorization Code + PKCE, Client Credentials for
                service-to-service traffic, refresh token rotation, and Token
                Exchange.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Two Channels, One Rule
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  OAuth 2.0 Channel Separation{" "}
                  <span>· front-channel redirects carry only short-lived codes</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Authorization Code + PKCE</div>
                  <div className="mm-node-desc">
                    browser handles login; direct back-channel exchanges code
                    for tokens
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Front-Channel (Browser / System WebView)
                    </div>
                    <div className="mm-node-desc">
                      sends <code>code_challenge</code> (SHA-256 hash) → receives
                      single-use <code>code</code>
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Back-Channel (Direct TLS POST to <code>/oauth2/token</code>)
                    </div>
                    <div className="mm-node-desc">
                      proves possession of raw <code>code_verifier</code> →
                      receives tokens safely off the URL bar
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Use Authorization Code + PKCE for every human sign-in (web,
                    SPA, and mobile) and Client Credentials for machine-to-machine
                    calls.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Hash first in the browser, reveal the verifier at the
                    token endpoint.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 2.1 Authorization Code + PKCE */}
            <div id="sec-2-1" className="card">
              <h3>2.1 Authorization Code + PKCE Walkthrough</h3>
              <p>
                <strong>PKCE (RFC 7636)</strong> binds the authorization request
                to the token exchange so even if a malicious app intercepts the
                redirect <code>code</code>, it cannot redeem it without the
                original high-entropy <code>code_verifier</code>. OAuth 2.1
                mandates PKCE for both public and confidential clients.
              </p>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap" style={{ marginTop: 12 }}>
                <svg
                  viewBox="0 0 880 264"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="OAuth 2.0 Authorization Code with PKCE sequence diagram"
                >
                  <defs>
                    <marker
                      id="iam-arr"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#006b99" />
                    </marker>
                  </defs>
                  {/* Actors */}
                  <rect
                    x="18"
                    y="10"
                    width="156"
                    height="36"
                    rx="9"
                    fill="#101b24"
                  />
                  <text
                    x="96"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12.5"
                    fill="#fbfaf6"
                  >
                    Client App / BFF
                  </text>
                  <rect
                    x="362"
                    y="10"
                    width="156"
                    height="36"
                    rx="9"
                    fill="#fffefc"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="440"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12.5"
                    fill="#0f2133"
                  >
                    System Browser
                  </text>
                  <rect
                    x="686"
                    y="10"
                    width="176"
                    height="36"
                    rx="9"
                    fill="#006b99"
                  />
                  <text
                    x="774"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12.5"
                    fill="#fcfcf9"
                  >
                    Auth Server (WSO2 IS)
                  </text>

                  {/* Lifelines */}
                  <line
                    x1="96"
                    y1="46"
                    x2="96"
                    y2="254"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="440"
                    y1="46"
                    x2="440"
                    y2="254"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="774"
                    y1="46"
                    x2="774"
                    y2="254"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />

                  {/* Step 1 */}
                  <rect
                    x="14"
                    y="62"
                    width="246"
                    height="30"
                    rx="6"
                    fill="#e1f2f8"
                    stroke="#006b99"
                  />
                  <text
                    x="137"
                    y="81"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10"
                    fill="#0f2133"
                  >
                    1. verifier → S256(verifier) = challenge
                  </text>

                  {/* Step 2 */}
                  <line
                    x1="96"
                    y1="114"
                    x2="766"
                    y2="114"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="440"
                    y="107"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10.5"
                    fill="#0f2133"
                  >
                    2. GET /oauth2/authorize?response_type=code&amp;code_challenge=...&amp;state=...
                  </text>

                  {/* Step 3 */}
                  <rect
                    x="644"
                    y="126"
                    width="224"
                    height="28"
                    rx="6"
                    fill="#fbfaf6"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="756"
                    y="144"
                    textAnchor="middle"
                    fontFamily="Funnel Sans, sans-serif"
                    fontSize="11"
                    fill="#2b4156"
                  >
                    3. User authenticates + MFA + consent
                  </text>

                  {/* Step 4 */}
                  <line
                    x1="774"
                    y1="176"
                    x2="104"
                    y2="176"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="440"
                    y="169"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10.5"
                    fill="#2b4156"
                  >
                    4. 302 Redirect → callback?code=abc123&amp;state=... (verify state)
                  </text>

                  {/* Step 5 */}
                  <line
                    x1="96"
                    y1="210"
                    x2="766"
                    y2="210"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="440"
                    y="203"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10.5"
                    fill="#0f2133"
                  >
                    5. POST /oauth2/token (code + code_verifier + client auth)
                  </text>

                  {/* Step 6 */}
                  <line
                    x1="774"
                    y1="242"
                    x2="104"
                    y2="242"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="440"
                    y="235"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10.5"
                    fill="#006b99"
                  >
                    6. Verify SHA256(verifier) == challenge → access_token + id_token + refresh_token
                  </text>
                </svg>
              </div>
              <div className="diagram-caption">
                Figure 2.1 — Authorization Code + PKCE keeps tokens completely
                off browser history and redirect URLs.
              </div>
            </div>

            {/* 2.2 Grant Selection Matrix */}
            <div id="sec-2-2" className="card">
              <h3>2.2 Grant Selection Matrix &amp; Legacy Retirement</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Grant Type</th>
                      <th>Use Case</th>
                      <th>Status</th>
                      <th>Key Security Rule</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Authorization Code + PKCE</strong>
                      </td>
                      <td>Web apps, SPAs (ideally via BFF), iOS &amp; Android</td>
                      <td>
                        <span className="tag tag--good">Default Standard</span>
                      </td>
                      <td>
                        Always use <code>S256</code> challenge, exact{" "}
                        <code>redirect_uri</code> matching, and CSRF{" "}
                        <code>state</code>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Client Credentials</strong>
                      </td>
                      <td>Backend-to-backend / cron / microservice M2M</td>
                      <td>
                        <span className="tag tag--good">M2M Default</span>
                      </td>
                      <td>
                        No end-user context; prefer <code>private_key_jwt</code>{" "}
                        or mTLS over shared client secrets.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Refresh Token Rotation</strong>
                      </td>
                      <td>Renewing short-lived access tokens seamlessly</td>
                      <td>
                        <span className="tag tag--good">Recommended</span>
                      </td>
                      <td>
                        Issue a new refresh token per use; detect reuse of a
                        prior token and revoke the whole token family.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Token Exchange (RFC 8693)</strong>
                      </td>
                      <td>
                        Downstream microservice delegation with narrower scope
                      </td>
                      <td>
                        <span className="tag tag--good">Zero-Trust Pattern</span>
                      </td>
                      <td>
                        Swap an edge token for a service-scoped token with
                        explicit <code>aud</code> and <code>act</code> claims.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Device Authorization</strong>
                      </td>
                      <td>Smart TVs, kiosks, CLI tools without a browser</td>
                      <td>
                        <span className="tag">Specialized</span>
                      </td>
                      <td>
                        User verifies a short code on a trusted phone/browser.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Implicit / ROPC (Password)</strong>
                      </td>
                      <td>Legacy SPAs and direct username/password posts</td>
                      <td>
                        <span className="tag tag--bad">Deprecated</span>
                      </td>
                      <td>
                        Removed in OAuth 2.1—exposes tokens in URL fragments or
                        bypasses MFA/SSO completely.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 3: OPENID CONNECT (OIDC) & SINGLE SIGN-ON (SSO)
            ====================================================================== */}
        <section id="sec-3" className="section">
          <div className="section__head">
            <div className="section__num">03</div>
            <div>
              <h2>OpenID Connect (OIDC) &amp; Single Sign-On (SSO)</h2>
              <p className="section__sub">
                ID Token vs. Access Token, discovery metadata, how multi-app SSO
                sessions actually work, and coordinated logout.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Two Distinct Sessions Behind SSO
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Single Sign-On{" "}
                  <span>
                    · why logging out of App A does not automatically end App B
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">User Browser</div>
                  <div className="mm-node-desc">
                    holds separate session state for the IdP and for each
                    application
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      IdP SSO Session (<code>commonAuthId</code> cookie in WSO2
                      IS)
                    </div>
                    <div className="mm-node-desc">
                      lets App B complete an OIDC redirect silently without
                      re-prompting for credentials
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Application Sessions (App A Cookie / App B Tokens)
                    </div>
                    <div className="mm-node-desc">
                      live independently until they expire or receive a
                      Back-Channel / Front-Channel Logout signal
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Single Sign-On works via the IdP session cookie; true Single
                    Logout requires ending both the IdP session and downstream
                    app sessions.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;ID Token stays in the client; Access Token travels to
                    the API.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 3.1 ID Token vs Access Token vs UserInfo */}
            <div id="sec-3-1" className="card">
              <h3>3.1 ID Token vs. Access Token vs. UserInfo</h3>
              <p>
                Including <code>scope=openid profile email</code> in an OAuth
                2.0 request activates OIDC. Always pull endpoints and signing
                keys dynamically from{" "}
                <code>/.well-known/openid-configuration</code> rather than
                hardcoding URLs.
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap" style={{ marginTop: 12 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Artifact</th>
                      <th>Audience (<code>aud</code>)</th>
                      <th>Format</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>ID Token</strong>
                      </td>
                      <td>
                        The <code>client_id</code> of the app
                      </td>
                      <td>Always a signed JWT (<code>JWS</code>)</td>
                      <td>
                        Proves who authenticated, when (<code>auth_time</code>),
                        and how (<code>amr</code>/<code>acr</code>). Never send
                        to backend APIs as authorization.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Access Token</strong>
                      </td>
                      <td>API / Resource Server URI</td>
                      <td>JWT or Opaque string</td>
                      <td>
                        Authorizes API calls within granted <code>scope</code>{" "}
                        values; treated as opaque by the client app.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>UserInfo Endpoint</strong>
                      </td>
                      <td>Client (called with Access Token)</td>
                      <td>JSON over HTTPS</td>
                      <td>
                        Fetches fresh profile claims when you want to keep the
                        ID Token small.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3.2 SSO Session Architecture & Logout Flows */}
            <div id="sec-3-2" className="grid-2">
              <div className="card">
                <h3>3.2 Browser Security: BFF Pattern</h3>
                <p>
                  For browser-based SPAs, the{" "}
                  <strong>Backend-for-Frontend (BFF)</strong> pattern keeps
                  OAuth 2.0 tokens completely out of browser{" "}
                  <code>localStorage</code>. The BFF performs the PKCE exchange
                  server-side, stores tokens securely, and issues an{" "}
                  <code>HttpOnly; Secure; SameSite=Lax</code> session cookie to
                  the browser—eliminating token theft via XSS.
                </p>
              </div>
              <div className="callout">
                <div className="callout__label">Coordinated Sign-Out</div>
                <h3>Three OIDC Logout Mechanisms</h3>
                <ul>
                  <li>
                    <strong>RP-Initiated Logout:</strong> App redirects the
                    browser to <code>/oidc/logout</code> with{" "}
                    <code>id_token_hint</code> to clear the IdP session.
                  </li>
                  <li>
                    <strong>Back-Channel Logout (Preferred):</strong> IdP sends
                    direct server-to-server HTTP POST with a signed{" "}
                    <code>logout_token</code> JWT carrying <code>sid</code>.
                  </li>
                  <li>
                    <strong>Front-Channel Logout:</strong> IdP renders hidden
                    browser iframes to clear cookies—fragile under modern
                    third-party cookie blocking.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 4: JWT, JWS, JWE & TOKEN ARCHITECTURE
            ====================================================================== */}
        <section id="sec-4" className="section">
          <div className="section__head">
            <div className="section__num">04</div>
            <div>
              <h2>JWT, JWS, JWE &amp; Token Architecture</h2>
              <p className="section__sub">
                Exact token structure, JWKS verification pipeline, claim
                hygiene, JWT vs. opaque tokens, and when to add JWE encryption.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Signed Glass Envelope vs. Sealed Vault
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Token Formats{" "}
                  <span>
                    · balance low-latency local validation against instant
                    revocation
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Bearer Token Design</div>
                  <div className="mm-node-desc">
                    choose based on confidentiality, edge latency, and
                    revocation requirements
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      JWS (Signed JWT · 3 segments)
                    </div>
                    <div className="mm-node-desc">
                      Base64Url-encoded claims + asymmetric signature — fast
                      local verification via cached JWKS
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      JWE (Encrypted JWT · 5 segments)
                    </div>
                    <div className="mm-node-desc">
                      encrypts payload with AEAD — hides sensitive claims in
                      transit across untrusted hops
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Opaque Token + Phantom Token Pattern
                    </div>
                    <div className="mm-node-desc">
                      random ID on the public internet; gateway exchanges or
                      introspects it into an internal JWT
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Never trust decoded JWT claims until the signature,{" "}
                    <code>alg</code>, <code>iss</code>, <code>aud</code>, and{" "}
                    <code>exp</code> have all been cryptographically verified.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Short TTL makes JWT revocation small; opaque at the
                    edge keeps claims off client devices.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 4.1 JWT Anatomy, Claims & Verification Pipeline */}
            <div id="sec-4-1" className="card">
              <h3>4.1 JWT Anatomy, Claims &amp; Verification Pipeline</h3>
              <p>
                A standard signed JWT (<code>JWS</code>) has three{" "}
                <code>Base64Url</code> segments:{" "}
                <code>header.payload.signature</code>. Because header and
                payload are encoded—not encrypted—avoid placing PII, secrets, or
                internal account numbers inside public client tokens.
              </p>

              <div className="grid-2" style={{ marginTop: 12, marginBottom: 14 }}>
                <div className="callout">
                  <div className="callout__label">Decoded Header + Payload</div>
                  <pre>
                    <code>{`// Header
{ "alg": "RS256", "typ": "at+jwt", "kid": "is-key-2026-04" }

// Payload
{
  "iss": "https://id.bank.example/oauth2/token",
  "sub": "usr_91f4c2a8",
  "aud": "https://api.bank.example/accounts",
  "scope": "accounts:read transfers:write",
  "iat": 1765770000,
  "exp": 1765770300,
  "jti": "tok_7b3e90a1"
}`}</code>
                  </pre>
                </div>
                <div>
                  <h4>Mandatory 6-Step Verification Order</h4>
                  <ol>
                    <li>
                      <strong>Allowlist <code>alg</code>:</strong> Enforce{" "}
                      <code>RS256</code> or <code>ES256</code> in server config;
                      never trust the token header&apos;s <code>alg</code>{" "}
                      blindly (prevents <code>alg: none</code> and{" "}
                      <code>HS256</code> key confusion).
                    </li>
                    <li>
                      <strong>Resolve <code>kid</code> via JWKS:</strong> Look
                      up the matching public key in the IdP&apos;s cached{" "}
                      <code>/oauth2/jwks</code> endpoint.
                    </li>
                    <li>
                      <strong>Verify Signature:</strong> Cryptographically check
                      the signature over <code>header.payload</code>.
                    </li>
                    <li>
                      <strong>Validate <code>iss</code> &amp; <code>aud</code>:</strong>{" "}
                      Confirm exact issuer and that this API is an intended
                      audience.
                    </li>
                    <li>
                      <strong>Validate Time Claims:</strong> Check{" "}
                      <code>exp</code> and <code>nbf</code> with tight clock
                      skew (≤ 30–60s).
                    </li>
                    <li>
                      <strong>Check Scopes &amp; <code>typ</code>:</strong>{" "}
                      Require <code>at+jwt</code> (RFC 9068) so ID tokens cannot
                      be substituted for access tokens.
                    </li>
                  </ol>
                </div>
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <svg
                  viewBox="0 0 880 124"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="JWKS local JWT verification pipeline"
                >
                  <rect
                    x="10"
                    y="24"
                    width="162"
                    height="56"
                    rx="10"
                    fill="#fffefc"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="91"
                    y="48"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10.5"
                    fill="#0f2133"
                  >
                    Bearer JWT
                  </text>
                  <text
                    x="91"
                    y="66"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#586c7d"
                  >
                    kid: is-key-2026-04
                  </text>

                  <line
                    x1="172"
                    y1="52"
                    x2="220"
                    y2="52"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="228"
                    y="16"
                    width="202"
                    height="72"
                    rx="10"
                    fill="#e1f2f8"
                    stroke="#006b99"
                  />
                  <text
                    x="329"
                    y="41"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#0f2133"
                  >
                    Cached JWKS Store
                  </text>
                  <text
                    x="329"
                    y="59"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#2b4156"
                  >
                    GET /oauth2/jwks (TTL ~15m)
                  </text>
                  <text
                    x="329"
                    y="75"
                    textAnchor="middle"
                    fontFamily="Funnel Sans, sans-serif"
                    fontSize="10"
                    fill="#586c7d"
                  >
                    rate-limited refresh on unknown kid
                  </text>

                  <line
                    x1="430"
                    y1="52"
                    x2="478"
                    y2="52"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="486"
                    y="20"
                    width="184"
                    height="64"
                    rx="10"
                    fill="#006b99"
                  />
                  <text
                    x="578"
                    y="46"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#fcfcf9"
                  >
                    Local Verification
                  </text>
                  <text
                    x="578"
                    y="66"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#e1f2f8"
                  >
                    sig + alg + iss + aud + exp
                  </text>

                  <line
                    x1="670"
                    y1="52"
                    x2="714"
                    y2="52"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="722"
                    y="24"
                    width="148"
                    height="56"
                    rx="10"
                    fill="#101b24"
                  />
                  <text
                    x="796"
                    y="48"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#fbfaf6"
                  >
                    Trusted Claims
                  </text>
                  <text
                    x="796"
                    y="66"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#8fd3f7"
                  >
                    sub + scopes → Allow
                  </text>
                </svg>
              </div>
              <div className="diagram-caption">
                Figure 4.1 — Local JWKS verification validates tokens in
                sub-millisecond CPU time without calling the IdP on every API
                request.
              </div>
            </div>

            {/* 4.2 JWT vs Opaque Tokens & JWE */}
            <div id="sec-4-2" className="card">
              <h3>4.2 JWT vs. Opaque Tokens &amp; the Phantom Token Pattern</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Validation Cost</th>
                      <th>Instant Revocation?</th>
                      <th>Payload Visibility</th>
                      <th>When to Choose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Self-Contained JWT (JWS)</strong>
                      </td>
                      <td>Very low (local JWKS)</td>
                      <td>
                        <span className="tag tag--warn">
                          Short TTL / Denylist
                        </span>
                      </td>
                      <td>Readable by client</td>
                      <td>High-throughput APIs with 5–15 min TTLs</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Opaque (Reference) Token</strong>
                      </td>
                      <td>Network hop (RFC 7662 introspection + cache)</td>
                      <td>
                        <span className="tag tag--good">Immediate</span>
                      </td>
                      <td>Zero data exposed</td>
                      <td>Strict revocation or sensitive internal claims</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Phantom Token (Edge Swap)</strong>
                      </td>
                      <td>Edge introspection → local JWT downstream</td>
                      <td>
                        <span className="tag tag--good">
                          Near-Immediate (Gateway)
                        </span>
                      </td>
                      <td>Hidden externally; rich internally</td>
                      <td>
                        Banking &amp; fintech architectures with API Gateway
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>JWE (Encrypted JWT)</strong>
                      </td>
                      <td>Higher (asymmetric unwrap + AEAD decrypt)</td>
                      <td>
                        <span className="tag tag--warn">Short TTL</span>
                      </td>
                      <td>Confidential (encrypted)</td>
                      <td>
                        Regulated payloads crossing intermediary networks
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 5: WSO2 IDENTITY SERVER (IS) ARCHITECTURE
            ====================================================================== */}
        <section id="sec-5" className="section">
          <div className="section__head">
            <div className="section__num">05</div>
            <div>
              <h2>WSO2 Identity Server (IS) Architecture</h2>
              <p className="section__sub">
                Resident vs. federated IdPs, applications/service providers,
                user stores, claim dialects, adaptive MFA, and Key Manager
                duties.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: WSO2 IS as the Identity Hub
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  WSO2 Identity Server{" "}
                  <span>
                    · bridges external/internal user stores to every app and API
                    gateway
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">WSO2 Identity Server</div>
                  <div className="mm-node-desc">
                    Inbound Protocol → Authentication Sequence → Claim Mapping →
                    Token Issuance
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Applications (Service Providers)
                    </div>
                    <div className="mm-node-desc">
                      register OAuth2/OIDC clients, callback URLs, grant types,
                      token TTLs, and requested claims
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      User Stores &amp; Federated IdPs
                    </div>
                    <div className="mm-node-desc">
                      Primary/Secondary JDBC or LDAP/AD stores plus external
                      OIDC/SAML enterprise IdPs
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Claim Dialects &amp; OIDC Scopes
                    </div>
                    <div className="mm-node-desc">
                      maps internal <code>wso2.org/claims/*</code> attributes
                      into standard OIDC claims &amp; custom JWT claims
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Keep user attributes normalized in the local claim dialect
                    once, then expose only the minimum required claims per OIDC
                    scope and application.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Store once in User Store, map once in Claim Dialect,
                    release selectively per Application.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 5.1 Core Building Blocks */}
            <div id="sec-5-1" className="card">
              <h3>
                5.1 Core Building Blocks: Apps, IdPs, User Stores &amp; Claims
              </h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>WSO2 IS Concept</th>
                      <th>Role in Architecture</th>
                      <th>Production Practice</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Resident IdP</strong>
                      </td>
                      <td>
                        IS itself—defines issuer URL, signing keystore, session
                        idle timeout, and password/lockout policies.
                      </td>
                      <td>
                        Pin an explicit external hostname for <code>iss</code>{" "}
                        and rotate signing keys cleanly via JWKS.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Federated IdP / Connections</strong>
                      </td>
                      <td>
                        External identity systems (Azure AD / Entra ID, Google,
                        partner SAML/OIDC IdPs) bridged into IS.
                      </td>
                      <td>
                        Map external claims to local dialect and use JIT
                        provisioning only when local user profiles are needed.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Application (Service Provider)</strong>
                      </td>
                      <td>
                        Represents each mobile app, web portal, or M2M service
                        consuming tokens.
                      </td>
                      <td>
                        Enable only required grants (Code + PKCE or Client
                        Credentials), bind strict callback regexes, and set
                        explicit audience values.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>User Stores (JDBC / LDAP)</strong>
                      </td>
                      <td>
                        Backing repositories for credentials and attributes;
                        supports primary + domain-prefixed secondary stores.
                      </td>
                      <td>
                        Use read-only LDAP for corporate staff and dedicated
                        JDBC stores with strong password hashing for customers.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Claim Dialect &amp; OIDC Scopes</strong>
                      </td>
                      <td>
                        Translates internal attributes (e.g.,{" "}
                        <code>cif_id</code>, <code>kyc_tier</code>) into JWT
                        claims governed by OIDC scopes.
                      </td>
                      <td>
                        Keep JWT payloads compact; include stable identifiers
                        and authorization attributes rather than mutable bulk
                        profiles.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5.2 Adaptive Auth, MFA & Token Issuance */}
            <div id="sec-5-2" className="grid-2">
              <div className="card">
                <h3>5.2 Multi-Step &amp; Adaptive Authentication</h3>
                <p>
                  WSO2 IS supports chained authentication steps and JavaScript
                  conditional scripts so step-up MFA triggers dynamically based
                  on risk context:
                </p>
                <ul>
                  <li>
                    <strong>Step 1:</strong> Identifier-first / password or
                    FIDO2 / WebAuthn passkey.
                  </li>
                  <li>
                    <strong>Step 2 (Conditional):</strong> Trigger{" "}
                    <code>TOTP</code>, push notification, or SMS/Email OTP when
                    device fingerprint, IP reputation, user role, or transaction
                    risk crosses a threshold.
                  </li>
                  <li>
                    <strong>Token Claims:</strong> Reflect completed factors in{" "}
                    <code>amr</code> and assurance level in <code>acr</code> so
                    downstream financial APIs can require strong auth for
                    high-value transfers.
                  </li>
                </ul>
              </div>
              <div className="callout callout--soft">
                <div className="callout__label">Multi-Tenancy &amp; Keystores</div>
                <h3>IS 5.11 / 6.x vs. IS 7.x Organization Model</h3>
                <p>
                  Classic WSO2 IS 5.11 / 6.x partitions isolation via carbon{" "}
                  <code>tenants</code> (<code>/t/&lt;domain&gt;/oauth2/...</code>
                  ), whereas <strong>IS 7.x</strong> introduces first-class{" "}
                  <strong>Organizations</strong> with B2B inheritance and
                  per-organization branding/IdP overrides. Regardless of
                  version, separate your <strong>TLS keystore</strong> from your{" "}
                  <strong>JWT signing keystore</strong> so TLS certificate
                  renewals never invalidate active tokens.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 6: WSO2 API MANAGER (APIM) ARCHITECTURE
            ====================================================================== */}
        <section id="sec-6" className="section">
          <div className="section__head">
            <div className="section__num">06</div>
            <div>
              <h2>WSO2 API Manager (APIM) Architecture</h2>
              <p className="section__sub">
                Control Plane vs. Data Plane separation, Gateway request
                pipeline, throttling, subscriptions, mediation policies, and
                backend JWT propagation.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Control Plane Configures, Data Plane Enforces at
                Wire Speed
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  WSO2 API Manager 4.x{" "}
                  <span>
                    · stateless horizontal Gateways scale independently of admin
                    portals
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">WSO2 APIM Deployment</div>
                  <div className="mm-node-desc">
                    design APIs once in Control Plane → push immutable artifacts
                    to Data Plane Gateways
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Control Plane (Publisher · DevPortal · Key Manager ·
                      Traffic Manager)
                    </div>
                    <div className="mm-node-desc">
                      API lifecycle, OpenAPI specs, app subscriptions, OAuth
                      app registration, and quota rule evaluation
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Data Plane (Synapse Gateway / Envoy APK)
                    </div>
                    <div className="mm-node-desc">
                      terminates edge TLS, checks JWT signature + subscription +
                      scopes + throttle state, runs mediation, forwards to
                      backend
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Keep the Gateway hot path strictly non-blocking: validate
                    tokens locally via cached JWKS and push throttle decisions
                    asynchronously from the Traffic Manager.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Publisher defines, DevPortal subscribes, Traffic
                    Manager counts, Gateway enforces.&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* 6.1 Control Plane vs Data Plane */}
            <div id="sec-6-1" className="card">
              <h3>6.1 Control Plane vs. Data Plane Components</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Plane</th>
                      <th>Core Responsibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>API Publisher</strong>
                      </td>
                      <td>Control</td>
                      <td>
                        Create APIs from OpenAPI/AsyncAPI specs, attach scopes,
                        mediation policies, backend endpoints, and deploy
                        revisions.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Developer Portal</strong>
                      </td>
                      <td>Control</td>
                      <td>
                        Consumer teams register applications, generate OAuth
                        keys via Key Manager, and subscribe to API tiers.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Key Manager</strong>
                      </td>
                      <td>Control</td>
                      <td>
                        Pluggable IdP connector (built-in Resident KM or
                        external <code>WSO2 IS</code> / Keycloak / Okta) for
                        DCR, JWKS, and token revocation events.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Traffic Manager</strong>
                      </td>
                      <td>Control</td>
                      <td>
                        Evaluates distributed rate-limiting policies
                        (subscription, application, resource, IP, custom) and
                        pushes throttle decisions to Gateways over JMS/topics.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>API Gateway</strong>
                      </td>
                      <td>Data</td>
                      <td>
                        Stateless runtime (Synapse engine or Kubernetes APK)
                        handling TLS, JWT verification, scopes, throttling,
                        mediation, and backend routing.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6.2 Gateway Enforcement, Mediation & Backend JWT */}
            <div id="sec-6-2" className="card">
              <h3>6.2 Gateway Enforcement, Mediation &amp; Backend JWT</h3>
              <p>
                Every request entering the WSO2 APIM Gateway passes through an
                ordered handler chain before touching a backend microservice:
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap" style={{ marginTop: 12 }}>
                <svg
                  viewBox="0 0 880 120"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="WSO2 APIM Gateway ordered handler pipeline"
                >
                  <rect
                    x="8"
                    y="24"
                    width="124"
                    height="62"
                    rx="9"
                    fill="#fffefc"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="70"
                    y="49"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="11.5"
                    fill="#0f2133"
                  >
                    1. CORS &amp; TLS
                  </text>
                  <text
                    x="70"
                    y="69"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#586c7d"
                  >
                    Edge hygiene
                  </text>

                  <line
                    x1="132"
                    y1="55"
                    x2="156"
                    y2="55"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="164"
                    y="24"
                    width="150"
                    height="62"
                    rx="9"
                    fill="#e1f2f8"
                    stroke="#006b99"
                  />
                  <text
                    x="239"
                    y="49"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="11.5"
                    fill="#0f2133"
                  >
                    2. Auth &amp; Scopes
                  </text>
                  <text
                    x="239"
                    y="69"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#2b4156"
                  >
                    JWKS + Subscription
                  </text>

                  <line
                    x1="314"
                    y1="55"
                    x2="338"
                    y2="55"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="346"
                    y="24"
                    width="136"
                    height="62"
                    rx="9"
                    fill="#fffefc"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="414"
                    y="49"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="11.5"
                    fill="#0f2133"
                  >
                    3. Throttling
                  </text>
                  <text
                    x="414"
                    y="69"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#586c7d"
                  >
                    App / API / IP quota
                  </text>

                  <line
                    x1="482"
                    y1="55"
                    x2="506"
                    y2="55"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="514"
                    y="24"
                    width="152"
                    height="62"
                    rx="9"
                    fill="#006b99"
                  />
                  <text
                    x="590"
                    y="49"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="11.5"
                    fill="#fcfcf9"
                  >
                    4. Mediation &amp; JWT
                  </text>
                  <text
                    x="590"
                    y="69"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#e1f2f8"
                  >
                    Inject X-JWT-Assertion
                  </text>

                  <line
                    x1="666"
                    y1="55"
                    x2="690"
                    y2="55"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />

                  <rect
                    x="698"
                    y="24"
                    width="172"
                    height="62"
                    rx="9"
                    fill="#101b24"
                  />
                  <text
                    x="784"
                    y="49"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="11.5"
                    fill="#fbfaf6"
                  >
                    5. Backend Service
                  </text>
                  <text
                    x="784"
                    y="69"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.5"
                    fill="#8fd3f7"
                  >
                    mTLS + Domain AuthZ
                  </text>
                </svg>
              </div>
              <div className="diagram-caption">
                Figure 6.1 — WSO2 APIM Gateway enforcement order from edge TLS
                to downstream microservice delivery.
              </div>

              <div className="callout" style={{ marginTop: 14 }}>
                <div className="callout__label">
                  Backend Identity Propagation · X-JWT-Assertion
                </div>
                <h3>Passing Verified Context to Microservices</h3>
                <p>
                  WSO2 APIM can strip the external{" "}
                  <code>Authorization: Bearer</code> header and inject a
                  gateway-signed <code>X-JWT-Assertion</code> header containing
                  the verified end-user claims (<code>sub</code>, application
                  ID, subscription tier, roles). Downstream services must
                  verify the Gateway&apos;s signature on{" "}
                  <code>X-JWT-Assertion</code> (and enforce mTLS or network
                  policies) so clients can never spoof internal headers
                  directly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 7: END-TO-END FLOW: CLIENT -> IS -> APIM -> MICROSERVICES
            ====================================================================== */}
        <section id="sec-7" className="section">
          <div className="section__head">
            <div className="section__num">07</div>
            <div>
              <h2>End-to-End Flow: Client → IS → APIM → Microservices</h2>
              <p className="section__sub">
                Connecting WSO2 IS as the Key Manager for WSO2 APIM, tracing a
                live authenticated request, and layering mTLS, DPoP, and device
                attestation.
              </p>
            </div>
          </div>

          <div className="stack">
            {/* 7.1 WSO2 IS as Key Manager & Request Sequence */}
            <div id="sec-7-1" className="card">
              <h3>7.1 WSO2 IS as Key Manager &amp; Full Request Sequence</h3>
              <p>
                In enterprise deployments, <strong>WSO2 IS</strong> acts as the
                dedicated <strong>Key Manager</strong> registered inside the
                WSO2 APIM Admin Portal (configuring <code>/oauth2/token</code>,{" "}
                <code>/oauth2/revoke</code>, <code>/oauth2/introspect</code>,{" "}
                <code>/api/identity/oauth2/dcr/v1.1/register</code>, and{" "}
                <code>/oauth2/jwks</code>). APIM delegates OAuth app creation
                and token issuance to IS while Gateways validate JWTs locally
                and receive real-time revocation events over a message broker.
              </p>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap" style={{ marginTop: 12 }}>
                <svg
                  viewBox="0 0 880 318"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="End-to-end request lifecycle across Client, WSO2 IS, WSO2 APIM Gateway, and Spring Boot Microservice"
                >
                  {/* 4 Actors */}
                  <rect
                    x="12"
                    y="10"
                    width="150"
                    height="36"
                    rx="9"
                    fill="#101b24"
                  />
                  <text
                    x="87"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#fbfaf6"
                  >
                    Mobile / Web Client
                  </text>

                  <rect
                    x="244"
                    y="10"
                    width="168"
                    height="36"
                    rx="9"
                    fill="#006b99"
                  />
                  <text
                    x="328"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#fcfcf9"
                  >
                    WSO2 IS (Key Manager)
                  </text>

                  <rect
                    x="484"
                    y="10"
                    width="170"
                    height="36"
                    rx="9"
                    fill="#e1f2f8"
                    stroke="#006b99"
                  />
                  <text
                    x="569"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#0f2133"
                  >
                    WSO2 APIM Gateway
                  </text>

                  <rect
                    x="720"
                    y="10"
                    width="148"
                    height="36"
                    rx="9"
                    fill="#fffefc"
                    stroke="#d9e0e5"
                  />
                  <text
                    x="794"
                    y="33"
                    textAnchor="middle"
                    fontFamily="Farro, sans-serif"
                    fontSize="12"
                    fill="#0f2133"
                  >
                    Microservice
                  </text>

                  {/* Lifelines */}
                  <line
                    x1="87"
                    y1="46"
                    x2="87"
                    y2="306"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="328"
                    y1="46"
                    x2="328"
                    y2="306"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="569"
                    y1="46"
                    x2="569"
                    y2="306"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="794"
                    y1="46"
                    x2="794"
                    y2="306"
                    stroke="#d9e0e5"
                    strokeDasharray="4 4"
                  />

                  {/* 1. Login */}
                  <line
                    x1="87"
                    y1="78"
                    x2="320"
                    y2="78"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="206"
                    y="71"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10"
                    fill="#0f2133"
                  >
                    1. OIDC Auth Code + PKCE + MFA
                  </text>

                  {/* 2. Signed JWT */}
                  <line
                    x1="328"
                    y1="108"
                    x2="95"
                    y2="108"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="206"
                    y="101"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10"
                    fill="#006b99"
                  >
                    2. Signed JWT access_token + refresh
                  </text>

                  {/* 3. API Request */}
                  <line
                    x1="87"
                    y1="146"
                    x2="561"
                    y2="146"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="328"
                    y="139"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10"
                    fill="#0f2133"
                  >
                    3. GET /v1/accounts (Authorization: Bearer &lt;JWT&gt; + Device Attestation)
                  </text>

                  {/* 4. Gateway local validation */}
                  <rect
                    x="442"
                    y="158"
                    width="254"
                    height="32"
                    rx="6"
                    fill="#e1f2f8"
                    stroke="#006b99"
                  />
                  <text
                    x="569"
                    y="178"
                    textAnchor="middle"
                    fontFamily="Funnel Sans, sans-serif"
                    fontSize="10.5"
                    fill="#0f2133"
                  >
                    4. Verify IS JWKS + scope + subscription + quota
                  </text>

                  {/* 5. Forward to microservice */}
                  <line
                    x1="569"
                    y1="214"
                    x2="786"
                    y2="214"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="680"
                    y="207"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="9.8"
                    fill="#0f2133"
                  >
                    5. mTLS + X-JWT-Assertion
                  </text>

                  {/* 6. Domain check */}
                  <rect
                    x="698"
                    y="226"
                    width="174"
                    height="32"
                    rx="6"
                    fill="#101b24"
                  />
                  <text
                    x="785"
                    y="246"
                    textAnchor="middle"
                    fontFamily="Funnel Sans, sans-serif"
                    fontSize="10.5"
                    fill="#fbfaf6"
                  >
                    6. Verify sig + owner(sub)
                  </text>

                  {/* 7. Response */}
                  <line
                    x1="794"
                    y1="286"
                    x2="95"
                    y2="286"
                    stroke="#006b99"
                    strokeWidth="1.5"
                    markerEnd="url(#iam-arr)"
                  />
                  <text
                    x="440"
                    y="279"
                    textAnchor="middle"
                    fontFamily="Fira Mono, monospace"
                    fontSize="10"
                    fill="#006b99"
                  >
                    7. 200 OK JSON Response (audit logged with correlation ID + jti)
                  </text>
                </svg>
              </div>
              <div className="diagram-caption">
                Figure 7.1 — End-to-end banking API request: WSO2 IS mints
                identity, WSO2 APIM validates at the edge, and the microservice
                verifies gateway trust and resource ownership.
              </div>
            </div>

            {/* 7.2 Sender-Constrained Tokens, mTLS & Device Attestation */}
            <div id="sec-7-2" className="grid-2">
              <div className="card">
                <h3>7.2 Sender-Constrained Tokens (mTLS &amp; DPoP)</h3>
                <p>
                  Standard Bearer tokens work for whoever possesses the string.
                  High-assurance financial APIs bind tokens to a cryptographic
                  client key via the JWT <code>cnf</code> (confirmation) claim:
                </p>
                <ul>
                  <li>
                    <strong>OAuth 2.0 mTLS (RFC 8705):</strong> Binds the access
                    token to the client&apos;s X.509 certificate thumbprint (
                    <code>cnf.x5t#S256</code>)—ideal for open banking and B2B
                    partners.
                  </li>
                  <li>
                    <strong>DPoP (RFC 9449):</strong> Client generates an
                    ephemeral key pair and signs a per-request proof JWT (
                    <code>DPoP</code> header) tied to HTTP method, URL, and
                    token hash—ideal for mobile apps and SPAs.
                  </li>
                </ul>
              </div>
              <div className="callout">
                <div className="callout__label">
                  Mobile Edge Hardening · App Integrity
                </div>
                <h3>Layering Device Attestation Before the Gateway</h3>
                <p>
                  User tokens prove <em>who</em> is calling, while{" "}
                  <strong>Device Attestation</strong> (Apple{" "}
                  <code>App Attest</code> / Google <code>Play Integrity</code>
                  ) proves the request comes from an untampered, genuine binary
                  on a real device. Verify attestation tokens at the API Gateway
                  or dedicated security service before issuing sensitive tokens
                  or permitting high-risk transactions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================================
            SECTION 8: PRODUCTION QUICK-PICK DEFAULTS
            ====================================================================== */}
        <section id="sec-8" className="section">
          <div className="section__head">
            <div className="section__num">08</div>
            <div>
              <h2>Production Quick-Pick Defaults</h2>
              <p className="section__sub">
                Battle-tested baseline settings for OAuth 2.0, OIDC, JWTs, WSO2
                IS, and WSO2 APIM.
              </p>
            </div>
          </div>

          <div className="scroll-hint">← Swipe to scroll →</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Decision</th>
                    <th>Recommended Default</th>
                    <th>Avoid</th>
                    <th>Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Human Login Flow</strong>
                    </td>
                    <td>
                      <code>Auth Code + PKCE (S256)</code>
                    </td>
                    <td>Implicit, ROPC</td>
                    <td>
                      Keeps tokens off browser URLs and supports MFA / SSO /
                      passkeys cleanly.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Service-to-Service</strong>
                    </td>
                    <td>
                      <code>Client Credentials</code> + mTLS /{" "}
                      <code>private_key_jwt</code>
                    </td>
                    <td>Static long-lived API keys</td>
                    <td>Short-lived scoped tokens with auditable client IDs.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>JWT Signing Algorithm</strong>
                    </td>
                    <td>
                      <code>RS256</code> or <code>ES256</code> (asymmetric JWKS)
                    </td>
                    <td>
                      <code>HS256</code> across services, <code>alg: none</code>
                    </td>
                    <td>
                      Public keys can be shared safely without granting services
                      minting power.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Access Token TTL</strong>
                    </td>
                    <td className="num">
                      <code>5–15 min</code>
                    </td>
                    <td className="num">24h+ stateless JWTs</td>
                    <td>
                      Limits blast radius and keeps revocation windows narrow.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Refresh Token Policy</strong>
                    </td>
                    <td>
                      Rotating single-use + reuse detection (<code>7–30d</code>{" "}
                      idle)
                    </td>
                    <td>Non-rotating eternal refresh tokens</td>
                    <td>
                      Detects stolen refresh token replay and terminates the
                      session family.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>SPA Token Handling</strong>
                    </td>
                    <td>
                      <code>BFF</code> + <code>HttpOnly; Secure; SameSite</code>{" "}
                      cookie
                    </td>
                    <td>
                      Tokens in <code>localStorage</code>
                    </td>
                    <td>Prevents XSS scripts from exfiltrating bearer tokens.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>JWKS Key Rotation</strong>
                    </td>
                    <td>
                      Publish new <code>kid</code> → wait cache TTL → switch
                      signer → retire old key
                    </td>
                    <td>In-place overwrite of active signing key</td>
                    <td>Zero-downtime rotation without invalidating sessions.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Gateway → Backend Trust</strong>
                    </td>
                    <td>
                      <code>mTLS</code> + signed <code>X-JWT-Assertion</code>
                    </td>
                  <td>Plain unsigned user-ID headers</td>
                  <td>
                    Enforces defense-in-depth inside the service mesh or VPC.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ======================================================================
            SECTION 9: PRODUCTION SECURITY CHECKLIST
            ====================================================================== */}
        <section id="sec-9" className="section">
          <div className="section__head">
            <div className="section__num">09</div>
            <div>
              <h2>Production Security Checklist</h2>
              <p className="section__sub">
                Key engineering guardrails that keep identity and API gateway
                architectures resilient in production.
              </p>
            </div>
          </div>

          <div className="checklist-panel">
            <h3>Essential Implementation Guardrails</h3>
            <ul className="checklist-panel__grid">
              <li>
                <strong>
                  1. Enforce strict alg, iss, aud, and typ checks on every JWT
                </strong>
                Pin allowed asymmetric algorithms (<code>RS256</code> /{" "}
                <code>ES256</code>), verify exact issuer and audience, and
                reject ID tokens sent to API endpoints.
              </li>
              <li>
                <strong>
                  2. Require PKCE (S256) and exact redirect URI matching
                </strong>
                Avoid wildcard redirect URIs in WSO2 IS applications and verify
                the CSRF <code>state</code> parameter on every callback.
              </li>
              <li>
                <strong>
                  3. Keep PII and secrets out of public JWS payloads
                </strong>
                Standard JWTs are Base64Url-encoded, not encrypted. Store opaque
                IDs in claims or adopt the Phantom Token / <code>JWE</code>{" "}
                pattern for sensitive data.
              </li>
              <li>
                <strong>
                  4. Enforce resource ownership inside each microservice
                </strong>
                Gateway scope checks prove the client may call{" "}
                <code>/accounts</code>; the microservice must still verify that{" "}
                <code>sub</code> is authorized to access the specific account ID
                (preventing IDOR).
              </li>
              <li>
                <strong>
                  5. Authenticate the Gateway-to-Backend hop with mTLS
                </strong>
                Never trust unverified forwarded headers. Require mTLS and
                cryptographically validate <code>X-JWT-Assertion</code>{" "}
                signatures from WSO2 APIM.
              </li>
              <li>
                <strong>
                  6. Separate TLS keystores from JWT signing keystores
                </strong>
                Isolating keystores in WSO2 IS and APIM ensures routine TLS
                renewals never disrupt active tokens or JWKS caches.
              </li>
              <li>
                <strong>
                  7. Wire real-time revocation and Back-Channel Logout
                </strong>
                Publish token revocation events from WSO2 IS to APIM Gateways
                and invalidate local sessions when users sign out or reset
                passwords.
              </li>
              <li>
                <strong>
                  8. Use granular scopes and environment-isolated Key Managers
                </strong>
                Keep dev, UAT, and production issuers and signing keys strictly
                separate, and scope tokens narrowly (e.g.,{" "}
                <code>accounts:read</code> vs. <code>transfers:write</code>).
              </li>
            </ul>
          </div>
        </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          topic="Identity & API security"
          lead="An API has to know who is calling, what the app may do, and whether the data is theirs. Each question needs its own answer."
          basics={{
            goalsTitle: "The questions it answers",
            goals: [
              ["Authentication", "Who are you?"],
              ["Federation", "Who vouches for you?"],
              ["Delegation", "What may this app do for you?"],
              ["Authorization", "Are you allowed to do this, to this record?"],
            ],
            ideasTitle: "The ideas behind it",
            ideas: [
              {
                icon: "cookie",
                name: "Session",
                text: "You sign in once. The server remembers you and gives your browser a cookie.",
                but: "every app still needs its own password for you.",
              },
              {
                icon: "provider",
                name: "Single sign-on",
                text: "Apps send you to one identity provider and trust its signed answer.",
                but: "the app still can't call an API for you.",
              },
              {
                icon: "token",
                name: "Access token",
                text: "A signed, short-lived pass. It lets an app call an API for you, within set scopes.",
                but: "it names actions, not which records are yours.",
              },
              {
                icon: "badge",
                name: "Ownership check",
                text: "The service that holds the data compares the record's owner with you.",
                but: "every endpoint has to do it, every time.",
              },
            ],
          }}
          parts={[
            {
              name: "Sign-in",
              text: "You prove who you are once, at one trusted place, and other apps can reuse that session. The app never sees your password.",
              from: ["you", "You"],
              to: ["provider", "Identity Provider"],
              way: "to",
              sent: ["passkey", "passkey or password"],
              practice: {
                idea: "Use the code flow with PKCE in every app",
                why: "A stolen code is useless without the verifier, and only your app has that.",
                names: "response_type=code, code_challenge_method=S256",
              },
              pitfall: {
                idea: "Asking for the password in your own app",
                why: "Your app can now leak it, and passkeys, MFA and single sign-on stop working. Redirect to the provider.",
                names: "grant_type=password",
              },
              real: {
                title: "Inside the sign-in",
                lines: [
                  {
                    code: ["response_type   ", "code"],
                    means: "Asks for a one-time code, so no token lands in the URL.",
                  },
                  {
                    code: ["code_challenge  ", "R6gnYZtw9abrXGWlLwAkvpYsQH1m0wmOWoDavtwLBiY"],
                    means: "Sent now: the SHA-256 of the verifier.",
                  },
                  {
                    code: ["code_verifier   ", "8Sl9zZgCQDLrqJ5u__60rbSVhKDRLnv9KHt-WwuCs8k"],
                    means: "Sent later with the code. The provider hashes it to compare.",
                  },
                ],
              },
            },
            {
              name: "Access token",
              text: "The app swaps the sign-in code for a signed token. It says who you are, which API it is for, what is allowed and when it expires.",
              from: ["provider", "Identity Provider"],
              to: ["app", "App"],
              way: "to",
              sent: ["token", "access token"],
              practice: {
                idea: "Let access tokens expire in 5–15 minutes",
                why: "A signed token is hard to cancel, so a short life limits a thief. Renew with a refresh token that changes on each use.",
                names: "expires_in=600, refresh token rotation",
              },
              pitfall: {
                idea: "Keeping tokens in localStorage",
                why: "One injected script can read them and send them away. Keep them on your server and give the browser a cookie.",
                names: "BFF, Set-Cookie: HttpOnly; Secure; SameSite=Lax",
              },
              real: {
                title: "Inside the token",
                lines: [
                  {
                    code: ["iss  ", "https://id.northbank.test"],
                    means: "Who signed you in.",
                  },
                  {
                    code: ["sub  ", "user-1842"],
                    means: "Which user you are.",
                  },
                  {
                    code: ["iat  ", "1797397200"],
                    means: "When it was issued, in seconds since 1970.",
                  },
                  {
                    code: ["exp  ", "1797397800"],
                    means: "600 seconds later, it stops working.",
                  },
                ],
              },
            },
            {
              name: "Gateway check",
              text: "The gateway checks the signature with the provider's public key, without calling the provider each time. Then it checks expiry, audience, scope and limits.",
              from: ["app", "App"],
              to: ["gateway", "Gateway"],
              way: "to",
              sent: ["gateway", "request + token"],
              practice: {
                idea: "Check who the token is for, not only its signature",
                why: "A token made for another API is validly signed too. Without the aud check, yours would accept it.",
                names: "iss, aud, exp, then scope",
              },
              pitfall: {
                idea: "Trusting the alg written in the token",
                why: "An attacker can set it to none, or sign with your public key as an HS256 secret. Fix it in your config.",
                names: "algorithms: [\"RS256\"]",
              },
              real: {
                title: "What the gateway reads from the token",
                lines: [
                  {
                    code: ["kid    ", "northbank-2026-12"],
                    means: "Which public key to check the signature with.",
                  },
                  {
                    code: ["aud    ", "accounts-api"],
                    means: "Must be this API's own name.",
                  },
                  {
                    code: ["scope  ", "accounts:read"],
                    means: "Enough for GET, not for POST or DELETE.",
                  },
                ],
              },
            },
            {
              name: "Ownership check",
              text: "The gateway passes your identity on, signed. The service checks that signature, then checks that this record is really yours.",
              from: ["gateway", "Gateway"],
              to: ["service", "Service"],
              way: "to",
              sent: ["badge", "signed identity"],
              practice: {
                idea: "Put the owner in the query itself",
                why: "Nobody can forget the check, and someone else's record simply isn't found.",
                names: "WHERE id = :id AND owner = :sub",
              },
              pitfall: {
                idea: "Stopping at the scope check",
                why: "accounts:read lets you read accounts, not everyone's. Change 42 to 43 in the URL and you see a stranger's.",
                names: "BOLA / IDOR, first on the OWASP API Top 10",
              },
              real: {
                title: "What the service compares",
                lines: [
                  {
                    code: ["X-JWT-Assertion  sub    ", "user-1842"],
                    means: "Who is asking, signed by the gateway.",
                  },
                  {
                    code: ["/accounts/42     owner  ", "user-1842"],
                    means: "Who the record belongs to. If they differ, answer 404.",
                  },
                ],
              },
            },
          ]}
          changes={[
            {
              job: "Proving it's you",
              before: "Password + SMS code",
              now: "Passkey",
              why: "It only works on the real site, so a fake one gets nothing.",
            },
            {
              job: "Giving an app access",
              before: "Sharing your password",
              now: "OAuth 2.0 scopes",
              why: "The app gets limited access, and you can take it back.",
            },
            {
              job: "Signing in to an app",
              before: "Implicit flow",
              now: "Authorization Code + PKCE",
              why: "Tokens no longer show up in the URL.",
            },
            {
              job: "Single sign-on",
              before: "SAML 2.0 (XML)",
              now: "OpenID Connect (JSON)",
              why: "Easier for mobile and web apps. SAML still runs in many companies.",
            },
            {
              job: "Keeping browser tokens",
              before: "localStorage",
              now: "BFF + HttpOnly cookie",
              why: "Page scripts can't read the token.",
            },
            {
              job: "Calls between services",
              before: "Trusted once inside",
              now: "mTLS + signed identity",
              why: "One broken service no longer opens the rest.",
            },
          ]}
          compare={{
            title: "What each token is for",
            head: [
              "Token",
              "In plain words",
              "Who reads it",
              "Send to an API",
              "How long it lives",
              "Good to know",
            ],
            rows: [
              [
                "ID Token",
                "Who signed in, when and how",
                "The app",
                "No",
                "Short",
                "Always a JWT. aud is the app's client_id",
              ],
              [
                "Access Token",
                "What the app may do",
                "The API",
                "Yes",
                "5–15 min",
                "JWT or opaque. aud is the API",
              ],
              [
                "Refresh Token",
                "Gets a new access token",
                "Identity Provider",
                "No",
                "7–30 days idle",
                "Use once, then replace. Reuse means theft",
              ],
              [
                "SSO session",
                "Keeps you signed in across apps",
                "Identity Provider",
                "No",
                "Until sign-out or timeout",
                "Signing out of one app does not end it",
              ],
              [
                "X-JWT-Assertion",
                "Your identity, past the gateway",
                "The service",
                "Inside only",
                "Set by the gateway",
                "Signed by the gateway, so verify it",
              ],
            ],
          }}
          lists={[
            {
              title: "Words you will meet",
              rows: [
                ["Claim", "One fact in a token, like your user ID."],
                ["Scope", "An action the app may do, like accounts:read."],
                ["Audience", "The API a token is meant for (aud)."],
                ["Bearer", "Whoever holds the token can use it."],
                ["JWKS", "Where the provider publishes its public keys."],
              ],
            },
            {
              title: "Easy to mix up",
              rows: [
                ["OAuth 2.0", "Lets an app call APIs. It is not sign-in."],
                ["OpenID Connect", "Adds sign-in on top of OAuth 2.0."],
                ["SAML 2.0", "Enterprise sign-in, in XML."],
                ["JWS", "Signed, but anyone can read it."],
                ["JWE", "Encrypted, so the claims are hidden."],
              ],
            },
            {
              title: "Check a JWT, in order",
              ordered: true,
              rows: [
                ["alg", "On your own allowlist"],
                ["kid", "Find the key in JWKS"],
                ["Signature", "Valid for that key"],
                ["iss, aud", "Right issuer, meant for you"],
                ["exp, nbf", "Within 30–60s of clock skew"],
                ["scope, typ", "Allowed, and at+jwt"],
              ],
            },
          ]}
          never={[
            "Send an ID Token to an API",
            "Put personal data or secrets in a signed JWT",
            "Allow wildcard redirect URIs",
            "Trust a user ID sent in a plain header",
          ]}
          takeaway="Signing in proves who you are. A token says what an app may do for you. Only the service that owns the data can say which records are yours."
        />
      </main>
    </>
  );
}
