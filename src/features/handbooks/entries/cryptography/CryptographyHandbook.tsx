import { ClockIcon } from "../../components/Icons";
import { HeroGlyphs } from "../../components/HeroGlyphs";
import { TopicOverview } from "../../components/TopicOverview";
import { TopicRoadmap } from "../../components/TopicRoadmap";
import { getHandbookBySlug } from "../../registry";
import {
  AeadPipelineDiagram,
  AvalancheBirthdayDiagram,
  DiffieHellmanDiagram,
  EllipticCurveDiagram,
  HmacVerificationDiagram,
  SignatureFlowsDiagram,
  TlsHandshakeDiagram,
  TransformationsDiagram,
  TrustChainDiagram,
} from "./diagrams/CryptoDiagrams";

export function CryptographyHandbook() {
  return (
    <>
      {/* HERO HEADER */}
      <header id="top" className="hero wash">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1>Cryptography Handbook</h1>
            <p className="hero__lead">
              A practical technical reference covering security properties,
              encoding vs. hashing vs. encryption, key spaces, symmetric ciphers
              and modes, RSA and DSA math, Diffie-Hellman forward secrecy,
              elliptic curves, post-quantum standards, PKI, and TLS 1.3.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />
                ~{getHandbookBySlug("cryptography")?.readingTimeMinutes} min read
              </span>
              <span className="hero__meta-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero__meta-item num">9 chapters</span>
            </div>
          </div>

          <HeroGlyphs handbook="cryptography" />

          <div className="hero__card">
            <h3>Contents</h3>
            <ul className="hero__toc">
              <li>
                <a href="#sec-1">
                  <span>01</span> Core Concepts &amp; Encoding vs. Hashing vs.
                  Encryption
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> Hashing &amp; Secret Keys
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> Symmetric Cryptography
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> Asymmetric Cryptography &amp; Digital
                  Signatures
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> Key Exchange &amp; Forward Secrecy
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> Elliptic Curve &amp; Post-Quantum Cryptography
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> PKI, Certificates &amp; TLS 1.3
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
          topic="Cryptography"
          lead="What to learn, and in what order. Follow the line down. Every box opens the part of this handbook that explains it."
          stages={[
            {
              name: "The basics",
              stops: [
                {
                  name: "Security goals",
                  at: "sec-1-1",
                  left: {
                    title: "Three different jobs",
                    topics: [
                      ["Encoding", "sec-1-2"],
                      ["Hashing", "sec-1-2"],
                      ["Encryption", "sec-1-2"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Confidentiality", "sec-1-1"],
                      ["Integrity", "sec-1-1"],
                      ["Authentication", "sec-1-1"],
                      ["Non-repudiation", "sec-1-1"],
                      ["Forward secrecy", "sec-1-1", "later"],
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
                      ["MD5", "sec-2-3", "old"],
                      ["SHA-1", "sec-2-3", "old"],
                    ],
                  },
                },
                {
                  name: "Secret keys",
                  at: "sec-2-4",
                  right: {
                    topics: [
                      ["Key space", "sec-2-4"],
                      ["128 vs 256 bits", "sec-2-4"],
                      ["Kerckhoffs's principle", "sec-1-3"],
                      ["IND-CPA and IND-CCA2", "sec-1-3", "later"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can pick the right tool for a job, and explain why Base64 protects nothing.",
            },
            {
              name: "One shared key",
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
                      ["Nonce / IV", "sec-3-2"],
                      ["Padding oracle", "sec-3-2", "later"],
                    ],
                  },
                },
                {
                  name: "Message authentication",
                  at: "sec-3-3",
                  left: {
                    topics: [
                      ["Man-in-the-middle", "sec-3-3"],
                      ["HMAC", "sec-3-3"],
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
                      ["Argon2id", "sec-3-4"],
                      ["Salt", "sec-3-4"],
                      ["Pepper", "sec-3-4", "later"],
                      ["scrypt", "sec-3-4", "later"],
                      ["bcrypt", "sec-3-4", "later"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can encrypt data so changes are caught, and store passwords safely.",
            },
            {
              name: "Key pairs",
              stops: [
                {
                  name: "Public and private keys",
                  at: "sec-4-1",
                  left: {
                    title: "RSA",
                    topics: [
                      ["RSA-OAEP", "sec-4-2"],
                      ["Hybrid encryption", "sec-4-2"],
                      ["Small-prime RSA", "sec-4-2", "later"],
                    ],
                  },
                },
                {
                  name: "Digital signatures",
                  at: "sec-4-3",
                  left: {
                    topics: [
                      ["Hash, then sign", "sec-4-3"],
                      ["Nonce reuse", "sec-4-3"],
                      ["RFC 6979", "sec-4-3", "later"],
                    ],
                  },
                  right: {
                    title: "Algorithms",
                    topics: [
                      ["Ed25519", "sec-4-3"],
                      ["ECDSA", "sec-4-3"],
                      ["RSA-PSS", "sec-4-2", "later"],
                      ["DSA", "sec-4-3", "old"],
                    ],
                  },
                },
                {
                  name: "Key exchange",
                  at: "sec-5",
                  left: {
                    title: "Methods",
                    topics: [
                      ["X25519", "sec-8"],
                      ["ECDHE", "sec-5"],
                      ["Static RSA", "sec-5-1", "old"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Diffie-Hellman", "sec-5-3"],
                      ["Shared secret", "sec-5-1"],
                      ["Forward secrecy", "sec-5"],
                      ["Harvest now, decrypt later", "sec-5-1", "later"],
                    ],
                  },
                },
                {
                  name: "Elliptic curves",
                  at: "sec-6-1",
                  right: {
                    topics: [
                      ["Curve25519", "sec-6-1"],
                      ["P-256", "sec-6-1"],
                      ["Key sizes vs RSA", "sec-6-1", "later"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can explain how two strangers agree on a secret and prove who signed something.",
            },
            {
              name: "In production",
              stops: [
                {
                  name: "Certificates",
                  at: "sec-7-1",
                  left: {
                    topics: [
                      ["X.509", "sec-7-1"],
                      ["Root CA", "sec-7"],
                      ["Intermediate CA", "sec-7"],
                    ],
                  },
                  right: {
                    title: "Revocation",
                    topics: [
                      ["Short-lived certificates", "sec-7-1"],
                      ["OCSP Stapling", "sec-7-1", "later"],
                      ["CRL", "sec-7-1", "later"],
                    ],
                  },
                },
                {
                  name: "TLS 1.3",
                  at: "sec-7-2",
                  right: {
                    topics: [
                      ["Key share", "sec-7-2"],
                      ["Certificate and signature", "sec-7-2"],
                      ["HKDF key schedule", "sec-7-2"],
                      ["AEAD records", "sec-7-2"],
                    ],
                  },
                },
                {
                  name: "Post-quantum",
                  at: "sec-6-2",
                  left: {
                    title: "NIST standards",
                    topics: [
                      ["ML-KEM", "sec-6-2"],
                      ["ML-DSA", "sec-6-2", "later"],
                      ["SLH-DSA", "sec-6-2", "later"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Hybrid key exchange", "sec-6-2"],
                      ["Shor's algorithm", "sec-6-2", "later"],
                      ["Grover's algorithm", "sec-6-2", "later"],
                    ],
                  },
                },
                {
                  name: "Defaults and checklist",
                  at: "sec-8",
                  left: {
                    topics: [
                      ["Quick-pick defaults", "sec-8"],
                      ["Security checklist", "sec-9"],
                    ],
                  },
                },
              ],
              checkpoint:
                "At this point you can review a real system: compare it with the defaults, then go through the checklist.",
            },
          ]}
        />

        <div className="container">

        {/* SECTION 1: CORE CONCEPTS & ENCODING VS. HASHING VS. ENCRYPTION */}
        <section id="sec-1" className="section">
          <div className="section__head">
            <div className="section__num">01</div>
            <div>
              <h2>Core Concepts &amp; Encoding vs. Hashing vs. Encryption</h2>
              <p className="section__sub">
                Five core security properties, data transformation pipelines,
                JWT anatomy, and foundational security models.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Encoding vs. Hashing vs. Encryption
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Data Transformations{" "}
                  <span>· three operations that look similar on the wire</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Original Data (Plaintext)</div>
                  <div className="mm-node-desc">
                    choose the operation that matches your actual security goal
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Encoding (Base64, UTF-8, Hex)
                    </div>
                    <div className="mm-node-desc">
                      format translation — publicly reversible, zero security
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">Hashing (SHA-256, SHA-3)</div>
                    <div className="mm-node-desc">
                      one-way fingerprint — detects changes (Integrity)
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Encryption (AES, ChaCha20, RSA)
                    </div>
                    <div className="mm-node-desc">
                      keyed reversible lock — hides content (Confidentiality)
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Encoding solves transport formatting, hashing solves
                    integrity, and keyed encryption solves confidentiality.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Encode to ship, hash to check, encrypt to hide.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    Base64 looks like gibberish to a human, but any tool decodes
                    it instantly without a key. Always identify which security
                    property you actually need before picking a tool.
                  </div>
                </div>
              </div>
            </div>

            {/* 1.1 Five Core Security Properties */}
            <div id="sec-1-1" className="card">
              <h3>1.1 The Five Core Security Properties</h3>
              <p>
                Every cryptographic mechanism exists to guarantee one or more of
                five concrete properties. Confusing them is the root cause of
                most protocol bugs.
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>Exact Technical Meaning</th>
                      <th>Provided By</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Confidentiality</strong>
                      </td>
                      <td>
                        Only authorized key-holders can read the original
                        plaintext—both in transit across a network and at rest
                        on disk (sending encrypted files to your future self).
                      </td>
                      <td>Symmetric &amp; Asymmetric Encryption</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Integrity</strong>
                      </td>
                      <td>
                        Guarantees data has not changed since creation. Plain
                        hashing catches accidental corruption; MACs and
                        Signatures catch active tampering.
                      </td>
                      <td>Hashing (accidental), MAC/HMAC, Signatures</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Authentication</strong>
                      </td>
                      <td>
                        Proves who created the message or tag—either a peer
                        holding the shared secret key (MAC) or the sole holder
                        of a Private Key (Signature).
                      </td>
                      <td>MAC/HMAC, Digital Signatures</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Non-Repudiation</strong>
                      </td>
                      <td>
                        The sender cannot plausibly deny creating a message.
                        Only Digital Signatures provide this; MACs cannot
                        because both peers share the identical key.
                      </td>
                      <td>Digital Signatures only</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Forward Secrecy (PFS)</strong>
                      </td>
                      <td>
                        Past recorded traffic remains unreadable even if
                        long-term private keys are stolen years later, because
                        session key material cannot be recreated.
                      </td>
                      <td>
                        Ephemeral DH (<code>DHE</code> / <code>ECDHE</code>)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 1.2 Encoding vs Hashing vs Encryption + JWT */}
            <div id="sec-1-2" className="card">
              <h3>1.2 Encoding vs. Hashing vs. Encryption</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap" style={{ marginBottom: 16 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Operation</th>
                      <th>Reversible?</th>
                      <th>Key?</th>
                      <th>Security Goal</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Encoding</strong>
                      </td>
                      <td>Yes (publicly)</td>
                      <td>No</td>
                      <td>
                        <span className="tag tag--bad">None (formatting)</span>
                      </td>
                      <td>
                        <code>Base64</code>, <code>Base64Url</code>,{" "}
                        <code>UTF-8</code>, <code>Hex</code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Hashing</strong>
                      </td>
                      <td>No (one-way)</td>
                      <td>No</td>
                      <td>
                        <span className="tag">Accidental Integrity</span>
                      </td>
                      <td>
                        <code>SHA-256</code>, <code>SHA-3</code>,{" "}
                        <code>BLAKE3</code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Encryption</strong>
                      </td>
                      <td>Yes (with key)</td>
                      <td>Yes</td>
                      <td>
                        <span className="tag tag--good">Confidentiality</span>
                      </td>
                      <td>
                        <code>AES-GCM</code>, <code>ChaCha20</code>,{" "}
                        <code>RSA-OAEP</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="callout" style={{ marginBottom: 16 }}>
                <div className="callout__label">
                  Practical Note · JWT Anatomy
                </div>
                <h3>
                  Standard JWTs (JWS) Are Encoded &amp; Signed — NOT Encrypted
                </h3>
                <p>
                  A standard JWT has three dot-separated segments:{" "}
                  <code>header.payload.signature</code>. Both the header and
                  payload are plain JSON converted with <code>Base64Url</code>{" "}
                  encoding—anyone who intercepts the token can decode and read
                  the payload immediately. The signature (
                  <code>HMAC-SHA256</code> or <code>ECDSA</code>) only prevents
                  tampering. If you need confidentiality, use{" "}
                  <strong>JWE</strong> or store sensitive claims server-side.
                </p>
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <TransformationsDiagram />
              </div>
              <div className="diagram-caption">
                Figure 1.1 — Encoding, Hashing, and Encryption pipelines
                compared side-by-side.
              </div>
            </div>

            {/* 1.3 Security Models & Foundations */}
            <div id="sec-1-3" className="card">
              <h3>1.3 Security Models &amp; Foundations</h3>
              <ul>
                <li>
                  <strong>Kerckhoffs&apos;s Principle:</strong> A
                  cryptosystem must remain secure even if everything about the
                  algorithm is public, except the secret key. Never rely on
                  &quot;security through obscurity.&quot;
                </li>
                <li>
                  <strong>Computational Security:</strong> Practical ciphers do
                  not claim infinite-compute perfection (unlike an impractical
                  One-Time Pad); instead they ensure breaking the cipher
                  requires infeasible work (e.g., 2<sup>128</sup> operations).
                </li>
                <li>
                  <strong>IND-CPA &amp; IND-CCA2:</strong> Under{" "}
                  <em>Chosen-Plaintext Attack (CPA)</em>, encrypting the same
                  message twice must produce different ciphertexts (achieved via
                  random IVs/nonces). Under{" "}
                  <em>Chosen-Ciphertext Attack (CCA2)</em>, security holds even
                  if an attacker submits modified ciphertexts to a decryption
                  oracle (achieved via AEAD).
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: HASHING & SECRET KEYS */}
        <section id="sec-2" className="section">
          <div className="section__head">
            <div className="section__num">02</div>
            <div>
              <h2>Hashing &amp; Secret Keys</h2>
              <p className="section__sub">
                How digests work, one-way vs. brute-forceable inputs, Birthday
                Paradox bounds, hash families, and binary key-space math.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Digital Fingerprints &amp; Key Space
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Base Ingredients{" "}
                  <span>
                    · fingerprints for integrity, random bits for secrecy
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Hashing + Secret Keys</div>
                  <div className="mm-node-desc">
                    the two foundational primitives behind every higher-level
                    protocol
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">Hash Digest</div>
                    <div className="mm-node-desc">
                      fixed-length output; deterministic, fast, one-way
                      (avalanche effect)
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Secret Key (2<sup>bits</sup> space)
                    </div>
                    <div className="mm-node-desc">
                      random bitstring kept private; every added bit doubles
                      brute-force cost
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Same input always yields the exact same digest; every key
                    can theoretically be brute-forced, so bit length makes
                    guessing infeasible.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;One-way does not mean un-guessable; collisions cost 2
                    <sup>n/2</sup>.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    You cannot reverse a hash back into its input, but if the
                    input is short or predictable (like a weak password), an
                    attacker can hash guesses until one matches.
                  </div>
                </div>
              </div>
            </div>

            {/* 2.1 How Hashing Forms a Digest */}
            <div id="sec-2-1" className="grid-2">
              <div className="callout">
                <div className="callout__label">
                  2.1 Worked Example · What Forms a Digest
                </div>
                <h3>Toy Hash: Alphabet Position Sum</h3>
                <p>
                  Map <code>a=1, b=2, ..., z=26</code> and sum the letters:
                </p>
                <div className="math-box">{`"hello" → 8 + 5 + 12 + 12 + 15 = 52\n"cello" → 3 + 5 + 12 + 12 + 15 = 47`}</div>
                <p style={{ marginTop: 10 }}>
                  Changing one letter changes the digest. You cannot
                  mathematically reverse <code>47</code> back to{" "}
                  <code>&quot;cello&quot;</code>, <strong>but</strong> you can
                  brute-force all 5-letter words to find{" "}
                  <code>&quot;cello&quot;</code> plus colliding words that also
                  sum to <code>47</code>.
                </p>
              </div>

              <div className="card">
                <h3>Determinism, Avalanche &amp; CLI Note</h3>
                <p>
                  Real cryptographic hashes like <code>SHA-256</code> exhibit
                  the <strong>avalanche effect</strong>: flipping 1 input bit
                  scrambles ~50% of all 256 output bits.
                </p>
                <p>
                  <strong>CLI Note:</strong> <code>echo</code> appends a
                  hidden trailing newline (<code>\n</code>) that changes the
                  digest. Always pass <code>-n</code>:
                </p>
                <pre>
                  <code>{`echo -n "hello" | sha256sum  # exact "hello"\necho "hello"    | sha256sum  # hashes "hello\\n"!`}</code>
                </pre>
              </div>
            </div>

            {/* SVG Diagram 2.1 */}
            <div className="card">
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <AvalancheBirthdayDiagram />
              </div>
              <div className="diagram-caption">
                Figure 2.1 — Avalanche effect in SHA-256 and the Birthday
                Paradox collision bound.
              </div>
            </div>

            {/* 2.2 & 2.3 Hash Properties & Algorithms */}
            <div id="sec-2-2" className="card">
              <h3>
                2.2 Three Cryptographic Hash Properties &amp; Birthday Paradox
              </h3>
              <ul>
                <li>
                  <strong>
                    Pre-image Resistance (2<sup>n</sup>):
                  </strong>{" "}
                  Given digest <code>h</code>, it is infeasible to find any
                  input <code>m</code> such that <code>H(m) = h</code>.
                </li>
                <li>
                  <strong>
                    Second Pre-image Resistance (2<sup>n</sup>):
                  </strong>{" "}
                  Given input <code>m₁</code>, it is infeasible to find a
                  different input <code>m₂ ≠ m₁</code> with{" "}
                  <code>H(m₁) = H(m₂)</code>.
                </li>
                <li>
                  <strong>
                    Collision Resistance (2<sup>n/2</sup>):
                  </strong>{" "}
                  Infeasible to find <em>any</em> two distinct inputs with the
                  same digest. By the Birthday Paradox, <code>SHA-256</code>{" "}
                  provides <strong>128-bit collision resistance</strong> (2
                  <sup>128</sup> work).
                </li>
              </ul>

              <h3 id="sec-2-3" style={{ marginTop: 18 }}>
                2.3 Hash Algorithms
              </h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Digest Size</th>
                      <th>Status</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>MD5 / SHA-1</strong>
                      </td>
                      <td className="num">128 / 160-bit</td>
                      <td>
                        <span className="tag tag--bad">Broken</span>
                      </td>
                      <td>
                        Practical collisions exist. Never use for security or
                        certificates.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>SHA-2</strong> (<code>SHA-256/384/512</code>)
                      </td>
                      <td className="num">224–512-bit</td>
                      <td>
                        <span className="tag tag--good">Current Standard</span>
                      </td>
                      <td>
                        Global default. Merkle–Damgård construction (use HMAC,
                        not <code>H(key||msg)</code>).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>SHA-3</strong> (<code>Keccak</code>)
                      </td>
                      <td className="num">224–512-bit</td>
                      <td>
                        <span className="tag tag--good">Modern Standard</span>
                      </td>
                      <td>
                        Open public contest winner; Sponge construction is
                        immune to length-extension.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>BLAKE2 / BLAKE3</strong>
                      </td>
                      <td className="num">256-bit+</td>
                      <td>
                        <span className="tag tag--good">High-Speed Modern</span>
                      </td>
                      <td>
                        Fast, parallelizable Merkle-tree hashing with built-in
                        keyed and KDF modes.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.4 Secret Keys & Key Space Math */}
            <div id="sec-2-4" className="card">
              <h3>2.4 Secret Keys &amp; Key Space Math</h3>
              <p>
                Designing secure cryptographic math is hard. Separating a
                publicly vetted algorithm (like <code>AES</code>) from a freshly
                generated secret bitstring lets billions of sessions reuse the
                same math safely. <strong>Symmetric keys</strong> are one
                identical random bitstring on both ends;{" "}
                <strong>Asymmetric key pairs</strong> are two mathematically
                linked keys generated simultaneously.
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Key Size</th>
                      <th>
                        Possible Keys (2<sup>bits</sup>)
                      </th>
                      <th>Security Verdict</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="num">
                        <strong>3-bit</strong>
                      </td>
                      <td className="num">
                        <code>8</code>
                      </td>
                      <td>
                        <span className="tag tag--bad">Toy Example</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="num">
                        <strong>64-bit</strong>
                      </td>
                      <td className="num">
                        <code>1.84 × 10¹⁹</code> (~18 quintillion)
                      </td>
                      <td>
                        <span className="tag tag--warn">Obsolete</span> — 500+
                        yrs at 1B/s, but broken by clusters
                      </td>
                    </tr>
                    <tr>
                      <td className="num">
                        <strong>128-bit</strong>
                      </td>
                      <td className="num">
                        <code>3.4 × 10³⁸</code>
                      </td>
                      <td>
                        <span className="tag tag--good">Classical Floor</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="num">
                        <strong>256-bit</strong>
                      </td>
                      <td className="num">
                        <code>1.15 × 10⁷⁷</code>
                      </td>
                      <td>
                        <span className="tag tag--good">
                          Quantum-Safe Default
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SYMMETRIC CRYPTOGRAPHY */}
        <section id="sec-3" className="section">
          <div className="section__head">
            <div className="section__num">03</div>
            <div>
              <h2>Symmetric Cryptography</h2>
              <p className="section__sub">
                Shared-key encryption, block cipher modes, MAC/HMAC &amp; AEAD,
                PRFs vs. KDFs, and Salt/Nonce/Pepper/Seed disambiguation.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: One Shared Key, Three Jobs
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Symmetric Cryptography{" "}
                  <span>
                    · fast bulk math using the exact same key on both sides
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Shared Secret Key</div>
                  <div className="mm-node-desc">
                    held by both peers; never sent in the clear
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Symmetric Encryption (AES, ChaCha20)
                    </div>
                    <div className="mm-node-desc">
                      bulk Confidentiality — always use an AEAD mode like GCM
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      MAC / HMAC (RFC 2104, Poly1305)
                    </div>
                    <div className="mm-node-desc">
                      keyed Integrity + Authentication against active MITM
                      tampering
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      PRF / KDF (HKDF, Argon2id)
                    </div>
                    <div className="mm-node-desc">
                      expand 1 seed into session keys, or slow down password
                      cracking
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Use AEAD (AES-GCM or ChaCha20-Poly1305) for bulk data, HKDF
                    for key expansion, and Argon2id for passwords.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;ECB leaks patterns, CBC needs a MAC, GCM does
                    both—never reuse a nonce.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    Symmetric ciphers are fast enough for wire-speed internet
                    traffic and full-disk encryption. Mixing encryption and
                    integrity into a single AEAD step eliminates entire classes
                    of padding-oracle and tampering bugs.
                  </div>
                </div>
              </div>
            </div>

            {/* 3.1 Symmetric Encryption */}
            <div id="sec-3-1" className="grid-2">
              <div className="callout">
                <div className="callout__label">
                  3.1 Worked Intuition · Reversible Math
                </div>
                <h3>Symmetric Encryption Mechanics</h3>
                <div className="math-box">{`Encrypt: Plaintext (6) × Key (7) = Ciphertext (42)\nDecrypt: Ciphertext (42) ÷ Key (7) = Plaintext (6)`}</div>
                <p style={{ marginTop: 10 }}>
                  Both sides use the exact same secret key. Modern defaults are{" "}
                  <code>AES-128/192/256</code> (hardware-accelerated) and{" "}
                  <code>ChaCha20</code> (256-bit, fast in software). Legacy{" "}
                  <code>DES</code>, <code>3DES</code>, and <code>RC4</code> are
                  broken.
                </p>
              </div>

              <div className="card">
                <h3>Quantum Safety (Grover&apos;s Algorithm)</h3>
                <p>
                  Quantum computers using{" "}
                  <strong>Grover&apos;s algorithm</strong> only achieve a
                  quadratic search speedup, effectively halving symmetric key
                  strength. <code>AES-256</code> and <code>ChaCha20</code>{" "}
                  retain <strong>128-bit post-quantum security</strong> and
                  remain quantum-safe.
                </p>
              </div>
            </div>

            {/* 3.2 Block Cipher Modes */}
            <div id="sec-3-2" className="card">
              <h3>3.2 Block Cipher Modes &amp; Nonce Rules</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap" style={{ marginBottom: 14 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Mode</th>
                      <th>How It Works</th>
                      <th>Status</th>
                      <th>Security Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>ECB</strong>
                      </td>
                      <td>Encrypts each 128-bit block independently.</td>
                      <td>
                        <span className="tag tag--bad">Broken</span>
                      </td>
                      <td>
                        Identical plaintext blocks yield identical ciphertext
                        blocks (leaks patterns).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>CBC</strong>
                      </td>
                      <td>
                        XORs each plaintext block with previous ciphertext block
                        + random IV.
                      </td>
                      <td>
                        <span className="tag tag--warn">Legacy</span>
                      </td>
                      <td>
                        Vulnerable to padding-oracle attacks unless paired with{" "}
                        <strong>Encrypt-then-MAC</strong>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>CTR</strong>
                      </td>
                      <td>
                        Encrypts <code>Nonce || Counter</code> into a
                        parallelizable keystream.
                      </td>
                      <td>
                        <span className="tag">Needs MAC</span>
                      </td>
                      <td>
                        Fast, but malleable alone; nonce reuse exposes plaintext
                        XORs.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>GCM / ChaCha20-Poly1305</strong>
                      </td>
                      <td>
                        Stream/CTR encryption + built-in authentication tag over
                        ciphertext &amp; AAD.
                      </td>
                      <td>
                        <span className="tag tag--good">Modern Default</span>
                      </td>
                      <td>
                        Single-step AEAD (Confidentiality + Integrity +
                        Authentication).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div
                className="callout callout--warn"
                style={{ marginBottom: 14 }}
              >
                <strong>Strict Nonce / IV Rule:</strong> A Nonce/IV is{" "}
                <strong>public</strong> (sent with ciphertext), never secret,
                and <strong>must never be reused with the same key</strong>.
                Nonce reuse in CTR, AES-GCM, or ChaCha20-Poly1305 leaks
                plaintext XORs and in GCM exposes the internal authentication
                key for total forgery.
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <AeadPipelineDiagram />
              </div>
              <div className="diagram-caption">
                Figure 3.1 — Single-pass AEAD protects plaintext, associated
                headers, and ciphertext integrity together.
              </div>
            </div>

            {/* 3.3 MAC, HMAC & AEAD */}
            <div id="sec-3-3" className="card">
              <h3>3.3 MAC, HMAC &amp; Why Plain Hashing Fails Against MITM</h3>
              <div className="grid-2" style={{ marginBottom: 14 }}>
                <div className="callout callout--warn">
                  <div className="callout__label">Active MITM Walkthrough</div>
                  <h3>Why Plain Hashing Fails on the Wire</h3>
                  <p>
                    Because <code>SHA-256</code> is public, a man-in-the-middle
                    can intercept <code>Msg + H(Msg)</code>, swap{" "}
                    <code>Msg → Msg&apos;</code>, recompute{" "}
                    <code>H(Msg&apos;)</code>, and forward both undetected.
                    Encryption alone does not fix this—attackers can still flip
                    ciphertext bits.
                  </p>
                </div>
                <div>
                  <h4>HMAC (RFC 2104) &amp; Encrypt-then-MAC</h4>
                  <p>
                    A <strong>MAC</strong> mixes a shared Secret Key with the
                    message before hashing. Because mixing order changes the
                    digest (<code>Key+Msg ≠ Msg+Key</code>) and naive{" "}
                    <code>H(Key || Msg)</code> allows length-extension,{" "}
                    <strong>HMAC (RFC 2104)</strong> standardizes the nested
                    double-hash construction. Standalone MACs include{" "}
                    <code>HMAC-SHA256</code> and <code>Poly1305</code>. If
                    combining separate encryption + MAC manually, always use{" "}
                    <strong>Encrypt-then-MAC</strong> (or just use AEAD).
                  </p>
                </div>
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <HmacVerificationDiagram />
              </div>
              <div className="diagram-caption">
                Figure 3.2 — HMAC guarantees Integrity and Authentication
                because the attacker cannot recompute the keyed tag.
              </div>
            </div>

            {/* 3.4 PRFs, KDFs & Auxiliary Values */}
            <div id="sec-3-4" className="card">
              <h3>3.4 PRFs, KDFs &amp; Auxiliary Values</h3>
              <p>
                A <strong>PRF</strong> takes 3 inputs—(1) a{" "}
                <strong>Secret</strong>, (2) a{" "}
                <strong>Desired Bit Length</strong>, and (3) a non-secret{" "}
                <strong>Label/Seed</strong>—to expand one key-exchange secret
                into multiple directional session keys (<code>HKDF</code>). A{" "}
                <strong>Password KDF</strong> (<code>Argon2id</code>,{" "}
                <code>scrypt</code>, <code>bcrypt</code>) adds a random{" "}
                <strong>Salt</strong> plus{" "}
                <strong>intentional slowdown</strong> (CPU/memory cost): slowing
                each guess to <code>0.1s</code> turns 1 trillion guesses into{" "}
                <strong>3,170+ years</strong>.
              </p>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap" style={{ marginBottom: 16 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Operation</th>
                      <th>Inputs</th>
                      <th>Output</th>
                      <th>Speed</th>
                      <th>Primary Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Hashing</strong>
                      </td>
                      <td>Any message</td>
                      <td>Fixed-length digest</td>
                      <td>Fast</td>
                      <td>Detect data changes</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>PRF / HKDF</strong>
                      </td>
                      <td>Secret + Bit Length + Label</td>
                      <td>Arbitrary-length bitstream</td>
                      <td>Fast</td>
                      <td>Expand 1 shared secret into session keys</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Password KDF</strong>
                      </td>
                      <td>Password + Salt + Cost</td>
                      <td>Hardened key / hash</td>
                      <td>
                        <span className="tag tag--good">
                          Intentionally Slow
                        </span>
                      </td>
                      <td>
                        Defeat brute-force cracking (<code>Argon2id</code>)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4>Salt vs. Nonce / IV vs. Pepper vs. Seed</h4>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Value</th>
                      <th>Secret?</th>
                      <th>Unique per Op?</th>
                      <th>Stored w/ Output?</th>
                      <th>Job</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Salt</strong>
                      </td>
                      <td>No</td>
                      <td>Yes (per user)</td>
                      <td>Yes</td>
                      <td>
                        Defeats rainbow tables; makes identical passwords hash
                        differently.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Nonce / IV</strong>
                      </td>
                      <td>No</td>
                      <td>Yes (per key)</td>
                      <td>Yes</td>
                      <td>
                        Randomizes ciphertext (IND-CPA); never reuse with same
                        key.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Pepper</strong>
                      </td>
                      <td>Yes</td>
                      <td>No (app-wide)</td>
                      <td>No (HSM/env)</td>
                      <td>
                        Protects password hashes if only the database leaks.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Seed</strong>
                      </td>
                      <td>Yes</td>
                      <td>Per session</td>
                      <td>No</td>
                      <td>Master entropy fed into a CSPRNG or PRF/HKDF.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: ASYMMETRIC CRYPTOGRAPHY & DIGITAL SIGNATURES */}
        <section id="sec-4" className="section">
          <div className="section__head">
            <div className="section__num">04</div>
            <div>
              <h2>Asymmetric Cryptography &amp; Digital Signatures</h2>
              <p className="section__sub">
                Linked key pairs, capability matrix, worked small-prime RSA
                math, RSA vs. DSA signatures, and nonce uniqueness requirements.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: One Key Pair, Three Operations
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Asymmetric Cryptography{" "}
                  <span>· which key acts first depends on the operation</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Public / Private Key Pair</div>
                  <div className="mm-node-desc">
                    multi-value linked structures — slow, used for handshakes
                    &amp; identity
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">Encryption (RSA only)</div>
                    <div className="mm-node-desc">
                      Public locks → Private opens (small payloads / key
                      wrapping)
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Digital Signatures (RSA, DSA, ECDSA, Ed25519)
                    </div>
                    <div className="mm-node-desc">
                      Private signs → Public verifies (Integrity + Auth +
                      Non-Repudiation)
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Key Exchange (RSA, DH, ECDH)
                    </div>
                    <div className="mm-node-desc">
                      Both sides participate → Shared Secret
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Public key first gives Confidentiality; Private key first
                    gives publicly verifiable Authentication and
                    Non-Repudiation.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Public locks, Private opens; Private signs, Public
                    checks.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    Asymmetric math is far slower than symmetric ciphers. Never
                    encrypt bulk files with RSA—hash files before signing, and
                    wrap symmetric keys for bulk data.
                  </div>
                </div>
              </div>
            </div>

            {/* 4.1 Master Asymmetric Capability Matrix */}
            <div id="sec-4-1" className="card">
              <h3>4.1 Master Asymmetric Capability Matrix</h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Encryption</th>
                      <th>Digital Signatures</th>
                      <th>Key Exchange</th>
                      <th>Forward Secrecy?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>RSA</strong>
                      </td>
                      <td>
                        <span className="tag tag--good">Yes (OAEP)</span>
                      </td>
                      <td>
                        <span className="tag tag--good">Yes (PSS)</span>
                      </td>
                      <td>
                        <span className="tag tag--warn">Yes (Static)</span>
                      </td>
                      <td>
                        <span className="tag tag--bad">No</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>DSA / ECDSA / Ed25519</strong>
                      </td>
                      <td>No</td>
                      <td>
                        <span className="tag tag--good">Yes (Only)</span>
                      </td>
                      <td>No</td>
                      <td>N/A</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Diffie-Hellman (DH / ECDH)</strong>
                      </td>
                      <td>No</td>
                      <td>No</td>
                      <td>
                        <span className="tag tag--good">Yes (Only)</span>
                      </td>
                      <td>
                        <span className="tag tag--good">Yes (Ephemeral)</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4.2 Worked Small-Prime RSA Math */}
            <div id="sec-4-2" className="callout">
              <div className="callout__label">
                4.2 Worked Numerical Example · Small-Prime RSA
              </div>
              <h3>Asymmetric Encryption — RSA Only</h3>
              <ol>
                <li>
                  Pick primes <code>p = 11, q = 13</code> → modulus{" "}
                  <code>n = 143</code>, totient <code>φ(n) = 10 × 12 = 120</code>
                  .
                </li>
                <li>
                  Choose public exponent <code>e = 7</code>; compute private
                  exponent <code>d = 103</code> since{" "}
                  <code>(7 × 103) mod 120 = 1</code>.
                </li>
                <li>
                  <strong>Encrypt</strong> <code>m = 9</code> with Public Key{" "}
                  <code>(143, 7)</code>: <code>c = 9⁷ mod 143 = 48</code>.
                </li>
                <li>
                  <strong>Decrypt</strong> <code>c = 48</code> with Private Key{" "}
                  <code>(143, 103)</code>: <code>m = 48¹⁰³ mod 143 = 9</code>.
                </li>
              </ol>
              <p style={{ marginTop: 8 }}>
                <strong>Production Rule:</strong> Always use{" "}
                <code>RSA-OAEP</code> padding for encryption and{" "}
                <code>RSA-PSS</code> for signatures. Because RSA is commutative,
                applying the Private Key first and reversing with the Public Key
                gives zero secrecy—but enables RSA Signatures. For large
                payloads, use <em>hybrid encryption</em> (wrap a random AES key
                with RSA).
              </p>
            </div>

            {/* 4.3 Digital Signatures */}
            <div id="sec-4-3" className="card">
              <h3>4.3 Digital Signatures — RSA &amp; DSA</h3>
              <p>
                Unlike a MAC (verified only by peers sharing the secret key), a{" "}
                <strong>Digital Signature</strong> can be verified by{" "}
                <strong>anyone</strong> with the signer&apos;s Public Key and
                provides <strong>Non-Repudiation</strong>.
              </p>
              <div className="grid-2" style={{ marginBottom: 16 }}>
                <div>
                  <h4>RSA Signatures</h4>
                  <p>
                    Hash the file into a fixed-length <code>SHA-256</code>{" "}
                    digest first (so RSA never runs on GB files), then sign the
                    digest with the Private Key. Verifiers hash the file and
                    check the digest using the Public Key.
                  </p>
                </div>
                <div>
                  <h4>
                    DSA / ECDSA &amp; Nonce <code>k</code> Uniqueness
                  </h4>
                  <p>
                    No encryption happens—dedicated <code>Sign()</code> and{" "}
                    <code>Verify()</code> formulas output <code>(r, s)</code>{" "}
                    and <code>1/0</code>. <strong>Critical:</strong> Reusing the
                    per-signature nonce <code>k</code> across two signatures
                    leaks the Private Key algebraically. Use deterministic RFC
                    6979 or <code>Ed25519</code>.
                  </p>
                </div>
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <SignatureFlowsDiagram />
              </div>
              <div className="diagram-caption">
                Figure 4.1 — RSA hashes and signs with the Private Key;
                DSA/ECDSA uses dedicated Sign/Verify formulas.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: KEY EXCHANGE & FORWARD SECRECY */}
        <section id="sec-5" className="section">
          <div className="section__head">
            <div className="section__num">05</div>
            <div>
              <h2>Key Exchange &amp; Forward Secrecy</h2>
              <p className="section__sub">
                Shared Secret vs. Secret Key, why static RSA fails Forward
                Secrecy, and worked Diffie-Hellman modular exponentiation.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Agreeing on a Secret in Public
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Key Exchange{" "}
                  <span>
                    · unlocking fast symmetric crypto without shipping keys
                  </span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">
                    Key Exchange → Shared Secret → PRF → Session Keys
                  </div>
                  <div className="mm-node-desc">
                    raw agreed seed feeds HKDF to mint symmetric keys
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Static RSA Key Exchange (Legacy)
                    </div>
                    <div className="mm-node-desc">
                      no Forward Secrecy — stolen Private Key decrypts past
                      recordings
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Ephemeral Diffie-Hellman (DHE / ECDHE)
                    </div>
                    <div className="mm-node-desc">
                      Forward Secrecy — temporary exponents purged from RAM
                      immediately
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Forward secrecy requires ephemeral private values that never
                    touch disk and are erased from RAM right after computing the
                    shared secret.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Never transmit the secret; compute it on both sides
                    and burn the scratchpad.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    TLS 1.3 banned static RSA key exchange so a future server
                    compromise cannot unlock years of previously recorded
                    traffic.
                  </div>
                </div>
              </div>
            </div>

            {/* 5.1 & 5.2 */}
            <div id="sec-5-1" className="grid-2">
              <div className="card">
                <h3>5.1–5.2 Key Exchange &amp; Static RSA Limitations</h3>
                <p>
                  A <strong>Shared Secret</strong> is the raw value produced by
                  a key exchange; <strong>Secret Keys</strong> are the symmetric
                  keys derived from it via a PRF. In legacy{" "}
                  <strong>RSA Key Exchange</strong>, the client encrypts a
                  random seed with the server&apos;s static RSA Public Key. If
                  that long-term Private Key leaks years later, an attacker who
                  recorded past handshakes can decrypt every archived session (
                  <em>Harvest Now, Decrypt Later</em>).
                </p>
              </div>

              <div className="callout">
                <div className="callout__label">
                  5.3 Intuition · Why Addition Fails
                </div>
                <h3>Diffie-Hellman Addition Analogy</h3>
                <div className="math-box">{`Public base = 27\nAlice picks 11 → sends 27 + 11 = 38\nBob   picks 35 → sends 27 + 35 = 62\nBoth compute: 62 + 11 = 73 and 38 + 35 = 73`}</div>
                <p style={{ marginTop: 8 }}>
                  Addition is trivially reversed by Eve (
                  <code>38 + 62 − 27 = 73</code>). Real DH uses{" "}
                  <strong>Modular Exponentiation</strong>: both{" "}
                  <code>81 mod 6 = 3</code> and <code>59,049 mod 6 = 3</code>{" "}
                  leave remainder <code>3</code>, hiding the exponent.
                </p>
              </div>
            </div>

            {/* Worked Real DH Math + SVG */}
            <div id="sec-5-3" className="card">
              <h3>
                Worked Real Diffie-Hellman Exchange (<code>p = 13, g = 6</code>)
              </h3>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <DiffieHellmanDiagram />
              </div>
              <div className="diagram-caption">
                Figure 5.1 — Alice and Bob compute S = 3 independently and purge
                ephemeral exponents from RAM for Forward Secrecy.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: ELLIPTIC CURVE & POST-QUANTUM CRYPTOGRAPHY */}
        <section id="sec-6" className="section">
          <div className="section__head">
            <div className="section__num">06</div>
            <div>
              <h2>Elliptic Curve &amp; Post-Quantum Cryptography</h2>
              <p className="section__sub">
                Point arithmetic on elliptic curves, key-size equivalence, Shor
                vs. Grover, and NIST post-quantum standards.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Upgrading the Math Engine
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  Asymmetric Math Engines{" "}
                  <span>· same roles, stronger foundations</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">Underlying Hard Problem</div>
                  <div className="mm-node-desc">
                    replace large integers with curve points today and lattices
                    for tomorrow
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">
                      ECC (ECDSA, ECDH, Ed25519, X25519)
                    </div>
                    <div className="mm-node-desc">
                      256-bit keys match 3072-bit RSA; ECRSA is unused
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">
                      Post-Quantum (ML-KEM, ML-DSA, SLH-DSA)
                    </div>
                    <div className="mm-node-desc">
                      NIST standards resisting Shor&apos;s quantum algorithm
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    ECC shrinks keys today; hybrid X25519 + ML-KEM protects key
                    exchanges against future quantum computers.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Shor breaks RSA/ECC; Grover only halves AES.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    Elliptic Curve Cryptography runs the same signature and
                    key-exchange roles on (x, y) curve points instead of giant
                    integers, cutting key sizes by 12×.
                  </div>
                </div>
              </div>
            </div>

            {/* 6.1 ECC + SVG + Table */}
            <div id="sec-6-1" className="card">
              <h3>
                6.1 Elliptic Curve Cryptography (<code>y² = x³ + ax + b</code>)
              </h3>
              <p>
                ECC replaces positive-integer math with{" "}
                <strong>(x, y) points</strong> on a named curve (e.g.,{" "}
                <code>Curve25519</code> or <code>P-256</code>). Point addition
                combines <code>P + Q = R</code>; repeating it <code>k</code>{" "}
                times is fast, but recovering private scalar <code>k</code> from
                public point <code>P</code> is infeasible. <code>ECDSA</code>,{" "}
                <code>ECDH</code>, <code>Ed25519</code>, and <code>X25519</code>{" "}
                are modern defaults; <code>ECRSA</code> offers no advantage over
                standard RSA and is unused.
              </p>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap" style={{ marginBottom: 16 }}>
                <EllipticCurveDiagram />
              </div>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Security Level</th>
                      <th>Symmetric</th>
                      <th>ECC Key</th>
                      <th>RSA / DH Key</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>128-bit</strong>
                      </td>
                      <td className="num">
                        <code>AES-128</code>
                      </td>
                      <td className="num">
                        <code>256-bit</code> (X25519 / P-256)
                      </td>
                      <td className="num">
                        <code>3072-bit</code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>192-bit</strong>
                      </td>
                      <td className="num">
                        <code>AES-192</code>
                      </td>
                      <td className="num">
                        <code>384-bit</code> (P-384)
                      </td>
                      <td className="num">
                        <code>7680-bit</code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>256-bit</strong>
                      </td>
                      <td className="num">
                        <code>AES-256</code>
                      </td>
                      <td className="num">
                        <code>512-bit</code> (P-521)
                      </td>
                      <td className="num">
                        <code>15360-bit</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6.2 Post-Quantum Cryptography */}
            <div id="sec-6-2" className="card">
              <h3>6.2 Post-Quantum Cryptography (PQC)</h3>
              <ul>
                <li>
                  <strong>Shor&apos;s vs. Grover&apos;s Algorithm:</strong>{" "}
                  <strong>Shor&apos;s algorithm</strong> breaks RSA, DH, DSA,
                  ECDSA, and ECDH in polynomial time.{" "}
                  <strong>Grover&apos;s algorithm</strong> only halves
                  symmetric/hash bits—so <code>AES-256</code> and{" "}
                  <code>SHA-256/384</code> remain safe.
                </li>
                <li>
                  <strong>NIST Standards:</strong> <code>ML-KEM</code> (Kyber,
                  FIPS 203) for key encapsulation, <code>ML-DSA</code>{" "}
                  (Dilithium, FIPS 204) for lattice signatures, and{" "}
                  <code>SLH-DSA</code> (SPHINCS+, FIPS 205) for stateless
                  hash-based signatures.
                </li>
                <li>
                  <strong>Hybrid Key Exchange:</strong> Deploying{" "}
                  <code>X25519 + ML-KEM-768</code> protects traffic even if
                  either classical ECC or lattice math is later weakened.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 7: PKI, CERTIFICATES & TLS 1.3 */}
        <section id="sec-7" className="section">
          <div className="section__head">
            <div className="section__num">07</div>
            <div>
              <h2>PKI, Certificates &amp; TLS 1.3</h2>
              <p className="section__sub">
                Closing the active MITM gap with X.509 trust chains, revocation,
                and the end-to-end TLS 1.3 1-RTT handshake.
              </p>
            </div>
          </div>

          <div className="stack">
            <div className="mental-card">
              <div className="mm-title">
                Mental mode: Passports &amp; Verified Tunnels
              </div>
              <div className="mm-tree">
                <div className="mm-tree-head">
                  PKI &amp; TLS 1.3{" "}
                  <span>· proving identity before locking the channel</span>
                </div>
                <div className="mm-root">
                  <div className="mm-node-term">
                    Public Key (Face) + X.509 Certificate (Passport) + CA
                    (Issuer)
                  </div>
                  <div className="mm-node-desc">
                    binds a domain name to a real public key via signed trust
                    chains
                  </div>
                </div>
                <div className="mm-children">
                  <div className="mm-node">
                    <div className="mm-node-term">Trust Chain</div>
                    <div className="mm-node-desc">
                      Root CA (OS trust store) → Intermediate CA → Leaf Server
                      Cert
                    </div>
                  </div>
                  <div className="mm-node">
                    <div className="mm-node-term">TLS 1.3 (1-RTT)</div>
                    <div className="mm-node-desc">
                      ECDHE/ML-KEM → Cert + Signature → HKDF → AES-GCM /
                      ChaCha20
                    </div>
                  </div>
                </div>
              </div>
              <div className="mm-rows">
                <div className="mm-row">
                  <div className="mm-row-label">Shared rule</div>
                  <div className="mm-row-strong">
                    Diffie-Hellman stops passive eavesdroppers; PKI certificates
                    and signatures stop active man-in-the-middle impersonation.
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Memory hook</div>
                  <div className="mm-row-strong">
                    &quot;Check the passport, verify the signature, derive the
                    keys, stream with AEAD.&quot;
                  </div>
                </div>
                <div className="mm-row">
                  <div className="mm-row-label">Plain talk</div>
                  <div className="mm-row-plain">
                    Your browser verifies that the server&apos;s certificate
                    chains to a built-in Root CA, is not expired or revoked, and
                    matches the server&apos;s live signature over the handshake.
                  </div>
                </div>
              </div>
            </div>

            {/* 7.1 PKI & Trust Chain */}
            <div id="sec-7-1" className="card">
              <h3>7.1 Closing the MITM Gap with PKI &amp; X.509 Certificates</h3>
              <p>
                An <strong>X.509 Certificate</strong> binds a domain name (SAN),
                Server Public Key, validity window, and Issuer signature.
                Revocation is handled via <code>CRL</code>,{" "}
                <strong>OCSP Stapling</strong>, and short-lived automated
                certificates.
              </p>
              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <TrustChainDiagram />
              </div>
              <div className="diagram-caption">
                Figure 7.1 — Three-tier X.509 Chain of Trust from pre-installed
                Root CA to Leaf Server Certificate.
              </div>
            </div>

            {/* 7.2 End-to-End TLS 1.3 */}
            <div id="sec-7-2" className="card">
              <h3>7.2 End-to-End TLS 1.3 (1-RTT) Handshake</h3>
              <ol>
                <li>
                  <strong>ECDHE / ML-KEM Key Share:</strong> Client and server
                  exchange ephemeral public values in 1 round trip to compute a
                  forward-secret Shared Secret.
                </li>
                <li>
                  <strong>Certificate + Signature Verification:</strong> Server
                  sends its encrypted X.509 chain and signs the{" "}
                  <code>SHA-256</code> transcript hash with its Private Key (
                  <code>ECDSA</code> / <code>Ed25519</code> /{" "}
                  <code>RSA-PSS</code>).
                </li>
                <li>
                  <strong>HKDF Key Schedule:</strong> Both peers expand the
                  Shared Secret into directional traffic keys and verify
                  handshake integrity with <code>HMAC</code>.
                </li>
                <li>
                  <strong>Bulk AEAD Records:</strong> Application data streams
                  at wire speed under <code>AES-256-GCM</code> or{" "}
                  <code>ChaCha20-Poly1305</code>.
                </li>
              </ol>

              <div className="scroll-hint">← Swipe to scroll →</div>
              <div className="diagram-wrap">
                <TlsHandshakeDiagram />
              </div>
              <div className="diagram-caption">
                Figure 7.2 — How TLS 1.3 combines key exchange, PKI signatures,
                HKDF, and AEAD into a 1-RTT handshake.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: PRODUCTION QUICK-PICK DEFAULTS */}
        <section id="sec-8" className="section">
          <div className="section__head">
            <div className="section__num">08</div>
            <div>
              <h2>Production Quick-Pick Defaults</h2>
              <p className="section__sub">
                Standardized, misuse-resistant algorithm choices for real
                systems.
              </p>
            </div>
          </div>

          <div className="scroll-hint">← Swipe to scroll →</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                    <th>Modern Default</th>
                    <th>Legacy / Deprecated</th>
                    <th>Key Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Hashing</strong>
                    </td>
                    <td>
                      <code>SHA-256</code>, <code>SHA-3</code>,{" "}
                      <code>BLAKE3</code>
                    </td>
                    <td>MD5, SHA-1</td>
                    <td>
                      <span className="tag tag--good">Integrity</span> Never use
                      alone for passwords.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk Encryption</strong>
                    </td>
                    <td>
                      <code>AES-256-GCM</code>, <code>ChaCha20-Poly1305</code>
                    </td>
                    <td>AES-ECB, DES, 3DES, RC4</td>
                    <td>
                      <span className="tag tag--good">AEAD Default</span> Never
                      reuse a nonce.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>MAC / Auth Tag</strong>
                    </td>
                    <td>
                      <code>HMAC-SHA256</code>, <code>Poly1305</code>
                    </td>
                    <td>
                      <code>H(Key || Msg)</code>, HMAC-MD5
                    </td>
                    <td>Prefer AEAD when encrypting + authenticating.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Password Storage</strong>
                    </td>
                    <td>
                      <code>Argon2id</code> (or <code>scrypt</code>,{" "}
                      <code>bcrypt</code>)
                    </td>
                    <td>SHA-256, MD5, unsalted</td>
                    <td>
                      <span className="tag tag--good">Slow KDF</span> Unique
                      random salt per user.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Key Expansion</strong>
                    </td>
                    <td>
                      <code>HKDF-SHA256</code>
                    </td>
                    <td>Ad-hoc hashing</td>
                    <td>Pass distinct context labels per derived key.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Digital Signatures</strong>
                    </td>
                    <td>
                      <code>Ed25519</code>, <code>ECDSA (P-256)</code>,{" "}
                      <code>RSA-PSS</code>
                    </td>
                    <td>RSA-PKCS#1 v1.5, DSA</td>
                    <td>
                      <code>Ed25519</code> avoids ECDSA nonce-reuse bugs.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Key Exchange</strong>
                    </td>
                    <td>
                      <code>X25519</code>, <code>ECDHE (P-256)</code>
                    </td>
                    <td>Static RSA, 1024-bit DH</td>
                    <td>
                      <span className="tag tag--good">Ephemeral</span> Required
                      for Forward Secrecy.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Post-Quantum Hybrid</strong>
                    </td>
                    <td>
                      <code>X25519+ML-KEM-768</code>, <code>ML-DSA</code>
                    </td>
                  <td>Unvetted schemes</td>
                  <td>Defends against Harvest Now, Decrypt Later.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 9: PRODUCTION SECURITY CHECKLIST */}
        <section id="sec-9" className="section">
          <div className="section__head">
            <div className="section__num">09</div>
            <div>
              <h2>Production Security Checklist</h2>
              <p className="section__sub">
                Key implementation practices that keep sound algorithms secure
                in production.
              </p>
            </div>
          </div>

          <div className="checklist-panel">
            <h3>Essential Implementation Guardrails</h3>
            <ul className="checklist-panel__grid">
              <li>
                <strong>1. Use dedicated password KDFs instead of SHA-256</strong>
                GPUs compute billions of fast hashes per second. Always use{" "}
                <code>Argon2id</code>, <code>scrypt</code>, or{" "}
                <code>bcrypt</code> with a unique random salt.
              </li>
              <li>
                <strong>
                  2. Treat Base64 and standard JWTs as encoded, not encrypted
                </strong>
                Encoding is publicly reversible. Standard JWTs (JWS) only prove
                integrity—use <code>JWE</code> or server-side sessions for
                secrets.
              </li>
              <li>
                <strong>3. Guarantee unique nonces for GCM and ChaCha20</strong>
                Reusing a nonce with the same key leaks plaintext XORs and in
                GCM exposes the internal authentication key for forgery.
              </li>
              <li>
                <strong>4. Prefer authenticated modes over AES-ECB</strong>
                ECB encrypts identical plaintext blocks into identical
                ciphertext blocks, leaving structural patterns visible.
              </li>
              <li>
                <strong>5. Use AEAD or Encrypt-then-MAC</strong>
                MAC-then-Encrypt enables padding-oracle attacks. Always use{" "}
                <code>AEAD</code> (or strictly{" "}
                <strong>Encrypt-then-MAC</strong> if combining manually).
              </li>
              <li>
                <strong>6. Prefer ephemeral key exchange over static RSA</strong>
                Static RSA lacks Forward Secrecy—if the server&apos;s Private
                Key leaks later, previously recorded sessions can be decrypted.
              </li>
              <li>
                <strong>
                  7. Use deterministic nonces (RFC 6979) or Ed25519 for
                  signatures
                </strong>
                Reusing per-signature nonce <code>k</code> across two DSA/ECDSA
                signatures leaks the Private Key algebraically.
              </li>
              <li>
                <strong>8. Rely on audited cryptographic libraries</strong>
                Use vetted, misuse-resistant libraries (libsodium, Tink,
                OpenSSL/BoringSSL, Go <code>crypto/*</code>) and OS CSPRNGs.
              </li>
            </ul>
          </div>
        </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          topic="Cryptography"
          lead="Two computers that have never met need to talk while someone else reads every byte. Cryptography is how they keep it secret and know who is on the other side."
          basics={{
            goalsTitle: "What it protects",
            goals: [
              ["Confidentiality", "Only the right people can read it."],
              ["Integrity", "Nobody can change it without being noticed."],
              ["Authenticity", "You know who it came from."],
              ["Non-repudiation", "The sender can't deny it later."],
            ],
            ideasTitle: "The ideas behind it",
            ideas: [
              {
                icon: "fingerprint",
                name: "Hash",
                text: "Turns any data into a short, fixed-size fingerprint. There is no way back to the data.",
                but: "anyone can make one, so it doesn't prove who did.",
              },
              {
                icon: "key",
                name: "Shared key",
                text: "One key locks and unlocks. Fast enough for any amount of data.",
                but: "how do both sides get the same key?",
              },
              {
                icon: "halves",
                name: "Key pair",
                text: "A public key to give away, a private key to keep. Strangers can now agree on a shared key.",
                but: "whose public key is it, really?",
              },
              {
                icon: "certificate",
                name: "Certificate",
                text: "An authority you already trust signs “this key belongs to this name”.",
                but: "it only helps if your side really checks it.",
              },
            ],
          }}
          parts={[
            {
              name: "A shared secret",
              text: "Each side makes a throwaway key pair, sends the public half and keeps the private half. Combining the two gives both sides the same secret.",
              from: ["you", "You"],
              to: ["server", "Server"],
              way: "both",
              sent: ["halves", "public halves"],
              practice: {
                idea: "Turn on TLS 1.3 with X25519MLKEM768",
                why: "A stolen server key can't open recorded traffic, and neither can a future quantum computer.",
                names: "nginx: ssl_ecdh_curve X25519MLKEM768:X25519",
              },
              pitfall: {
                idea: "Keeping RSA key exchange on for old clients",
                why: "Someone can record traffic today and decrypt all of it on the day your server key leaks.",
                names: "TLS_RSA_WITH_* cipher suites",
              },
              real: {
                title: "Inside the first message",
                lines: [
                  {
                    code: ["group        ", "X25519MLKEM768"],
                    means: "Two key exchanges combined: X25519 and ML-KEM-768.",
                  },
                  {
                    code: ["public half  ", "ZVKVGOiukJ+oaK96GbyOH+n+p0XspIi8ilii+NbqvSc="],
                    means: "The X25519 part, 32 bytes. Safe for anyone to see.",
                  },
                ],
              },
            },
            {
              name: "Separate keys",
              text: "The secret is not used directly. Each side turns it into separate keys, one for each direction.",
              from: ["you", "You"],
              to: ["server", "Server"],
              way: "none",
              sent: ["keys", "nothing is sent"],
              practice: {
                idea: "Give every derived key its own label",
                why: "The same secret with another label gives an unrelated key, so one leaked key doesn't expose the rest.",
                names: "HKDF(secret, info = \"orders:encrypt:v1\")",
              },
              pitfall: {
                idea: "Using a password or raw secret as the AES key",
                why: "Passwords can be guessed, and a raw shared secret isn't evenly random. Derive the key first.",
                names: "Argon2id for passwords, HKDF for shared secrets",
              },
              real: {
                title: "The two keys both sides end up with",
                lines: [
                  {
                    code: ["\"c ap traffic\"  ", "J/PZByPYntbIvnmkrazyfvf9r/7HlbkUn+ww63zFp6s="],
                    means: "Label for what you send.",
                  },
                  {
                    code: ["\"s ap traffic\"  ", "q/yyMU2HPo6soNXxu1NaUFy8mbqd945D9myRP4meoHI="],
                    means: "Label for what the server sends.",
                  },
                ],
              },
            },
            {
              name: "Proof of identity",
              text: "The server sends a certificate that ties its name to its public key. It then signs the conversation so far to prove it holds the private key.",
              from: ["you", "You"],
              to: ["server", "Server"],
              way: "back",
              sent: ["certificate", "certificate + signature"],
              practice: {
                idea: "Renew certificates automatically",
                why: "A stolen key is only useful until its certificate expires, and nobody has to remember the date.",
                names: "ACME (certbot, cert-manager), 90 days or less",
              },
              pitfall: {
                idea: "Turning off verification to fix an error",
                why: "Now anyone on the network can pose as the server. Add your internal CA to the trust store instead.",
                names: "verify=False, rejectUnauthorized: false, curl -k",
              },
              real: {
                title: "Inside the server's reply",
                lines: [
                  {
                    code: ["issued to  ", "api.northbank.test"],
                    means: "Must match the address you asked for.",
                  },
                  {
                    code: ["issued by  ", "Let's Encrypt"],
                    means: "Must lead to an authority your device already trusts.",
                  },
                  {
                    code: ["signature  ", "ecdsa_secp256r1_sha256"],
                    means: "Signs this conversation, so a copied certificate is no use.",
                  },
                ],
              },
            },
            {
              name: "Protected data",
              text: "Each message is encrypted with a shared key and gets a tag. Change one bit and the tag no longer matches, so the message is rejected.",
              from: ["you", "You"],
              to: ["server", "Server"],
              way: "both",
              sent: ["lock", "encrypted + tag"],
              practice: {
                idea: "Use AES-GCM with a new nonce per message",
                why: "One call hides the message and detects any change.",
                names: "nonce = randomBytes(12), stored with the ciphertext",
              },
              pitfall: {
                idea: "Using the same nonce twice with one key",
                why: "An attacker can compare the two messages and forge new ones.",
                names: "Hard-coded IV, counter that resets on restart",
              },
              real: {
                title: "Inside one protected message",
                lines: [
                  {
                    code: ["message     ", "{\"pay\":50,\"to\":\"Dara\"}"],
                    means: "What you send. It never travels like this.",
                  },
                  {
                    code: ["nonce       ", "eL2nMJZrgW3DuEam"],
                    means: "12 bytes, never used again with this key.",
                  },
                  {
                    code: ["ciphertext  ", "k3LWZ2NzHXCAwvNmfO124pgSB0unjQ=="],
                    means: "The message, encrypted with your sending key.",
                  },
                  {
                    code: ["tag         ", "T+U9RSFQ/cgS3cT18HR6TQ=="],
                    means: "Change one bit above and this no longer matches.",
                  },
                ],
              },
            },
          ]}
          changes={[
            {
              job: "Agreeing on a key",
              before: "RSA key transport",
              now: "X25519 + ML-KEM-768",
              why: "A leaked server key no longer opens old traffic.",
            },
            {
              job: "Encrypting",
              before: "RC4, 3DES, AES-CBC",
              now: "AES-GCM, ChaCha20-Poly1305",
              why: "Hiding data wasn't enough. Changes must be caught too.",
            },
            {
              job: "Hashing",
              before: "MD5, SHA-1",
              now: "SHA-256, SHA-3, BLAKE3",
              why: "Two files with the same old hash can be made on purpose.",
            },
            {
              job: "Signing",
              before: "RSA PKCS#1 v1.5, DSA",
              now: "Ed25519, ECDSA, RSA-PSS",
              why: "Smaller keys, and fewer ways to check them wrongly.",
            },
            {
              job: "Storing passwords",
              before: "MD5 or SHA-256 + salt",
              now: "Argon2id",
              why: "Graphics cards guess billions of fast hashes a second.",
            },
            {
              job: "Connecting",
              before: "TLS 1.2",
              now: "TLS 1.3",
              why: "Weak options are gone, and it starts one round trip sooner.",
            },
          ]}
          compare={{
            title: "What each tool gives you",
            head: [
              "Tool",
              "In plain words",
              "Key",
              "Confidentiality",
              "Integrity",
              "Authenticity",
              "Examples",
            ],
            rows: [
              [
                "Encoding",
                "Changes the format",
                "None",
                "No",
                "No",
                "No",
                "Base64, UTF-8, hex",
              ],
              [
                "Hash",
                "A fingerprint you can't reverse",
                "None",
                "No",
                "Only accidents",
                "No",
                "SHA-256, SHA-3, BLAKE3",
              ],
              [
                "MAC",
                "A fingerprint made with a key",
                "Shared",
                "No",
                "Yes",
                "To key holders",
                "HMAC-SHA256, Poly1305",
              ],
              [
                "AEAD",
                "Encryption with a tag built in",
                "Shared",
                "Yes",
                "Yes",
                "To key holders",
                "AES-256-GCM, ChaCha20-Poly1305",
              ],
              [
                "Signature",
                "Signed by one, checked by anyone",
                "Key pair",
                "No",
                "Yes",
                "Yes, to anyone",
                "Ed25519, ECDSA, RSA-PSS",
              ],
            ],
          }}
          lists={[
            {
              title: "Which key goes first",
              rows: [
                ["To encrypt", "The public key locks, the private key opens."],
                ["To sign", "The private key signs, the public key checks."],
                [
                  "To agree",
                  "Both sides use their own private key and the other's public key.",
                ],
                [
                  "Shared key",
                  "One key does both jobs. Fast, so it carries the data.",
                ],
              ],
            },
            {
              title: "Easy to mix up",
              rows: [
                [
                  "Salt",
                  "Public, one per user. Equal passwords get different hashes.",
                ],
                ["Nonce / IV", "Public, new for every message."],
                ["Pepper", "Secret, kept outside the database."],
                ["Password hash", "Slow on purpose: Argon2id, scrypt, bcrypt."],
              ],
            },
            {
              title: "How strong is it",
              rows: [
                ["128-bit", "AES-128 = P-256 = RSA 3072"],
                ["256-bit", "AES-256 = P-521 = RSA 15360"],
                ["Collisions", "SHA-256 gives 128 bits, half its size."],
                ["Quantum", "Breaks RSA and ECC. Only halves AES, so use 256-bit."],
              ],
            },
          ]}
          never={[
            "Store passwords as plain SHA-256",
            "Treat Base64 or a signed JWT as encrypted",
            "Encrypt with ECB, or with CBC and no MAC",
            "Write your own crypto (use libsodium)",
          ]}
          takeaway="Key pairs let strangers agree on a secret and prove who they are. A fast shared key does the rest. When it fails, look for a missing check or a reused value before blaming the math."
        />
      </main>
    </>
  );
}
