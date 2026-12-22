import {
  Checklist,
  Code,
  Figure,
  handbookParts,
  MentalModel,
  Table,
  Warning,
} from "../../components/HandbookParts";
import { TopicRoadmap } from "../../components/TopicRoadmap";
import { IDENTITY_API_ROADMAP } from "./roadmap";
import {
  GatewayPipeline,
  JwtVerification,
  PkceFlow,
  RequestLifecycle,
} from "./diagrams/IdentityDiagrams";

const { Hero, Section, Card } = handbookParts("identity-api-security");

export function IdentityApiSecurityHandbook() {
  return (
    <>
      <Hero>
        A guide for engineers who build sign-in and protect APIs. It covers
        OAuth 2.0, OpenID Connect, SSO, and JWT architecture, then shows where
        authentication and authorization belong. The examples use WSO2 Identity
        Server and WSO2 API Manager.
      </Hero>

      <main>
        <TopicRoadmap
          lead="Follow the line from top to bottom to learn the topics in order. Each box opens the section that explains it."
          stages={IDENTITY_API_ROADMAP}
        />
        <div className="container">
          <Section
            id="sec-1"
            lead="Signing in, letting an app act for a user, and checking who owns the data are separate decisions. Each one belongs to a different system."
          >
            <MentalModel
              title={"Three questions every request answers"}
              topic={"Access control"}
              note={"identity proof and permission rules stay separate"}
              root={[
                "Incoming API request",
                "check identity, delegation, and permission in this order",
              ]}
              parts={[
                [
                  "Authentication (AuthN, OIDC or SAML)",
                  "Who are you? Proven by a password, passkey, OTP, or mTLS certificate.",
                ],
                [
                  "Delegation (OAuth 2.0 scopes)",
                  "What may this client do for you? Limited by scope and audience.",
                ],
                [
                  "Authorization (AuthZ, RBAC or ABAC)",
                  "May you edit project 4821? Enforced by the service that owns it.",
                ],
              ]}
              rule={
                "OAuth 2.0 delegates access to APIs. OpenID Connect adds user authentication on top."
              }
              hook={
                "The ID token says who logged in. The access token says what the app may do."
              }
              plain={
                "A valid login is not permission. Most access bugs come from one system that assumes another already did the check."
              }
            />
            <Card id="sec-1-1">
              <Table
                head={["Concept", "Question", "Owner", "Typical artifact"]}
                rows={[
                  [
                    "Authentication (AuthN)",
                    "Who is the user or workload?",
                    "Identity provider (WSO2 IS)",
                    "OIDC ID token, SSO session, SAML assertion",
                  ],
                  [
                    "Delegation",
                    "Which APIs may this client call for the user?",
                    "Authorization server (WSO2 IS)",
                    <>
                      OAuth 2.0 access token with <code>scope</code>
                    </>,
                  ],
                  [
                    "Coarse-grained authorization",
                    "Is the token valid, and is the app subscribed and within its limits?",
                    "API gateway (WSO2 APIM)",
                    "Scope check, subscription tier, rate-limit counter",
                  ],
                  [
                    "Fine-grained authorization",
                    "May this user touch this record?",
                    "Resource server (the microservice)",
                    "RBAC, ABAC, or an ownership check on its own data",
                  ],
                ]}
              />
              <p>
                <strong>RBAC</strong> (role-based access control) decides by
                role, such as <code>approver</code>. <strong>ABAC</strong>{" "}
                (attribute-based access control) decides by attributes, such as
                department, amount, or time of day. The gateway cannot do either
                one well for a single record, because it has no business data.
              </p>
            </Card>
            <Card id="sec-1-2">
              <ul>
                <li>
                  <strong>
                    Identity provider (IdP) or authorization server.
                  </strong>{" "}
                  Authenticates users, runs MFA and federation, and signs
                  tokens.
                </li>
                <li>
                  <strong>Client or relying party (RP).</strong> The mobile app,
                  single-page app (SPA), or server that asks for identity and
                  calls APIs.
                </li>
                <li>
                  <strong>Resource server (RS).</strong> The API that accepts
                  access tokens and protects the data.
                </li>
              </ul>
              <Table
                head={["Protocol", "Format", "Primary job", "Keep in mind"]}
                rows={[
                  [
                    "OAuth 2.0",
                    "JSON over HTTP",
                    "Delegated authorization for APIs",
                    "It is not a sign-in protocol. An access token does not prove who is at the keyboard.",
                  ],
                  [
                    "OpenID Connect (OIDC)",
                    "JSON and JWT",
                    "Authentication and SSO for web and mobile apps",
                    <>
                      It adds an ID token to OAuth 2.0. You turn it on with{" "}
                      <code>scope=openid</code>.
                    </>,
                  ],
                  [
                    "SAML 2.0",
                    "Signed XML",
                    "Browser SSO with enterprise products",
                    "It suits browsers better than mobile apps.",
                  ],
                  [
                    "LDAP",
                    "Directory protocol",
                    "Looking up users and groups",
                    "It is a user store. It does not give web apps SSO.",
                  ],
                  [
                    "SCIM 2.0",
                    "JSON over HTTP",
                    "Provisioning: creating, updating, and removing accounts",
                    "It manages accounts. It does not authenticate anyone.",
                  ],
                ]}
              />
            </Card>
          </Section>
          <Section
            id="sec-2"
            lead="Each OAuth 2.0 grant fits one kind of client. Use authorization code with PKCE for people and client credentials for services."
          >
            <MentalModel
              title={"Two channels, one rule"}
              topic={"OAuth 2.0 channel separation"}
              note={"the browser carries a code, never a token"}
              root={[
                "Authorization code + PKCE",
                "the browser handles login, and a direct call exchanges the code for tokens",
              ]}
              parts={[
                [
                  "Front channel (browser redirect)",
                  "sends code_challenge, a SHA-256 hash, and receives a single-use code",
                ],
                [
                  "Back channel (direct TLS call to /oauth2/token)",
                  "sends the code and the code_verifier, and receives the tokens",
                ],
              ]}
              rule={
                "Use authorization code + PKCE for every human sign-in, and client credentials for machine-to-machine calls."
              }
              hook={
                "Hash first in the browser, reveal the verifier at the token endpoint."
              }
              plain={
                "Anything in a URL can leak through history, logs, or another app. So the URL carries only a code that cannot be redeemed without the verifier."
              }
            />
            <Card id="sec-2-1">
              <p>
                <strong>PKCE</strong> (Proof Key for Code Exchange, RFC 7636)
                binds the authorization request to the token request. The client
                creates a random <code>code_verifier</code> and sends only its
                hash, the <code>code_challenge</code>. To redeem the code, it
                must show the verifier itself. A stolen code cannot be redeemed
                without it.
              </p>
              <Figure caption="Figure 2.1. The code passes through the front channel. The code_verifier travels only on the back channel, to the token endpoint.">
                <PkceFlow />
              </Figure>
              <p>
                <a href="https://www.rfc-editor.org/rfc/rfc9700.html">
                  The OAuth 2.0 security guidance in RFC 9700
                </a>{" "}
                requires PKCE for public clients and recommends it for
                confidential clients, which hold a secret. Use it for both. It
                also requires an exact match on redirect URIs, so do not
                register wildcards.
              </p>
              <ul>
                <li>
                  <strong>
                    <code>state</code>.
                  </strong>{" "}
                  Protects the callback against CSRF. It ties the callback to
                  the browser that started the sign-in. Reject a callback when
                  it does not match.
                </li>
                <li>
                  <strong>
                    <code>nonce</code>.
                  </strong>{" "}
                  Protects against replay. It ties the ID token to this sign-in.
                  Compare it with the value you sent.
                </li>
                <li>
                  <strong>System browser.</strong> Mobile apps should not use an
                  embedded web view, because the app can read what the user
                  types there.
                </li>
              </ul>
              <h4>How to check it</h4>
              <p>
                Repeat a token request with a changed <code>code_verifier</code>
                . The server must refuse it. Then add one character to the
                redirect URI, and the server must refuse that too.
              </p>
            </Card>
            <Card id="sec-2-2">
              <Table
                head={["Grant type", "Use it for", "Status", "Main rule"]}
                rows={[
                  [
                    "Authorization code + PKCE",
                    "People in web, mobile, and single-page apps",
                    "Default",
                    <>
                      Use the <code>S256</code> method and register exact
                      redirect URIs.
                    </>,
                  ],
                  [
                    "Client credentials",
                    "Machine-to-machine (M2M) calls and scheduled jobs",
                    "Default for M2M",
                    <>
                      There is no user. Prefer <code>private_key_jwt</code> or
                      mTLS to a shared secret.
                    </>,
                  ],
                  [
                    "Refresh token",
                    "A new access token without a new sign-in",
                    "Use with rotation",
                    "Issue a new refresh token on every use. Reuse of an old one revokes the whole token family.",
                  ],
                  [
                    "Token exchange (RFC 8693)",
                    "A service that calls another service for a user",
                    "Specialized",
                    <>
                      Ask for a narrower scope, with the next service as{" "}
                      <code>aud</code>.
                    </>,
                  ],
                  [
                    "Device authorization (RFC 8628)",
                    "TVs, kiosks, and command-line tools",
                    "Specialized",
                    "The user confirms a short code on a phone or laptop.",
                  ],
                  [
                    "Implicit",
                    "Old single-page apps",
                    "Deprecated",
                    "It puts tokens in the URL. Move to authorization code + PKCE.",
                  ],
                  [
                    "Password (ROPC)",
                    "Old apps that collect the password themselves",
                    "Deprecated",
                    "The app sees the password, and passkeys cannot work. RFC 9700 forbids it.",
                  ],
                ]}
              />
            </Card>
          </Section>
          <Section
            id="sec-3"
            lead="OpenID Connect adds sign-in on top of OAuth 2.0. One session at the identity provider opens several apps, and logout has to reach all of them."
          >
            <MentalModel
              title={"Two sessions behind SSO"}
              topic={"Single sign-on"}
              note={"why logging out of app A does not end app B"}
              root={[
                "User browser",
                "holds one session for the IdP and one for each app",
              ]}
              parts={[
                [
                  "IdP SSO session (commonAuthId cookie in WSO2 IS)",
                  "lets app B complete the OIDC redirect without asking for credentials again",
                ],
                [
                  "Application sessions (app A, app B)",
                  "live on their own until they expire or receive a logout signal",
                ],
              ]}
              rule={
                "SSO works through the IdP session. Single logout must end the IdP session and every app session."
              }
              hook={
                "The ID token stays in the client. The access token travels to the API."
              }
              plain={
                "Most logout bugs come from ending only one of the sessions."
              }
            />
            <Card id="sec-3-1">
              <Table
                head={["Artifact", "Audience", "Format", "Purpose"]}
                rows={[
                  [
                    "ID token",
                    <>
                      The app. Its <code>aud</code> is the{" "}
                      <code>client_id</code>.
                    </>,
                    "Signed JWT",
                    <>
                      Proves who signed in, when (<code>auth_time</code>), and
                      how (<code>amr</code> and <code>acr</code>).
                    </>,
                  ],
                  [
                    "Access token",
                    "The API, also called the resource server",
                    "JWT or opaque string",
                    <>
                      Authorizes API calls within its <code>scope</code>. The
                      app should not read it.
                    </>,
                  ],
                  [
                    "UserInfo endpoint",
                    "The app, which calls it with an access token",
                    "JSON over HTTPS",
                    "Returns current profile claims, so the ID token can stay small.",
                  ],
                ]}
              />
              <p>
                An API that accepts ID tokens accepts a token that was never
                meant for it. Send the access token to the API, and check its
                type there.
              </p>
              <p>
                Read endpoints and signing keys from the discovery document
                instead of typing them in. In WSO2 IS it is at{" "}
                <code>/oauth2/token/.well-known/openid-configuration</code>.
              </p>
            </Card>
            <Card id="sec-3-2">
              <p>
                Any script on the page can read <code>localStorage</code>. One
                injected script (XSS) is enough to copy the tokens and use them
                elsewhere. The <strong>backend-for-frontend (BFF)</strong>{" "}
                pattern avoids this. The BFF is a small server that runs the
                PKCE exchange, keeps the tokens, and gives the browser a session
                cookie.
              </p>
              <Code>{`Set-Cookie: __Host-session=<random id>; Path=/; Secure; HttpOnly; SameSite=Strict`}</Code>
              <ul>
                <li>
                  <strong>
                    <code>HttpOnly</code>.
                  </strong>{" "}
                  Scripts cannot read the cookie.
                </li>
                <li>
                  <strong>
                    <code>SameSite=Strict</code>.
                  </strong>{" "}
                  Other sites cannot make the browser send it.{" "}
                  <a href="https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps">
                    The OAuth guidance for browser apps
                  </a>{" "}
                  recommends this value. If links from other sites must open a
                  signed-in page, use <code>Lax</code> and add a CSRF token.
                </li>
                <li>
                  <strong>
                    <code>__Host-</code> prefix.
                  </strong>{" "}
                  The browser accepts the cookie only from this exact host, so a
                  subdomain cannot replace it.
                </li>
              </ul>
              <p>
                A BFF does not fix XSS. An injected script can still send
                requests while the page is open. It can no longer take the token
                away.
              </p>
            </Card>
            <Card id="sec-3-3">
              <Table
                head={["Method", "How it works", "When to use it"]}
                rows={[
                  [
                    "RP-initiated logout",
                    <>
                      The app sends the browser to the identity server&apos;s
                      logout page, <code>/oidc/logout</code> in WSO2.
                    </>,
                    "Always. It ends the central session.",
                  ],
                  [
                    "Back-channel logout",
                    "The identity server posts a signed logout token to each app.",
                    "Every app with a server. It works even after the browser closes.",
                  ],
                  [
                    "Front-channel logout",
                    "The identity server loads each app's logout page in a hidden frame.",
                    "Only when an app cannot receive a server call. Browsers that block third-party cookies break it.",
                  ],
                ]}
              />
              <p>
                For{" "}
                <a href="https://is.docs.wso2.com/en/latest/guides/authentication/oidc/add-back-channel-logout/">
                  back-channel logout
                </a>
                , store the <code>sid</code> claim from the ID token next to
                your session. The logout token carries the same <code>sid</code>
                , and it is how you find the session to end. Verify that token
                like any other JWT, or anyone can log your users out.
              </p>
              <h4>How to check it</h4>
              <p>
                Sign in to two apps, then sign out of the first one. Refresh the
                second. It should ask you to sign in again. Repeat the test with
                a password reset.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-4"
            lead="A JWT carries signed claims that an API can verify on its own. Verify it in a fixed order, and add encryption only when the claims must stay hidden."
          >
            <MentalModel
              title={"Signed vs. encrypted tokens"}
              topic={"Token formats"}
              note={"fast local validation or instant revocation"}
              root={["Bearer token", "whoever holds it can use it"]}
              parts={[
                [
                  "JWS (signed JWT, 3 segments)",
                  "readable claims plus a signature, verified locally with the cached JWKS",
                ],
                [
                  "JWE (encrypted JWT, 5 segments)",
                  "encrypts the claims with AEAD, so only the key holder can read them",
                ],
                [
                  "Opaque token",
                  "a random ID with no claims, checked by introspection",
                ],
                [
                  "Phantom token",
                  "opaque outside, and swapped for a JWT at the gateway",
                ],
              ]}
              rule={
                "Never trust a decoded claim until the signature, alg, iss, aud, and exp are verified."
              }
              hook={
                "Signed means nobody changed it. It does not mean nobody can read it."
              }
              plain={
                "A short lifetime keeps the revocation gap of a JWT small. An opaque token has no gap, but every check costs a lookup."
              }
            />
            <Card id="sec-4-1">
              <p>
                A signed JWT (<strong>JWS</strong>) has three Base64Url
                segments: <code>header.payload.signature</code>. The header and
                payload are encoded, not encrypted.
              </p>
              <p>
                This is the decoded header and payload of an access token that
                follows{" "}
                <a href="https://www.rfc-editor.org/rfc/rfc9068.html">
                  RFC 9068
                </a>
                , the standard layout for JWT access tokens:
              </p>
              <Code>{`{
	"header": {
		"alg": "RS256",
		"typ": "at+jwt",
		"kid": "signing-2026-04"
	},
	"payload": {
		"iss": "https://id.example.com/oauth2/token",
		"sub": "usr_91f4c2a8",
		"aud": "https://api.example.com",
		"client_id": "projects-web",
		"scope": "projects:read documents:write",
		"iat": 1776247200,
		"exp": 1776247500,
		"jti": "tok_7b3e90a1"
	}
}`}</Code>
              <p>
                Put stable IDs in the token, not names, email addresses, or
                account numbers. Tokens end up in logs, proxies, and bug
                reports. Leave out anything that changes often, because the
                token keeps the old value until it expires.
              </p>
              <h4>Verify in this order</h4>
              <Figure caption="Figure 4.1. The service verifies tokens with cached public keys, so it does not call the identity server on every request.">
                <JwtVerification />
              </Figure>
              <ol>
                <li>
                  <strong>
                    Algorithm (<code>alg</code>).
                  </strong>{" "}
                  Accept only the algorithms in your own configuration, such as{" "}
                  <code>RS256</code>. Never let the token&apos;s header choose.
                  Otherwise an attacker can send <code>alg: none</code>, or sign
                  with your public key as an <code>HS256</code> secret. The
                  second attack is called key confusion.
                </li>
                <li>
                  <strong>
                    Key (<code>kid</code>).
                  </strong>{" "}
                  Find the <code>kid</code> in the cached JSON Web Key Set
                  (JWKS). Refresh the cache when the <code>kid</code> is
                  unknown, but limit how often. Otherwise random values make you
                  flood the identity server.
                </li>
                <li>
                  <strong>Signature.</strong> Verify it before you trust any
                  claim.
                </li>
                <li>
                  <strong>
                    Issuer and audience (<code>iss</code>, <code>aud</code>).
                  </strong>{" "}
                  Match <code>iss</code> exactly and find your API in{" "}
                  <code>aud</code>. Without the audience check, a token for
                  another API works on yours.
                </li>
                <li>
                  <strong>Time claims.</strong> Check <code>exp</code> and{" "}
                  <code>nbf</code>, with at most 60 seconds of clock skew.
                </li>
                <li>
                  <strong>
                    Type and scope (<code>typ</code>, <code>scope</code>).
                  </strong>{" "}
                  Require <code>at+jwt</code> if your server sets it, so that an
                  ID token cannot pass as an access token. Then check the scope.
                </li>
              </ol>
              <p>
                Use a maintained library and configure it. Many libraries check
                the signature and expiry but skip the audience until you ask.
              </p>
              <h4>How to check it</h4>
              <p>
                Write a test for each step with one wrong value: another
                audience, an expired token, an ID token, and{" "}
                <code>alg: none</code>. All of them must return 401.
              </p>
            </Card>
            <Card id="sec-4-2">
              <Table
                head={[
                  "Model",
                  "Validation",
                  "Revocation",
                  "Who can read it",
                  "Use it when",
                ]}
                rows={[
                  [
                    "Signed JWT (JWS)",
                    "Local, with the cached JWKS",
                    "At expiry, or with a revocation list",
                    "Anyone who holds it",
                    "Traffic is high and a delay of a few minutes is acceptable.",
                  ],
                  [
                    "Opaque token",
                    "Introspection (RFC 7662), often cached",
                    "At once, or when the cache expires",
                    "Nobody. It has no claims.",
                    "Access must stop immediately.",
                  ],
                  [
                    "Phantom token",
                    "Introspection at the gateway, then a local JWT check",
                    "Almost at once, at the gateway",
                    "Internal services only",
                    "Clients must not read claims, but services need them.",
                  ],
                  [
                    "Encrypted JWT (JWE)",
                    "Local, after decryption",
                    "At expiry",
                    "Only the holder of the decryption key",
                    "Sensitive claims must pass through systems you do not control.",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-4-3">
              <p>
                Keep access tokens between 5 and 15 minutes. That is the longest
                a stolen JWT works without a revocation list. Refresh tokens
                live longer, so use <strong>refresh token rotation</strong>:
                give a new one on every use. If an old one comes back, someone
                copied it. Revoke the whole token family, which means every
                token from that sign-in.
              </p>
              <Warning title="Two tabs can look like theft">
                Two tabs or a retry can send the same refresh token at nearly
                the same moment. Strict reuse detection then signs out a real
                user. Send one refresh at a time from the client, or allow a
                grace period of a few seconds.
              </Warning>
              <h4>Rotate the signing key without failed requests</h4>
              <ol>
                <li>
                  Publish the new public key in the JWKS under a new{" "}
                  <code>kid</code>. Keep signing with the old key.
                </li>
                <li>Wait longer than every service caches the JWKS.</li>
                <li>Start signing with the new key.</li>
                <li>
                  Remove the old key after the last token signed with it has
                  expired.
                </li>
              </ol>
              <p>
                Practice the rotation in staging. It shows which services read
                their keys only at startup.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-5"
            lead="WSO2 Identity Server signs users in, connects outside identity providers, and issues the tokens. Small settings here affect every app behind it."
          >
            <MentalModel
              title={"WSO2 IS as the identity hub"}
              topic={"WSO2 Identity Server"}
              note={"connects user stores to every app and gateway"}
              root={[
                "WSO2 Identity Server",
                "inbound protocol, authentication steps, claim mapping, then token issuance",
              ]}
              parts={[
                [
                  "Applications (service providers)",
                  "OAuth 2.0 and OIDC clients, callback URLs, grants, and token lifetimes",
                ],
                [
                  "User stores and federated IdPs",
                  "JDBC, LDAP, or AD stores, plus external OIDC and SAML providers",
                ],
                [
                  "Claim dialects and OIDC scopes",
                  "map local wso2.org/claims attributes to the claims in tokens",
                ],
              ]}
              rule={
                "Keep attributes in the local claim dialect once, then release only the claims that each app needs."
              }
              hook={
                "Store once in the user store, map once in the claim dialect, release per application."
              }
              plain={
                "It reads users from many directories and issues tokens in one standard format."
              }
            />
            <Card id="sec-5-1">
              <Table
                head={[
                  "Concept",
                  "What it is",
                  "What to choose",
                  "What goes wrong",
                ]}
                rows={[
                  [
                    "Resident IdP",
                    "Identity Server itself: issuer URL, signing key, and session timeout",
                    <>
                      One public host name, set explicitly. It becomes part of{" "}
                      <code>iss</code>.
                    </>,
                    "An internal host name leaks into tokens, and every issuer check fails.",
                  ],
                  [
                    "Application (service provider)",
                    "One web app, mobile app, or M2M client",
                    "Only the grants that it uses, and full callback URLs for each environment.",
                    "A loose callback pattern sends codes to a site you do not own.",
                  ],
                  [
                    "Federated IdP (connection)",
                    "An outside provider, such as Microsoft Entra ID or a partner",
                    "Map its claims to the local dialect. Use just-in-time (JIT) provisioning only if you need local users.",
                    "Matching accounts by an unverified email address lets one person take over another account.",
                  ],
                  [
                    "User store",
                    "JDBC, LDAP, or Active Directory. One primary, plus secondary stores",
                    "Read-only LDAP for staff. A separate store for customers.",
                    "One store for both means one password policy for both.",
                  ],
                  [
                    "Claim dialect and OIDC scopes",
                    "The mapping from local attributes to token claims",
                    "The few claims that the app needs, released through scopes.",
                    "Tokens grow until a proxy rejects the header.",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-5-2">
              <p>
                <strong>Adaptive authentication</strong> chooses the steps at
                sign-in time. Step 1 is a password or a passkey. Step 2 is a
                second factor (MFA), such as TOTP, and it runs only when the
                risk is higher.
              </p>
              <p>
                People who get a code prompt at every sign-in start to approve
                without reading. Ask for <strong>step-up authentication</strong>{" "}
                when it matters: an admin role, a new device, or a large
                transfer. WSO2 runs a short script between the sign-in steps:
              </p>
              <Code>{`var groupsToStepUp = ['admin', 'approver'];

var onLoginRequest = function (context) {
	executeStep(1, {
		onSuccess: function (context) {
			var user = context.currentKnownSubject;
			if (isMemberOfAnyOfGroups(user, groupsToStepUp)) {
				executeStep(2);
			}
		}
	});
};`}</Code>
              <p>
                This follows WSO2&apos;s{" "}
                <a href="https://is.docs.wso2.com/en/latest/guides/authentication/conditional-auth/group-based-template/">
                  group-based template
                </a>
                . Prefer passkeys (FIDO2) or an authenticator app for the second
                step. Text messages can be redirected by someone who takes over
                the phone number.
              </p>
              <p>
                The API must be able to see that the second step happened. Read
                the methods from the <code>amr</code> claim, or the assurance
                level from <code>acr</code>, before a sensitive action. If the
                claim is missing, send the user back to sign in with more.
              </p>
            </Card>
            <Card id="sec-5-3">
              <p>
                If one key pair does both jobs, renewing the TLS certificate can
                also change the key that signs tokens. Every token issued before
                the renewal then fails. WSO2{" "}
                <a href="https://is.docs.wso2.com/en/latest/deploy/security/keystores/">
                  recommends three separate keystores
                </a>{" "}
                in production:
              </p>
              <ul>
                <li>
                  <strong>
                    <code>[keystore.primary]</code>.
                  </strong>{" "}
                  Signs tokens and SAML messages.
                </li>
                <li>
                  <strong>
                    <code>[keystore.tls]</code>.
                  </strong>{" "}
                  Serves HTTPS, with a certificate from a certificate authority.
                </li>
                <li>
                  <strong>
                    <code>[keystore.internal]</code>.
                  </strong>{" "}
                  Encrypts stored passwords and other internal data.
                </li>
              </ul>
              <p>
                Replace the default <code>wso2carbon</code> keys and passwords
                before you go live. They ship with the product, so everyone has
                them.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-6"
            lead="The control plane is where you define APIs and keys. The data plane is the gateway that checks every request and forwards it."
          >
            <MentalModel
              title={"The control plane configures, the data plane enforces"}
              topic={"WSO2 API Manager 4.x"}
              note={"gateways scale apart from the admin portals"}
              root={[
                "WSO2 APIM",
                "design an API once, then deploy a revision to the gateways",
              ]}
              parts={[
                [
                  "Control plane (Publisher, Developer Portal, Key Manager, Traffic Manager)",
                  "API lifecycle, subscriptions, OAuth clients, and rate-limit decisions",
                ],
                [
                  "Data plane (API Gateway)",
                  "TLS, token check, scopes, throttling, mediation, and routing to the backend",
                ],
              ]}
              rule={
                "Keep the gateway path fast: verify tokens locally with the cached JWKS, and receive throttle decisions as events."
              }
              hook={
                "The Publisher defines, the Portal subscribes, the Traffic Manager counts, the gateway enforces."
              }
              plain={
                "You can lose the portals for an hour and API calls still work. If you lose the gateway, everything stops."
              }
            />
            <Card id="sec-6-1">
              <Table
                head={["Component", "Plane", "What it does", "If it is down"]}
                rows={[
                  [
                    "Publisher",
                    "Control",
                    "Creates APIs from OpenAPI files, with scopes, policies, and revisions.",
                    "You cannot change APIs. Live traffic continues.",
                  ],
                  [
                    "Developer Portal",
                    "Control",
                    "Lets teams register applications, create keys, and subscribe.",
                    "No new subscriptions. Live traffic continues.",
                  ],
                  [
                    "Key Manager",
                    "Control",
                    "Issues tokens, or connects to a server that does, such as WSO2 IS.",
                    "No new tokens. JWTs keep working until they expire.",
                  ],
                  [
                    "Traffic Manager",
                    "Control",
                    "Counts requests and sends throttle decisions to the gateways.",
                    "Rate limits stop being accurate.",
                  ],
                  [
                    "API Gateway",
                    "Data",
                    "Checks, throttles, and forwards every request.",
                    "All API calls fail. Run at least two.",
                  ],
                ]}
              />
              <p>
                Rate limits protect the services behind the gateway. They are
                counted across gateways with a short delay, so a burst can go
                slightly over. Do not use them as an exact quota for billing.
              </p>
            </Card>
            <Card id="sec-6-2">
              <p>
                Every request passes through an ordered chain of handlers.
                Authentication comes first, then throttling, then{" "}
                <strong>mediation</strong>, which changes headers or the body
                before the request goes on.
              </p>
              <Figure caption="Figure 6.1. The gateway handlers run in order. A request that fails one step never reaches the next.">
                <GatewayPipeline />
              </Figure>
              <h4>Pass the user to the backend</h4>
              <p>
                The gateway can send the service a <strong>backend JWT</strong>,
                which it signs itself, in the <code>X-JWT-Assertion</code>{" "}
                header.{" "}
                <a href="https://apim.docs.wso2.com/en/latest/api-gateway/passing-enduser-attributes-to-the-backend-via-api-gateway/">
                  This token is off by default
                </a>
                . Turn it on in <code>deployment.toml</code> on every gateway:
              </p>
              <Code>{`[apim.jwt]
enable = true
encoding = "base64url"`}</Code>
              <Warning title="Set the encoding, even if your first service works without it">
                Without the second setting, WSO2 encodes this token as plain
                Base64. The JWT standard uses Base64Url. Some libraries accept
                both, but stricter ones, such as those in Go, reject the token.
                The first service in another language then fails with an error
                that is hard to trace back to this setting.
              </Warning>
            </Card>
          </Section>
          <Section
            id="sec-7"
            lead="Follow one request from sign-in to the microservice and see who checks what. The last check, record ownership, is the one attackers look for first."
          >
            <Card id="sec-7-1">
              <p>
                The identity server issues the token. The gateway checks it and
                forwards the request with a backend JWT. The microservice
                verifies that JWT and checks who owns the record.
              </p>
              <Figure caption="Figure 7.1. WSO2 IS issues the token, WSO2 APIM checks it, and the microservice checks record ownership.">
                <RequestLifecycle />
              </Figure>
              <h4>Connect WSO2 IS as the Key Manager</h4>
              <p>
                Add WSO2 IS as a Key Manager in the APIM Admin Portal. APIM then
                creates OAuth clients there through Dynamic Client Registration
                (DCR). For version 7, use the{" "}
                <a href="https://apim.docs.wso2.com/en/latest/api-security/key-management/third-party-key-managers/configure-wso2is7-connector/">
                  WSO2 Identity Server 7 connector
                </a>
                . Import the discovery URL, then check these values by hand:
              </p>
              <Code>{`Issuer               https://id.example.com/oauth2/token
Client registration  https://id.example.com/api/identity/oauth2/dcr/v1.1/register
Token                https://id.example.com/oauth2/token
Revoke               https://id.example.com/oauth2/revoke
Introspection        https://id.example.com/oauth2/introspect
UserInfo             https://id.example.com/scim2/Me
JWKS                 https://id.example.com/oauth2/jwks`}</Code>
              <p>
                WSO2&apos;s guide says to set the UserInfo value yourself,
                because the import fills in a different address. The issuer must
                match the <code>iss</code> in the tokens exactly, including the
                path.
              </p>
              <p>
                Give each environment its own Key Manager and signing key. If
                staging and production trust the same key, production accepts a
                staging token.
              </p>
              <h4>How to check it</h4>
              <p>
                Revoke a token and call the API with it. If the call still works
                after a few seconds, the gateway is not receiving revocation
                events.
              </p>
            </Card>
            <Card id="sec-7-2">
              <h4>Verify the backend JWT</h4>
              <p>
                The gateway signs this token with its own key, not with Identity
                Server&apos;s. Configure the JWT library of the service with
                these values:
              </p>
              <ul>
                <li>
                  <strong>Header.</strong> Read the token from{" "}
                  <code>X-JWT-Assertion</code>, not from{" "}
                  <code>Authorization</code>.
                </li>
                <li>
                  <strong>Key set.</strong> Use the JWKS of the gateway, such as{" "}
                  <code>https://gateway.example.internal:8243/jwks</code>.
                </li>
                <li>
                  <strong>Issuer.</strong> Require{" "}
                  <code>wso2.org/products/am</code>, which is the default issuer
                  of the gateway.
                </li>
                <li>
                  <strong>Default.</strong> Refuse every request that has no
                  valid token.
                </li>
              </ul>
              <p>
                Require mTLS between the gateway and the service as well, or use
                a network policy that lets only the gateway in. The signature
                proves who wrote the token. It does not stop someone inside the
                network from replaying one.
              </p>
              <h4>Check ownership to prevent BOLA</h4>
              <p>
                <strong>Broken object level authorization (BOLA)</strong>, also
                called IDOR, is{" "}
                <a href="https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/">
                  the first risk in the OWASP API Security Top 10
                </a>
                .
              </p>
              <p>
                A user calls <code>/documents/41</code>, then tries{" "}
                <code>/documents/42</code>. The token is valid and the scope is
                right, so the gateway lets both through. Put the owner in the
                query, so that a record that belongs to someone else is never
                loaded:
              </p>
              <Code>{`SELECT * FROM documents
WHERE id = :id
  AND owner = :enduser   -- from the verified token, never from the request`}</Code>
              <ul>
                <li>
                  <strong>Claim name.</strong> WSO2 documents the user as{" "}
                  <code>http://wso2.org/claims/enduser</code>. Print one real
                  token in a test environment before you rely on{" "}
                  <code>sub</code>.
                </li>
                <li>
                  <strong>Claim value.</strong> It can end with a tenant name,
                  such as <code>@carbon.super</code>. Compare it with the same
                  form that you store.
                </li>
                <li>
                  <strong>Status code.</strong> Return 404, not 403. A 403 tells
                  the caller that the record exists.
                </li>
              </ul>
              <h4>How to check it</h4>
              <p>
                For every endpoint that takes an ID, write a test with two
                users. User A creates a record and user B asks for it. Include
                list, export, and delete endpoints, which are often forgotten.
              </p>
            </Card>
            <Card id="sec-7-3">
              <p>
                A normal <strong>bearer token</strong> works for whoever holds
                it. For payments, health data, or partner APIs, use a{" "}
                <strong>sender-constrained token</strong>, which is bound to a
                key that only the real client has. The <code>cnf</code>{" "}
                (confirmation) claim holds a thumbprint of that key. A copied
                token does not work without it.
              </p>
              <Table
                head={["Method", "How it binds", "Use it for"]}
                rows={[
                  [
                    "mTLS (RFC 8705)",
                    "The token stores a hash of the client's certificate.",
                    "Services and partners that can manage certificates.",
                  ],
                  [
                    "DPoP (RFC 9449)",
                    "The client signs a small proof for each request with its own key.",
                    "Mobile apps and other clients without certificates.",
                  ],
                  [
                    "Device attestation",
                    "Apple or Google confirms that a real copy of the app sent the request.",
                    "Slowing down scripts and modified apps. It adds to sign-in and never replaces it.",
                  ],
                ]}
              />
              <p>
                Check that every hop supports the method before you choose it.
                If a proxy ends TLS before the gateway, the gateway cannot see
                the client certificate. With DPoP, a proxy that rewrites the URL
                breaks the proof.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-8"
            lead="Recommended defaults for OAuth 2.0, OIDC, JWTs, WSO2 IS, and WSO2 APIM."
          >
            <Table
              head={["Decision", "Default", "Avoid", "Why"]}
              rows={[
                [
                  "User sign-in",
                  <>
                    Authorization code + PKCE (<code>S256</code>)
                  </>,
                  "Implicit, password (ROPC)",
                  "Tokens stay out of URLs, and MFA, SSO, and passkeys work.",
                ],
                [
                  "Service-to-service",
                  <>
                    Client credentials with mTLS or <code>private_key_jwt</code>
                  </>,
                  "Long-lived shared API keys",
                  "Tokens are short-lived, scoped, and tied to one client ID.",
                ],
                [
                  "JWT signing",
                  <>
                    <code>RS256</code> or <code>ES256</code>
                  </>,
                  <>
                    <code>HS256</code> across services, <code>alg: none</code>
                  </>,
                  "Services can verify with the public key but cannot sign.",
                ],
                [
                  "Access token lifetime",
                  "5 to 15 minutes",
                  "JWTs that live for a day",
                  "A stolen token stops working soon.",
                ],
                [
                  "Refresh tokens",
                  "Rotation with reuse detection",
                  "Refresh tokens that never change or expire",
                  "Reuse reveals a stolen token.",
                ],
                [
                  "Browser apps",
                  <>
                    BFF with a <code>__Host-</code> cookie,{" "}
                    <code>HttpOnly</code> and <code>SameSite=Strict</code>
                  </>,
                  <>
                    Tokens in <code>localStorage</code>
                  </>,
                  "An injected script cannot copy the tokens.",
                ],
                [
                  "Key rotation",
                  <>
                    Publish the new <code>kid</code>, wait, switch, then remove
                    the old one
                  </>,
                  "Overwriting the active key",
                  "No request fails during the change.",
                ],
                [
                  "Keystores",
                  "Separate keys for TLS, signing, and internal data",
                  "One keystore for everything",
                  "A TLS renewal does not break tokens.",
                ],
                [
                  "Gateway to backend",
                  <>
                    mTLS and a signed <code>X-JWT-Assertion</code>
                  </>,
                  "Plain headers with a user ID",
                  "The service can prove who sent the request.",
                ],
                [
                  "Record access",
                  "The owner is part of every query",
                  "Trusting the scope check alone",
                  "It prevents BOLA.",
                ],
              ]}
            />
          </Section>
          <Section
            id="sec-9"
            lead="Run these checks before an identity or API gateway setup goes live."
          >
            <Checklist
              items={[
                [
                  "JWT verification is strict",
                  <>
                    A wrong <code>aud</code>, a wrong <code>typ</code>, an
                    expired token, and <code>alg: none</code> all return 401.
                  </>,
                ],
                [
                  "PKCE and redirect URIs are enforced",
                  <>
                    A changed <code>code_verifier</code> is refused. So is a
                    redirect URI with one extra character.
                  </>,
                ],
                [
                  "Browser storage holds no token",
                  <>
                    <code>localStorage</code> and <code>document.cookie</code>{" "}
                    show nothing useful.
                  </>,
                ],
                [
                  "Refresh token reuse is detected",
                  "Send an old refresh token twice. Both tokens stop working.",
                ],
                [
                  "Logout reaches every app",
                  "Sign out of one app. The other one asks for sign-in.",
                ],
                [
                  "Revocation reaches the gateway",
                  "A revoked token fails within a few seconds.",
                ],
                [
                  "Environments do not trust each other",
                  "A staging token fails in production.",
                ],
                [
                  "The backend accepts only the gateway",
                  "A direct call to the service is refused.",
                ],
                [
                  "Record ownership is checked",
                  "User B gets 404 for the record of user A, on read, list, export, and delete.",
                ],
                [
                  "Default keys are gone",
                  "No keystore or password from the WSO2 download is still in use.",
                ],
              ]}
            />
          </Section>
        </div>
      </main>
    </>
  );
}
