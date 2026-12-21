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
              A reference for engineers who build sign-in and protect APIs. It
              follows one request from the user to the service, and shows what
              to configure in WSO2 Identity Server and API Manager.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />~
                {getHandbookBySlug("identity-api-security")?.readingTimeMinutes}{" "}
                min read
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
                  <span>01</span> Identity, federation &amp; trust boundaries
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> OAuth 2.0 grant flows
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> OpenID Connect (OIDC) &amp; single sign-on
                  (SSO)
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> JWT, JWS, JWE &amp; token architecture
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> WSO2 Identity Server (IS) architecture
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> WSO2 API Manager (APIM) architecture
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> End-to-end flow: client → IS → APIM →
                  microservices
                </a>
              </li>
              <li>
                <a href="#sec-8">
                  <span>08</span> Production defaults
                </a>
              </li>
              <li>
                <a href="#sec-9">
                  <span>09</span> Production security checklist
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <TopicRoadmap
          lead="Topics run top to bottom in the order to learn them. Each box links to the section that explains it."
          stages={[
            {
              name: "Core ideas",
              stops: [
                {
                  name: "Three questions",
                  at: "sec-1-1",
                  left: {
                    title: "Who is involved",
                    topics: [
                      ["Identity provider", "sec-1-2"],
                      ["Client", "sec-1-2"],
                      ["Resource server", "sec-1-2"],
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
                      ["Authorization code + PKCE", "sec-2-2"],
                      ["Client credentials", "sec-2-2"],
                      ["Refresh token", "sec-2-2"],
                      ["Token exchange", "sec-2-2", "later"],
                      ["Device authorization", "sec-2-2", "later"],
                      ["Implicit", "sec-2-2", "old"],
                      ["Password grant", "sec-2-2", "old"],
                    ],
                  },
                },
                {
                  name: "Authorization code + PKCE",
                  at: "sec-2-1",
                  right: {
                    topics: [
                      ["code_verifier", "sec-2-1"],
                      ["code_challenge", "sec-2-1"],
                      ["state", "sec-2-1"],
                      ["Exact redirect_uri", "sec-2-2"],
                    ],
                  },
                },
                {
                  name: "OpenID Connect",
                  at: "sec-3-1",
                  left: {
                    topics: [
                      ["ID token", "sec-3-1"],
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
                      ["Back-channel logout", "sec-3-2"],
                      ["RP-initiated logout", "sec-3-2"],
                      ["Front-channel logout", "sec-3-2", "old"],
                    ],
                  },
                },
              ],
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
                    ordered: true,
                    topics: [
                      ["alg allowlist", "sec-4-1"],
                      ["kid and JWKS", "sec-4-1"],
                      ["Signature", "sec-4-1"],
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
                      ["Phantom token", "sec-4-2", "later"],
                      ["JWE", "sec-4-2", "later"],
                    ],
                  },
                },
                {
                  name: "Token lifetime",
                  at: "sec-8",
                  left: {
                    topics: [
                      ["5 to 15 minute access tokens", "sec-8"],
                      ["Refresh token rotation", "sec-2-2"],
                      ["JWKS key rotation", "sec-8"],
                    ],
                  },
                },
              ],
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
                      ["Throttling", "sec-6-2"],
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
                      ["mTLS between services", "sec-7-1"],
                      ["Ownership check", "sec-7-1"],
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
                      ["Device attestation", "sec-7-2", "later"],
                    ],
                  },
                },
                {
                  name: "Defaults and checklist",
                  at: "sec-8",
                  right: {
                    topics: [
                      ["Production defaults", "sec-8"],
                      ["Security checklist", "sec-9"],
                    ],
                  },
                },
              ],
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
                <h2>Identity, federation &amp; trust boundaries</h2>
                <p className="section__sub">
                  Signing in, letting an app act for you and checking who owns
                  the data are three separate decisions. Each one belongs to a
                  different system.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Three questions every request answers
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Access control{" "}
                    <span>
                      · never blend identity proof with permission rules
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Incoming API request</div>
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
                        &quot;Who are you?&quot; — verified via password,
                        passkey, OTP, or mTLS certificate
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Delegation (OAuth 2.0 scopes)
                      </div>
                      <div className="mm-node-desc">
                        &quot;What may this client app do on your behalf?&quot;
                        — bounded by scopes &amp; audience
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
                      OAuth 2.0 is a delegated authorization framework. OpenID
                      Connect adds the standardized user authentication layer on
                      top.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;The ID token says who logged in. The access token
                      says which API scopes were granted.&quot;
                    </div>
                  </div>
                </div>
              </div>

              {/* 1.1 AuthN vs AuthZ vs Delegation */}
              <div id="sec-1-1" className="card">
                <h3>1.1 Authentication vs. authorization vs. delegation</h3>
                <p>
                  A common mistake is treating a valid login token as permission
                  to do anything. Separating these three concepts clarifies
                  which system owns each decision.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Concept</th>
                        <th>Question answered</th>
                        <th>Primary owner</th>
                        <th>Typical artifact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Authentication (AuthN)</strong>
                        </td>
                        <td>Who is the user or workload?</td>
                        <td>
                          Identity Provider (<code>WSO2 IS</code>)
                        </td>
                        <td>
                          OIDC <code>ID Token</code>, IdP session, SAML
                          Assertion
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Delegation</strong>
                        </td>
                        <td>
                          Which APIs may this client call on the user&apos;s
                          behalf?
                        </td>
                        <td>
                          Authorization Server (<code>WSO2 IS</code>)
                        </td>
                        <td>
                          OAuth 2.0 <code>Access Token</code> +{" "}
                          <code>scope</code>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Coarse API AuthZ</strong>
                        </td>
                        <td>
                          Is this app subscribed and carrying the required
                          scope?
                        </td>
                        <td>
                          API Gateway (<code>WSO2 APIM</code>)
                        </td>
                        <td>
                          Subscription tier, scope check, rate-limit counter
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Fine-Grained AuthZ</strong>
                        </td>
                        <td>
                          Does user <code>sub</code> own this account or hold
                          role <code>approver</code>?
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
                <h3>1.2 Core actors &amp; protocol comparison</h3>
                <ul>
                  <li>
                    <strong>
                      Identity provider (IdP) / authorization server:
                    </strong>{" "}
                    Authenticates users, manages federation and MFA, and mints
                    signed tokens (e.g., <code>WSO2 IS</code>).
                  </li>
                  <li>
                    <strong>Client / relying party (RP):</strong> The mobile
                    app, SPA, or BFF server requesting identity and calling
                    APIs.
                  </li>
                  <li>
                    <strong>Resource server (RS):</strong> The API Gateway and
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
                        <th>Primary job</th>
                        <th>Best fit</th>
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
                          <span className="tag tag--good">
                            APIs &amp; mobile
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>OpenID Connect (OIDC)</strong>
                        </td>
                        <td>JSON / JWT</td>
                        <td>Authentication &amp; modern SSO over OAuth 2.0</td>
                        <td>
                          <span className="tag tag--good">
                            Web &amp; mobile SSO
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>SAML 2.0</strong>
                        </td>
                        <td>Signed XML</td>
                        <td>Enterprise browser SSO federation</td>
                        <td>
                          <span className="tag">
                            Enterprise SaaS / legacy IdP
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>LDAP / SCIM 2.0</strong>
                        </td>
                        <td>Directory / REST JSON</td>
                        <td>
                          User directory lookup &amp; lifecycle provisioning
                        </td>
                        <td>
                          <span className="tag">User stores &amp; HR sync</span>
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
                <h2>OAuth 2.0 grant flows</h2>
                <p className="section__sub">
                  Each OAuth 2.0 grant fits one kind of client. Use the code
                  flow with PKCE for apps with users and client credentials for
                  services, and retire the rest.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Two channels, one rule</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    OAuth 2.0 channel separation{" "}
                    <span>
                      · front-channel redirects carry only short-lived codes
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Authorization code + PKCE
                    </div>
                    <div className="mm-node-desc">
                      the browser handles login, and a direct back-channel call
                      exchanges the code for tokens
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Front-channel (browser / system WebView)
                      </div>
                      <div className="mm-node-desc">
                        sends <code>code_challenge</code> (SHA-256 hash) →
                        receives single-use <code>code</code>
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Back-channel (direct TLS POST to{" "}
                        <code>/oauth2/token</code>)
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
                      Use authorization code + PKCE for every human sign-in
                      (web, SPA, and mobile) and client credentials for
                      machine-to-machine calls.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Hash first in the browser, reveal the verifier at
                      the token endpoint.&quot;
                    </div>
                  </div>
                </div>
              </div>

              {/* 2.1 Authorization Code + PKCE */}
              <div id="sec-2-1" className="card">
                <h3>2.1 Authorization code + PKCE walkthrough</h3>
                <p>
                  <strong>PKCE</strong> (Proof Key for Code Exchange, RFC 7636)
                  binds the authorization request to the token exchange. If a
                  malicious app intercepts the redirect <code>code</code>, it
                  cannot redeem it without the original high-entropy{" "}
                  <code>code_verifier</code>. RFC 9700 and the OAuth 2.1 draft
                  require PKCE for both public and confidential clients.
                </p>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap" style={{ marginTop: 12 }}>
                  <svg
                    viewBox="0 0 880 314"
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
                      y2="304"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="440"
                      y1="46"
                      x2="440"
                      y2="304"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="774"
                      y1="46"
                      x2="774"
                      y2="304"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />

                    {/* Step 1 */}
                    <rect
                      x="14"
                      y="60"
                      width="298"
                      height="28"
                      rx="6"
                      fill="#e1f2f8"
                      stroke="#006b99"
                    />
                    <text
                      x="163"
                      y="78"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.8"
                      fill="#0f2133"
                    >
                      1. challenge = BASE64URL(SHA256(verifier))
                    </text>

                    {/* Step 2a & 2b (front-channel via System Browser) */}
                    <line
                      x1="96"
                      y1="110"
                      x2="432"
                      y2="110"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="264"
                      y="103"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.8"
                      fill="#0f2133"
                    >
                      2a. Open /oauth2/authorize
                    </text>
                    <line
                      x1="440"
                      y1="132"
                      x2="766"
                      y2="132"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="603"
                      y="125"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.2"
                      fill="#0f2133"
                    >
                      2b. response_type=code&amp;scope=openid&amp;...&amp;S256
                    </text>

                    {/* Step 3 */}
                    <rect
                      x="644"
                      y="144"
                      width="224"
                      height="26"
                      rx="6"
                      fill="#fbfaf6"
                      stroke="#d9e0e5"
                    />
                    <text
                      x="756"
                      y="161"
                      textAnchor="middle"
                      fontFamily="Funnel Sans, sans-serif"
                      fontSize="10.8"
                      fill="#2b4156"
                    >
                      3. User signs in + MFA + consent
                    </text>

                    {/* Step 4a & 4b (front-channel redirect via System Browser) */}
                    <line
                      x1="774"
                      y1="192"
                      x2="448"
                      y2="192"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="611"
                      y="185"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.6"
                      fill="#2b4156"
                    >
                      4a. 302 callback?code=abc123&amp;state=...
                    </text>
                    <line
                      x1="440"
                      y1="214"
                      x2="104"
                      y2="214"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="272"
                      y="207"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.6"
                      fill="#2b4156"
                    >
                      4b. Deliver code + verify state
                    </text>

                    {/* Step 5 (direct back-channel) */}
                    <line
                      x1="96"
                      y1="252"
                      x2="766"
                      y2="252"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="440"
                      y="245"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="10"
                      fill="#0f2133"
                    >
                      5. Back-channel POST /oauth2/token (code + code_verifier +
                      client auth)
                    </text>

                    {/* Step 6 (direct back-channel) */}
                    <line
                      x1="774"
                      y1="286"
                      x2="104"
                      y2="286"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="440"
                      y="279"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.8"
                      fill="#006b99"
                    >
                      6. Verify BASE64URL(SHA256(verifier)) == challenge →
                      access_token, id_token, refresh_token
                    </text>
                  </svg>
                </div>
                <div className="diagram-caption">
                  Figure 2.1. Front-channel redirects run through the system
                  browser with code_challenge_method=S256, while the
                  back-channel token exchange keeps tokens out of browser URLs
                  and history.
                </div>
              </div>

              {/* 2.2 Grant Selection Matrix */}
              <div id="sec-2-2" className="card">
                <h3>2.2 Choosing a grant &amp; retiring old ones</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Grant type</th>
                        <th>Use case</th>
                        <th>Status</th>
                        <th>Key security rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Authorization Code + PKCE</strong>
                        </td>
                        <td>
                          Web apps, SPAs (ideally via BFF), iOS &amp; Android
                        </td>
                        <td>
                          <span className="tag tag--good">
                            Default standard
                          </span>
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
                          <span className="tag tag--good">M2M default</span>
                        </td>
                        <td>
                          No end-user context. Prefer{" "}
                          <code>private_key_jwt</code> or mTLS over shared
                          client secrets.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Refresh Token Rotation</strong>
                        </td>
                        <td>
                          Getting a new access token without signing in again
                        </td>
                        <td>
                          <span className="tag tag--good">Recommended</span>
                        </td>
                        <td>
                          Issue a new refresh token per use. Detect reuse of a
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
                          <span className="tag tag--good">
                            Zero-trust pattern
                          </span>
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
                          User verifies a short code on a trusted phone or
                          browser.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Implicit and ROPC (password)</strong>
                        </td>
                        <td>
                          Legacy SPAs and direct username and password posts
                        </td>
                        <td>
                          <span className="tag tag--bad">Deprecated</span>
                        </td>
                        <td>
                          Deprecated by RFC 9700 and removed in the OAuth 2.1
                          draft. Exposes tokens in URL fragments or bypasses MFA
                          and SSO.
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
                <h2>OpenID Connect (OIDC) &amp; single sign-on (SSO)</h2>
                <p className="section__sub">
                  OpenID Connect adds sign-in on top of OAuth 2.0. One session
                  at the identity provider lets a user into several apps, and
                  signing out has to reach all of them.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Two distinct sessions behind SSO</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Single sign-on{" "}
                    <span>
                      · why logging out of App A does not automatically end App
                      B
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">User browser</div>
                    <div className="mm-node-desc">
                      holds separate session state for the IdP and for each
                      application
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        IdP SSO session (<code>commonAuthId</code> cookie in
                        WSO2 IS)
                      </div>
                      <div className="mm-node-desc">
                        lets App B complete an OIDC redirect silently without
                        re-prompting for credentials
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Application sessions (App A cookie / App B tokens)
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
                      Single sign-on works through the IdP session cookie. Full
                      single logout has to end both the IdP session and every
                      app session.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;The ID token stays in the client. The access token
                      travels to the API.&quot;
                    </div>
                  </div>
                </div>
              </div>

              {/* 3.1 ID Token vs access token vs UserInfo */}
              <div id="sec-3-1" className="card">
                <h3>3.1 ID token vs. access token vs. UserInfo</h3>
                <p>
                  Adding <code>scope=openid</code> to an OAuth 2.0 request
                  activates OIDC (optional scopes such as <code>profile</code>{" "}
                  and <code>email</code> request extra claims). Always pull
                  endpoints and signing keys dynamically from{" "}
                  <code>&lt;issuer&gt;/.well-known/openid-configuration</code>{" "}
                  (for WSO2 IS,{" "}
                  <code>/oauth2/token/.well-known/openid-configuration</code>)
                  instead of hardcoding URLs.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginTop: 12 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Artifact</th>
                        <th>
                          Target or audience (<code>aud</code>)
                        </th>
                        <th>Format</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>ID token</strong>
                        </td>
                        <td>
                          The <code>client_id</code> of the app
                        </td>
                        <td>
                          Signed JWT (<code>JWS</code>), optionally encrypted as{" "}
                          <code>JWE</code>
                        </td>
                        <td>
                          Proves who authenticated, when (<code>auth_time</code>
                          ), and how (<code>amr</code> and <code>acr</code>).
                          Never send it to backend APIs for authorization.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Access token</strong>
                        </td>
                        <td>API or resource server URI</td>
                        <td>JWT or opaque string</td>
                        <td>
                          Authorizes API calls within the granted{" "}
                          <code>scope</code> values. The client app treats it as
                          opaque.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>UserInfo endpoint</strong>
                        </td>
                        <td>Client (called with an access token)</td>
                        <td>JSON over HTTPS</td>
                        <td>
                          Fetches fresh profile claims when you want to keep the
                          ID token small.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3.2 SSO Session Architecture & Logout Flows */}
              <div id="sec-3-2" className="grid-2">
                <div className="card">
                  <h3>3.2 SSO sessions, the BFF pattern &amp; logout</h3>
                  <p>
                    For browser-based SPAs, the{" "}
                    <strong>Backend-for-Frontend (BFF)</strong> pattern keeps
                    OAuth 2.0 tokens out of browser <code>localStorage</code>.
                    The BFF does the PKCE exchange on the server and keeps the
                    tokens there. The browser gets only an{" "}
                    <code>HttpOnly; Secure; SameSite=Lax</code> session cookie,
                    so an injected script cannot read the tokens.
                  </p>
                </div>
                <div className="callout">
                  <h4>Three OIDC logout mechanisms</h4>
                  <p>
                    Use discovery to find the provider&apos;s logout endpoints
                    and pick the flow that fits your clients:
                  </p>
                  <ul>
                    <li>
                      <strong>RP-initiated logout.</strong> The app redirects
                      the browser to the provider&apos;s{" "}
                      <code>end_session_endpoint</code> (for WSO2 IS,{" "}
                      <code>/oidc/logout</code>) with <code>id_token_hint</code>{" "}
                      to clear the IdP session.
                    </li>
                    <li>
                      <strong>Back-channel logout (preferred).</strong> The IdP
                      sends a direct server-to-server HTTP POST with a signed{" "}
                      <code>logout_token</code> JWT that contains{" "}
                      <code>sid</code>.
                    </li>
                    <li>
                      <strong>Front-channel logout.</strong> The IdP renders
                      hidden browser iframes to clear cookies, which often
                      breaks now that browsers block third-party cookies.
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
                <h2>JWT, JWS, JWE &amp; token architecture</h2>
                <p className="section__sub">
                  A JWT carries signed claims that an API can check without
                  calling the provider. Check it in a fixed order, and add
                  encryption only when the claims must stay hidden.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Signed glass envelope vs. sealed vault
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Token formats{" "}
                    <span>
                      · balance low-latency local validation against instant
                      revocation
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Bearer token design</div>
                    <div className="mm-node-desc">
                      choose based on confidentiality, edge latency, and
                      revocation requirements
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        JWS (signed JWT · 3 segments)
                      </div>
                      <div className="mm-node-desc">
                        Base64Url-encoded claims + asymmetric signature — fast
                        local verification via cached JWKS
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        JWE (encrypted JWT · 5 segments)
                      </div>
                      <div className="mm-node-desc">
                        encrypts payload with AEAD — hides sensitive claims in
                        transit across untrusted hops
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Opaque token + phantom token pattern
                      </div>
                      <div className="mm-node-desc">
                        random ID on the public internet, which the gateway
                        exchanges or introspects into an internal JWT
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
                      &quot;A short TTL keeps the JWT revocation gap small.
                      Opaque tokens at the edge keep claims off client
                      devices.&quot;
                    </div>
                  </div>
                </div>
              </div>

              {/* 4.1 JWT Anatomy, Claims & Verification Pipeline */}
              <div id="sec-4-1" className="card">
                <h3>4.1 JWT anatomy, claims &amp; verification pipeline</h3>
                <p>
                  A standard signed JWT (<code>JWS</code>) has three{" "}
                  <code>Base64Url</code> segments:{" "}
                  <code>header.payload.signature</code>. Because header and
                  payload are encoded, not encrypted, keep PII, secrets, and
                  internal account numbers out of tokens that clients can see.
                </p>

                <div
                  className="grid-2"
                  style={{ marginTop: 12, marginBottom: 14 }}
                >
                  <div className="callout">
                    <div className="callout__label">
                      Decoded header and payload
                    </div>
                    <pre>
                      <code>{`// Header
{ "alg": "RS256", "typ": "at+jwt", "kid": "is-key-2026-04" }

// Payload
{
  "iss": "https://id.bank.example/oauth2/token",
  "sub": "usr_91f4c2a8",
  "aud": "https://api.bank.example/accounts",
  "scope": "accounts:read transfers:write",
  "iat": 1776247200,
  "exp": 1776247500,
  "jti": "tok_7b3e90a1"
}`}</code>
                    </pre>
                  </div>
                  <div>
                    <h4>Verify in this order</h4>
                    <ol>
                      <li>
                        <strong>
                          Allowlist <code>alg</code>.
                        </strong>{" "}
                        Enforce <code>RS256</code> or <code>ES256</code> in
                        server config. Never trust the token header&apos;s{" "}
                        <code>alg</code> blindly (prevents{" "}
                        <code>alg: none</code> and <code>HS256</code> key
                        confusion).
                      </li>
                      <li>
                        <strong>
                          Resolve <code>kid</code> in JWKS.
                        </strong>{" "}
                        Look up the matching public key in the IdP&apos;s cached{" "}
                        <code>/oauth2/jwks</code> endpoint.
                      </li>
                      <li>
                        <strong>Verify the signature.</strong> Check the
                        signature over <code>header.payload</code> with that
                        public key.
                      </li>
                      <li>
                        <strong>
                          Validate <code>iss</code> and <code>aud</code>.
                        </strong>{" "}
                        Confirm the exact issuer and that this API is an
                        intended audience.
                      </li>
                      <li>
                        <strong>Validate time claims.</strong> Check{" "}
                        <code>exp</code> and <code>nbf</code> with at most 30 to
                        60 seconds of clock skew.
                      </li>
                      <li>
                        <strong>
                          Check scopes and <code>typ</code>.
                        </strong>{" "}
                        Require <code>at+jwt</code> (RFC 9068) so a caller
                        cannot substitute an ID token for an access token.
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
                      fontFamily="var(--font-mono)"
                      fontSize="10.5"
                      fill="#0f2133"
                    >
                      Bearer JWT
                    </text>
                    <text
                      x="91"
                      y="66"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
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
                      fontFamily="var(--font-mono)"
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
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="#e1f2f8"
                    >
                      alg → sig → iss/aud → exp/typ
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
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                      fill="#8fd3f7"
                    >
                      sub + scopes → Allow
                    </text>
                  </svg>
                </div>
                <div className="diagram-caption">
                  Figure 4.1. Local JWKS verification validates tokens in
                  sub-millisecond CPU time without calling the IdP on every API
                  request.
                </div>
              </div>

              {/* 4.2 JWT vs Opaque Tokens & JWE */}
              <div id="sec-4-2" className="card">
                <h3>
                  4.2 JWT vs. opaque tokens &amp; the phantom token pattern
                </h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Validation cost</th>
                        <th>Instant revocation?</th>
                        <th>Payload visibility</th>
                        <th>When to choose</th>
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
                            Short TTL / denylist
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
                            Near-immediate (gateway)
                          </span>
                        </td>
                        <td>Hidden outside, rich inside</td>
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
                <h2>WSO2 Identity Server (IS) architecture</h2>
                <p className="section__sub">
                  WSO2 Identity Server signs users in, links outside identity
                  providers and issues the tokens. This chapter maps its
                  building blocks to the ideas in the earlier chapters.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">WSO2 IS as the identity hub</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    WSO2 Identity Server{" "}
                    <span>
                      · bridges external/internal user stores to every app and
                      API gateway
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">WSO2 Identity Server</div>
                    <div className="mm-node-desc">
                      Inbound Protocol → Authentication Sequence → Claim Mapping
                      → Token Issuance
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Applications (service providers)
                      </div>
                      <div className="mm-node-desc">
                        register OAuth 2.0 and OIDC clients, callback URLs,
                        grant types, token TTLs, and requested claims
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        User stores &amp; federated IdPs
                      </div>
                      <div className="mm-node-desc">
                        Primary/Secondary JDBC or LDAP/AD stores plus external
                        OIDC/SAML enterprise IdPs
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Claim dialects &amp; OIDC scopes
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
                      once, then expose only the minimum required claims per
                      OIDC scope and application.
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
                <h3>5.1 Apps, IdPs, user stores &amp; claims</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>WSO2 IS concept</th>
                        <th>Role in architecture</th>
                        <th>Production practice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Resident IdP</strong>
                        </td>
                        <td>
                          IS itself. Defines issuer URL, signing keystore,
                          session idle timeout, and password and lockout
                          policies.
                        </td>
                        <td>
                          Pin an explicit external hostname for <code>iss</code>{" "}
                          and rotate signing keys through JWKS without breaking
                          clients.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Federated IdP / Connections</strong>
                        </td>
                        <td>
                          External identity systems (Azure AD / Entra ID,
                          Google, partner SAML or OIDC IdPs) bridged into IS.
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
                          Enable only required grants (authorization code with
                          PKCE or client credentials), register exact callback
                          URLs (if an older IS 5.x or 6.x deployment requires{" "}
                          <code>regexp=</code> for multiple URLs, anchor every
                          literal URL with <code>^</code> and <code>$</code> and
                          never use wildcards), and set explicit audience
                          values.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>User Stores (JDBC / LDAP)</strong>
                        </td>
                        <td>
                          Store credentials and attributes. Supports a primary
                          store plus domain-prefixed secondary stores.
                        </td>
                        <td>
                          Use read-only LDAP for corporate staff and dedicated
                          JDBC stores with strong password hashing for
                          customers.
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
                          Keep JWT payloads compact. Include stable identifiers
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
                  <h3>5.2 Multi-step &amp; adaptive authentication</h3>
                  <p>
                    WSO2 IS supports chained authentication steps and JavaScript
                    conditional scripts so step-up MFA kicks in when the risk is
                    higher:
                  </p>
                  <ul>
                    <li>
                      <strong>Step 1:</strong> Identifier-first / password or
                      FIDO2 / WebAuthn passkey.
                    </li>
                    <li>
                      <strong>Step 2 (conditional):</strong> Trigger{" "}
                      <code>TOTP</code>, push notification, or SMS or email OTP
                      when device fingerprint, IP reputation, user role, or
                      transaction risk crosses a threshold.
                    </li>
                    <li>
                      <strong>Token claims:</strong> Reflect completed factors
                      in <code>amr</code> and assurance level in{" "}
                      <code>acr</code> so downstream financial APIs can require
                      strong auth for high-value transfers.
                    </li>
                  </ul>
                </div>
                <div className="callout callout--soft">
                  <h3>IS 5.11 / 6.x vs. IS 7.x organization model</h3>
                  <p>
                    Classic WSO2 IS 5.11 / 6.x partitions isolation via carbon{" "}
                    <code>tenants</code> (
                    <code>/t/&lt;domain&gt;/oauth2/...</code>
                    ), whereas <strong>IS 7.x</strong> introduces first-class{" "}
                    <strong>organizations</strong> with B2B inheritance and
                    per-organization branding and IdP overrides. Regardless of
                    version, separate your <strong>TLS keystore</strong> from
                    your <strong>JWT signing keystore</strong> so TLS
                    certificate renewals never invalidate active tokens.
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
                <h2>WSO2 API Manager (APIM) architecture</h2>
                <p className="section__sub">
                  The control plane is where you define APIs and keys. The data
                  plane is the gateway that checks every request and passes a
                  signed identity to the services behind it.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Control plane configures, data plane enforces at wire speed
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    WSO2 API Manager 4.x{" "}
                    <span>
                      · stateless horizontal gateways scale independently of
                      admin portals
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">WSO2 APIM deployment</div>
                    <div className="mm-node-desc">
                      design APIs once in control plane → push immutable
                      artifacts to data plane Gateways
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Control plane (Publisher · DevPortal · Key Manager ·
                        Traffic Manager)
                      </div>
                      <div className="mm-node-desc">
                        API lifecycle, OpenAPI specs, app subscriptions, OAuth
                        app registration, and quota rule evaluation
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Data plane (Synapse gateway / Envoy APK)
                      </div>
                      <div className="mm-node-desc">
                        terminates edge TLS, checks JWT signature + subscription
                        + scopes + throttle state, runs mediation, forwards to
                        backend
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Keep the gateway hot path strictly non-blocking: validate
                      tokens locally via cached JWKS and push throttle decisions
                      asynchronously from the Traffic Manager.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Publisher defines, DevPortal subscribes, Traffic
                      Manager counts, gateway enforces.&quot;
                    </div>
                  </div>
                </div>
              </div>

              {/* 6.1 Control Plane vs data plane */}
              <div id="sec-6-1" className="card">
                <h3>6.1 Control plane vs. data plane components</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Plane</th>
                        <th>Core responsibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>API Publisher</strong>
                        </td>
                        <td>Control</td>
                        <td>
                          Create APIs from OpenAPI or AsyncAPI specs, attach
                          scopes, mediation policies, backend endpoints, and
                          deploy revisions.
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
                          external <code>WSO2 IS</code>, Keycloak or Okta) for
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
                          pushes throttle decisions to Gateways over JMS topics.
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
                <h3>6.2 Gateway enforcement, mediation &amp; backend JWT</h3>
                <p>
                  Every request that enters the WSO2 APIM Gateway passes through
                  an ordered handler chain before it reaches a backend
                  microservice:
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
                      1. TLS &amp; CORS
                    </text>
                    <text
                      x="70"
                      y="69"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.2"
                      fill="#586c7d"
                    >
                      Listener + CORS
                    </text>

                    <line
                      x1="132"
                      y1="55"
                      x2="154"
                      y2="55"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />

                    <rect
                      x="162"
                      y="24"
                      width="180"
                      height="62"
                      rx="9"
                      fill="#006b99"
                    />
                    <text
                      x="252"
                      y="49"
                      textAnchor="middle"
                      fontFamily="Farro, sans-serif"
                      fontSize="11.5"
                      fill="#fcfcf9"
                    >
                      2. Auth, Scopes &amp; JWT
                    </text>
                    <text
                      x="252"
                      y="69"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="#e1f2f8"
                    >
                      JWKS + Inject X-JWT-Assertion
                    </text>

                    <line
                      x1="342"
                      y1="55"
                      x2="364"
                      y2="55"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />

                    <rect
                      x="372"
                      y="24"
                      width="134"
                      height="62"
                      rx="9"
                      fill="#fffefc"
                      stroke="#d9e0e5"
                    />
                    <text
                      x="439"
                      y="49"
                      textAnchor="middle"
                      fontFamily="Farro, sans-serif"
                      fontSize="11.5"
                      fill="#0f2133"
                    >
                      3. Throttling
                    </text>
                    <text
                      x="439"
                      y="69"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.2"
                      fill="#586c7d"
                    >
                      App, API, IP quota
                    </text>

                    <line
                      x1="506"
                      y1="55"
                      x2="528"
                      y2="55"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />

                    <rect
                      x="536"
                      y="24"
                      width="134"
                      height="62"
                      rx="9"
                      fill="#e1f2f8"
                      stroke="#006b99"
                    />
                    <text
                      x="603"
                      y="49"
                      textAnchor="middle"
                      fontFamily="Farro, sans-serif"
                      fontSize="11.5"
                      fill="#0f2133"
                    >
                      4. Mediation
                    </text>
                    <text
                      x="603"
                      y="69"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.2"
                      fill="#2b4156"
                    >
                      In-sequence policies
                    </text>

                    <line
                      x1="670"
                      y1="55"
                      x2="692"
                      y2="55"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />

                    <rect
                      x="700"
                      y="24"
                      width="172"
                      height="62"
                      rx="9"
                      fill="#101b24"
                    />
                    <text
                      x="786"
                      y="49"
                      textAnchor="middle"
                      fontFamily="Farro, sans-serif"
                      fontSize="11.5"
                      fill="#fbfaf6"
                    >
                      Backend Service
                    </text>
                    <text
                      x="786"
                      y="69"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.2"
                      fill="#8fd3f7"
                    >
                      mTLS + Domain AuthZ
                    </text>
                  </svg>
                </div>
                <div className="diagram-caption">
                  Figure 6.1. WSO2 APIM Gateway handler order: authentication
                  validates the token and injects X-JWT-Assertion before
                  throttling and mediation forward to the backend service.
                </div>

                <div className="callout" style={{ marginTop: 14 }}>
                  <h4>Passing verified context to microservices</h4>
                  <p>
                    WSO2 APIM can strip the external{" "}
                    <code>Authorization: Bearer</code> header and inject a
                    gateway-signed <code>X-JWT-Assertion</code> header carrying
                    verified end-user claims: <code>sub</code>, application ID,
                    subscription tier, and roles. Downstream services must
                    verify <code>X-JWT-Assertion</code> with the{" "}
                    <strong>WSO2 APIM Gateway&apos;s public key</strong> and
                    expected issuer (<code>wso2.org/products/am</code> by
                    default), not WSO2 IS&apos;s <code>/oauth2/jwks</code>, and
                    require mTLS so clients cannot spoof internal headers.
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
                <h2>End-to-end flow: client → IS → APIM → microservices</h2>
                <p className="section__sub">
                  Follow one request from sign-in to the microservice, and see
                  who checks what at each hop. Then bind tokens to the client or
                  device for higher-risk APIs.
                </p>
              </div>
            </div>

            <div className="stack">
              {/* 7.1 WSO2 IS as Key Manager & Request Sequence */}
              <div id="sec-7-1" className="card">
                <h3>7.1 WSO2 IS as Key Manager &amp; full request sequence</h3>
                <p>
                  Register WSO2 IS as the Key Manager inside the WSO2 APIM Admin
                  Portal and configure five endpoints:{" "}
                  <code>/oauth2/token</code>, <code>/oauth2/revoke</code>,{" "}
                  <code>/oauth2/introspect</code>,{" "}
                  <code>/api/identity/oauth2/dcr/v1.1/register</code> (Dynamic
                  Client Registration), and <code>/oauth2/jwks</code>. APIM
                  delegates OAuth application creation and token issuance to IS,
                  while gateways validate JWTs locally and receive revocation
                  events over a message broker.
                </p>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap" style={{ marginTop: 12 }}>
                  <svg
                    viewBox="0 0 880 344"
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
                      y2="334"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="328"
                      y1="46"
                      x2="328"
                      y2="334"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="569"
                      y1="46"
                      x2="569"
                      y2="334"
                      stroke="#d9e0e5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="794"
                      y1="46"
                      x2="794"
                      y2="334"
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
                      fontFamily="var(--font-mono)"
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
                      fontFamily="var(--font-mono)"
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
                      fontFamily="var(--font-mono)"
                      fontSize="9.6"
                      fill="#0f2133"
                    >
                      3. POST /v1/transfers (Bearer &lt;JWT&gt; + Device
                      Attestation)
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
                      fontFamily="var(--font-mono)"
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

                    {/* 7a. Response back to gateway */}
                    <line
                      x1="794"
                      y1="284"
                      x2="577"
                      y2="284"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="685"
                      y="277"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.8"
                      fill="#006b99"
                    >
                      7a. 200 OK (mTLS)
                    </text>

                    {/* 7b. Gateway returns response to client */}
                    <line
                      x1="569"
                      y1="316"
                      x2="95"
                      y2="316"
                      stroke="#006b99"
                      strokeWidth="1.5"
                      markerEnd="url(#iam-arr)"
                    />
                    <text
                      x="332"
                      y="309"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.6"
                      fill="#006b99"
                    >
                      7b. 200 OK JSON (gateway audit log: correlation ID + token
                      jti)
                    </text>
                  </svg>
                </div>
                <div className="diagram-caption">
                  Figure 7.1. End-to-end banking API request. WSO2 IS issues
                  tokens, WSO2 APIM validates at the edge, and the Spring Boot
                  microservice verifies gateway trust and record ownership
                  before returning through the gateway.
                </div>

                <div className="callout" style={{ marginTop: 14 }}>
                  <div className="callout__label">
                    Spring Security: verify X-JWT-Assertion and record ownership
                  </div>
                  <p style={{ marginBottom: 10 }}>
                    Enforce mTLS between the gateway and the Spring Boot
                    service, read <code>X-JWT-Assertion</code> using WSO2 APIM
                    Gateway&apos;s public key (not WSO2 IS&apos;s JWKS), and
                    scope every database query to <code>jwt.getSubject()</code>:
                  </p>
                  <pre>
                    <code>{`@Bean
SecurityFilterChain apiSecurity(HttpSecurity http, JwtDecoder apimGatewayJwtDecoder) throws Exception {
  return http
    .oauth2ResourceServer(oauth -> oauth
      .bearerTokenResolver(req -> req.getHeader("X-JWT-Assertion"))
      .jwt(jwt -> jwt.decoder(apimGatewayJwtDecoder))) // validates APIM Gateway key + iss
    .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
    .build();
}

// Inside controller or service: scope query to caller (prevents BOLA/IDOR)
Account getAccount(String accountId, @AuthenticationPrincipal Jwt jwt) {
  return accountRepo.findByIdAndOwnerId(accountId, jwt.getSubject())
    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
}`}</code>
                  </pre>
                </div>
              </div>

              {/* 7.2 Sender-Constrained Tokens, mTLS & Device Attestation */}
              <div id="sec-7-2" className="grid-2">
                <div className="card">
                  <h3>
                    7.2 Sender-constrained tokens &amp; device attestation
                  </h3>
                  <p>
                    Standard bearer tokens work for whoever holds the string.
                    High-assurance financial APIs bind tokens to a cryptographic
                    client key in the JWT <code>cnf</code> (confirmation) claim:
                  </p>
                  <ul>
                    <li>
                      <strong>OAuth 2.0 mTLS (RFC 8705).</strong> The
                      authorization server binds the access token to the
                      client&apos;s X.509 certificate thumbprint (
                      <code>cnf.x5t#S256</code>). Use this for open banking and
                      B2B partners.
                    </li>
                    <li>
                      <strong>DPoP (RFC 9449).</strong> The client generates an
                      ephemeral key pair, binds the token with{" "}
                      <code>cnf.jkt</code>, sends it with{" "}
                      <code>Authorization: DPoP &lt;token&gt;</code>, and signs
                      a per-request proof JWT in the <code>DPoP</code> header
                      covering the HTTP method, URL, and token hash. Use this
                      for mobile apps and SPAs.
                    </li>
                  </ul>
                </div>
                <div className="callout">
                  <h4>Layering device attestation before the gateway</h4>
                  <p>
                    User tokens prove <em>who</em> is calling. Device
                    attestation (Apple App Attest or Google Play Integrity)
                    proves that an untampered app on a real device sent the
                    request. Verify attestation tokens at the API gateway or a
                    dedicated security service before issuing sensitive tokens
                    or allowing high-risk transactions.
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
                <h2>Production defaults</h2>
                <p className="section__sub">
                  Recommended defaults for OAuth 2.0, OIDC, JWTs, WSO2 IS, and
                  WSO2 APIM.
                </p>
              </div>
            </div>

            <div className="scroll-hint">← Swipe to scroll →</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Decision</th>
                    <th>Recommended default</th>
                    <th>Avoid</th>
                    <th>Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Human login flow</strong>
                    </td>
                    <td>
                      Authorization code with PKCE (<code>S256</code>)
                    </td>
                    <td>Implicit, ROPC</td>
                    <td>
                      Keeps tokens out of browser URLs and supports MFA, SSO,
                      and passkeys.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Service-to-service</strong>
                    </td>
                    <td>
                      Client credentials with mTLS or{" "}
                      <code>private_key_jwt</code>
                    </td>
                    <td>Static long-lived API keys</td>
                    <td>
                      Short-lived scoped tokens with auditable client IDs.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>JWT signing algorithm</strong>
                    </td>
                    <td>
                      <code>RS256</code> or <code>ES256</code> (asymmetric JWKS)
                    </td>
                    <td>
                      <code>HS256</code> across services, <code>alg: none</code>
                    </td>
                    <td>
                      You can share public keys safely without letting services
                      sign tokens.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Access token TTL</strong>
                    </td>
                    <td className="num">5 to 15 minutes</td>
                    <td className="num">24h+ stateless JWTs</td>
                    <td>
                      Limits exposure if a token leaks and keeps revocation
                      windows narrow.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Refresh token policy</strong>
                    </td>
                    <td>
                      Rotating single-use with reuse detection (7 to 30 days
                      idle)
                    </td>
                    <td>Non-rotating, non-expiring refresh tokens</td>
                    <td>
                      Detects stolen refresh token replay and terminates the
                      session family.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>SPA token handling</strong>
                    </td>
                    <td>
                      BFF with <code>HttpOnly; Secure; SameSite=Lax</code>{" "}
                      cookie
                    </td>
                    <td>
                      Tokens in <code>localStorage</code>
                    </td>
                    <td>Prevents XSS scripts from reading bearer tokens.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>JWKS key rotation</strong>
                    </td>
                    <td>
                      Publish a new <code>kid</code>, wait for the cache TTL,
                      switch the signer, and retire the old key
                    </td>
                    <td>In-place overwrite of active signing key</td>
                    <td>
                      Zero-downtime rotation without invalidating sessions.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Gateway-to-backend trust</strong>
                    </td>
                    <td>
                      mTLS and gateway-signed <code>X-JWT-Assertion</code>
                    </td>
                    <td>Plain unsigned user-ID headers</td>
                    <td>Adds a second check inside the service mesh or VPC.</td>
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
                <h2>Production security checklist</h2>
                <p className="section__sub">
                  Checks to run before an identity or API gateway setup goes
                  live.
                </p>
              </div>
            </div>

            <div className="checklist-panel">
              <h3>What to check</h3>
              <ul className="checklist-panel__grid">
                <li>
                  <strong>
                    1. Enforce strict <code>alg</code>, <code>iss</code>,{" "}
                    <code>aud</code>, and <code>typ</code> checks on every JWT
                  </strong>
                  Pin allowed asymmetric algorithms (<code>RS256</code> or{" "}
                  <code>ES256</code>), verify exact issuer and audience, and
                  reject ID tokens sent to API endpoints.
                </li>
                <li>
                  <strong>
                    2. Require PKCE (<code>S256</code>) and exact redirect URI
                    matching
                  </strong>
                  Avoid wildcard redirect URIs in WSO2 IS applications and
                  verify the CSRF <code>state</code> parameter on every
                  callback.
                </li>
                <li>
                  <strong>
                    3. Keep PII and secrets out of public JWS payloads
                  </strong>
                  Standard JWTs are Base64Url-encoded, not encrypted. Store
                  opaque IDs in claims or adopt the phantom token or{" "}
                  <code>JWE</code> pattern for sensitive data.
                </li>
                <li>
                  <strong>
                    4. Enforce resource ownership inside each microservice
                  </strong>
                  Gateway scope checks prove that the client may call{" "}
                  <code>/accounts</code>. The microservice must still check that{" "}
                  <code>sub</code> may access that specific account ID, which
                  prevents IDOR.
                </li>
                <li>
                  <strong>
                    5. Authenticate the gateway-to-backend hop with mTLS
                  </strong>
                  Never trust unverified forwarded headers. Require mTLS and
                  verify <code>X-JWT-Assertion</code> signatures with WSO2 APIM
                  Gateway&apos;s public key.
                </li>
                <li>
                  <strong>
                    6. Separate TLS keystores from JWT signing keystores
                  </strong>
                  With separate keystores in WSO2 IS and APIM, routine TLS
                  renewals never disrupt active tokens or JWKS caches.
                </li>
                <li>
                  <strong>
                    7. Wire real-time revocation and back-channel logout
                  </strong>
                  Publish token revocation events from WSO2 IS to APIM gateways
                  and invalidate local sessions when users sign out or reset
                  passwords.
                </li>
                <li>
                  <strong>
                    8. Use granular scopes and environment-isolated Key Managers
                  </strong>
                  Keep development, staging (UAT), and production issuers and
                  signing keys separate, and scope tokens narrowly (such as{" "}
                  <code>accounts:read</code> and <code>transfers:write</code>).
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          lead="Securing an API answers four separate questions: who you are, who vouches for you, what an app may do for you, and whether a record belongs to you."
          basics={{
            goalsTitle: "The questions it answers",
            goals: [
              ["Authentication", "Who are you?"],
              ["Federation", "Who vouches for you?"],
              ["Delegation", "What may this app do for you?"],
              ["Authorization", "May you do this to this record?"],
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
                but: "the app still cannot call an API for you.",
              },
              {
                icon: "token",
                name: "Access token",
                text: "A signed, short-lived pass that lets an app call an API for you within set scopes.",
                but: "it names actions, not which records are yours.",
              },
              {
                icon: "badge",
                name: "Ownership check",
                text: "The service that holds the data compares the record's owner with you.",
                but: "every endpoint has to run it every time.",
              },
            ],
          }}
          topicsTitle="How identity and API security work"
          topics={[
            {
              title: "Identity, federation, and delegation",
              summary:
                "Keep sign-in, permissions, and app delegation separate so each protocol does one job.",
              points: [
                "An identity provider handles login and federation so apps and APIs never see user passwords.",
                "LDAP and SCIM manage user directories, while OAuth 2.0, OpenID Connect, and SAML 2.0 handle sign-in and API access.",
              ],
            },
            {
              title: "OAuth 2.0 flows and browser sessions",
              summary:
                "Pick the grant by who is calling, and keep tokens out of browser JavaScript.",
              points: [
                "Use authorization code + PKCE for human sign-in and client credentials for calls between services.",
                "Rotate refresh tokens on every use and revoke the token family on reuse. Retire the implicit and password grants.",
              ],
            },
            {
              title: "OIDC, SSO, and logout",
              summary:
                "Sign-in creates both a central provider session and a local session in each app.",
              points: [
                "Single sign-on works through the identity provider session, so signing out of one app leaves you signed in elsewhere.",
                "Use RP-initiated and back-channel logout so signing out or resetting a password ends every active session.",
              ],
            },
            {
              title: "Token validation and privacy",
              summary:
                "Signed JWTs can be read by anyone and must be checked before you trust any claim.",
              points: [
                "Pin allowed algorithms in your config, verify signatures against cached JWKS keys, and keep access tokens short-lived.",
                "Use opaque tokens at external edges with the phantom token pattern, or use JWE when claims must stay hidden.",
              ],
            },
            {
              title: "Identity server and API gateway",
              summary:
                "Centralize sign-in in the identity server and enforce API policy at the gateway.",
              points: [
                "WSO2 IS authenticates users, links external providers, maps claims, runs adaptive MFA, and issues tokens.",
                "WSO2 APIM separates control-plane publishing from the gateway, which checks tokens locally with JWKS and enforces rate limits.",
              ],
            },
            {
              title: "Backend enforcement and bound tokens",
              summary:
                "Gateway checks only cover the edge. Backend services must verify identity and record ownership.",
              points: [
                "Require mTLS between the gateway and backend, verify X-JWT-Assertion, and check that the caller owns the requested record.",
                "For high-risk APIs, bind tokens to the client with mTLS or DPoP, and add device attestation on mobile.",
              ],
            },
          ]}
          changes={[
            {
              job: "Proving who you are",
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
              now: "Authorization code + PKCE",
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
              why: "Page scripts cannot read the token.",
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
                "ID token",
                "Who signed in, when, and how",
                "The app",
                "No",
                "Short",
                "Always a JWT. aud is the app's client_id.",
              ],
              [
                "Access token",
                "What the app may do",
                "The API",
                "Yes",
                "5 to 15 minutes",
                "JWT or opaque. aud is the API.",
              ],
              [
                "Refresh token",
                "Gets a new access token",
                "Identity provider",
                "No",
                "7 to 30 days idle",
                "Use once, then replace. Reuse means theft.",
              ],
              [
                "SSO session",
                "Keeps you signed in across apps",
                "Identity provider",
                "No",
                "Until sign-out or timeout",
                "Signing out of one app does not end it.",
              ],
              [
                "X-JWT-Assertion",
                "Your identity, past the gateway",
                "The service",
                "Inside only",
                "Set by the gateway",
                "Signed by the gateway, so verify it.",
              ],
            ],
          }}
          lists={[
            {
              title: "Words you will meet",
              rows: [
                ["Claim", "One fact in a token, such as your user ID."],
                ["Scope", "An action the app may do, such as accounts:read."],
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
                ["SAML 2.0", "Enterprise sign-in in XML."],
                ["JWS", "Signed, but anyone can read it."],
                ["JWE", "Encrypted, so the claims are hidden."],
              ],
            },
            {
              title: "Check a JWT, in order",
              ordered: true,
              rows: [
                ["alg", "Match your own allowlist."],
                ["kid", "Find the key in JWKS."],
                ["Signature", "Verify with that key."],
                ["iss, aud", "Match the issuer and your API."],
                ["exp, nbf", "Within 30 to 60 seconds of clock skew."],
                ["scope, typ", "Allow the scope and check at+jwt."],
              ],
            },
          ]}
          never={[
            "Send an ID token to an API",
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
