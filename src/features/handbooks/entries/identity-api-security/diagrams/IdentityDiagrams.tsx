export function PkceFlow() {
  return (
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
      <rect x="18" y="10" width="156" height="36" rx="9" fill="#101b24" />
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
      <rect x="686" y="10" width="176" height="36" rx="9" fill="#006b99" />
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
        5. Back-channel POST /oauth2/token (code + code_verifier + client auth)
      </text>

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
        6. Verify BASE64URL(SHA256(verifier)) == challenge → access_token,
        id_token, refresh_token
      </text>
    </svg>
  );
}

export function JwtVerification() {
  return (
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

      <rect x="486" y="20" width="184" height="64" rx="10" fill="#006b99" />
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

      <rect x="722" y="24" width="148" height="56" rx="10" fill="#101b24" />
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
  );
}

export function GatewayPipeline() {
  return (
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

      <rect x="162" y="24" width="180" height="62" rx="9" fill="#006b99" />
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

      <rect x="700" y="24" width="172" height="62" rx="9" fill="#101b24" />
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
  );
}

export function RequestLifecycle() {
  return (
    <svg
      viewBox="0 0 880 344"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="End-to-end request lifecycle across Client, WSO2 IS, WSO2 APIM Gateway, and microservice"
    >
      <rect x="12" y="10" width="150" height="36" rx="9" fill="#101b24" />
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

      <rect x="244" y="10" width="168" height="36" rx="9" fill="#006b99" />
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
        3. POST /v1/documents (Bearer &lt;JWT&gt; + Device Attestation)
      </text>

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

      <rect x="698" y="226" width="174" height="32" rx="6" fill="#101b24" />
      <text
        x="785"
        y="246"
        textAnchor="middle"
        fontFamily="Funnel Sans, sans-serif"
        fontSize="10.5"
        fill="#fbfaf6"
      >
        6. Verify sig + record owner
      </text>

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
        7b. 200 OK JSON (gateway audit log: correlation ID + token jti)
      </text>
    </svg>
  );
}
