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
              A reference for engineers who use cryptography in real systems. It
              explains what each tool protects, shows how it works with small
              worked examples, and says which settings to use.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />~
                {getHandbookBySlug("cryptography")?.readingTimeMinutes} min read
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
                  <span>01</span> Core concepts &amp; encoding vs. hashing vs.
                  encryption
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> Hashing &amp; secret keys
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> Symmetric cryptography
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> Asymmetric cryptography &amp; digital
                  signatures
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> Key exchange &amp; forward secrecy
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> Elliptic curve &amp; post-quantum cryptography
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> PKI, certificates &amp; TLS 1.3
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
                    title: "Security goals",
                    topics: [
                      ["Confidentiality", "sec-1-1"],
                      ["Integrity", "sec-1-1"],
                      ["Authentication", "sec-1-1"],
                      ["Non-repudiation", "sec-1-1"],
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
                  left: {
                    topics: [
                      ["Kerckhoffs's principle", "sec-1-3"],
                      ["Computational security", "sec-1-3", "later"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Key space", "sec-2-4"],
                      ["128-bit and 256-bit keys", "sec-2-4"],
                    ],
                  },
                },
              ],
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
                      ["Nonce and IV", "sec-3-2"],
                      ["Padding oracle", "sec-3-2", "later"],
                      ["IND-CPA and IND-CCA2", "sec-1-3", "later"],
                    ],
                  },
                },
                {
                  name: "Message authentication",
                  at: "sec-3-3",
                  left: {
                    topics: [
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
            },
            {
              name: "Key pairs",
              stops: [
                {
                  name: "Asymmetric encryption",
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
                      ["X25519", "sec-6-1"],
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
                      ["Key sizes: ECC and RSA", "sec-6-1", "later"],
                    ],
                  },
                },
              ],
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
                      ["Root CA", "sec-7-1"],
                      ["Intermediate CA", "sec-7-1"],
                    ],
                  },
                  right: {
                    title: "Revocation",
                    topics: [
                      ["Short-lived certificates", "sec-7-1"],
                      ["OCSP stapling", "sec-7-1", "later"],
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
          {/* SECTION 1: CORE CONCEPTS & ENCODING VS. HASHING VS. ENCRYPTION */}
          <section id="sec-1" className="section">
            <div className="section__head">
              <div className="section__num">01</div>
              <div>
                <h2>Core concepts &amp; encoding vs. hashing vs. encryption</h2>
                <p className="section__sub">
                  Encoding, hashing and encryption can look alike, but each one
                  protects something different. Pick the tool by the property
                  you need.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Encoding vs. hashing vs. encryption
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Data transformations{" "}
                    <span>
                      · three operations that look similar on the wire
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Original data (plaintext)
                    </div>
                    <div className="mm-node-desc">
                      choose the operation that matches your security goal
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Encoding (Base64, UTF-8, hex)
                      </div>
                      <div className="mm-node-desc">
                        format translation — publicly reversible, zero security
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Hashing (SHA-256, SHA-3)
                      </div>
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
                      &quot;Encode to ship, hash to check, encrypt to
                      hide.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Base64 looks like gibberish to a human, but any tool
                      decodes it instantly without a key. Always identify which
                      security property you actually need before picking a tool.
                    </div>
                  </div>
                </div>
              </div>

              {/* 1.1 Five Core Security Properties */}
              <div id="sec-1-1" className="card">
                <h3>1.1 The five core security properties</h3>
                <p>
                  Every cryptographic mechanism exists to guarantee one or more
                  of five concrete properties. Mixing them up causes real bugs,
                  such as treating Base64 as if it hid data.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Exact technical meaning</th>
                        <th>Provided by</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Confidentiality</strong>
                        </td>
                        <td>
                          Only authorized key-holders can read the original
                          plaintext, whether it is crossing a network or stored
                          on disk.
                        </td>
                        <td>Symmetric &amp; Asymmetric Encryption</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Integrity</strong>
                        </td>
                        <td>
                          Guarantees data has not changed since creation. Plain
                          hashing catches accidental corruption. MACs and
                          signatures catch active tampering.
                        </td>
                        <td>Hashing (accidental), MAC/HMAC, signatures</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Authentication</strong>
                        </td>
                        <td>
                          Proves who created the message or tag: either a peer
                          holding the shared secret key (MAC) or the sole holder
                          of a private key (Signature).
                        </td>
                        <td>MAC/HMAC, digital signatures</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Non-Repudiation</strong>
                        </td>
                        <td>
                          The sender cannot plausibly deny creating a message.
                          Only digital signatures provide this. MACs cannot,
                          because both peers hold the same key.
                        </td>
                        <td>Digital signatures only</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Forward secrecy (PFS)</strong>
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
                <h3>1.2 Encoding vs. hashing vs. encryption</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginBottom: 16 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Reversible?</th>
                        <th>Key?</th>
                        <th>Security goal</th>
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
                          <span className="tag tag--bad">
                            None (formatting)
                          </span>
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
                          <span className="tag">Accidental integrity</span>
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
                  <h3>
                    Standard JWTs (JWS) are encoded and signed, not encrypted
                  </h3>
                  <p>
                    A standard JWT has three dot-separated segments:{" "}
                    <code>header.payload.signature</code>. Both the header and
                    payload are plain JSON converted with <code>Base64Url</code>{" "}
                    encoding, so anyone who intercepts the token can read the
                    payload. The signature (<code>HMAC-SHA256</code> or{" "}
                    <code>ECDSA</code>) only prevents tampering. If you need
                    confidentiality, use <strong>JWE</strong> or store sensitive
                    claims server-side.
                  </p>
                </div>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <TransformationsDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 1.1. Encoding, Hashing, and Encryption pipelines
                  compared side-by-side.
                </div>
              </div>

              {/* 1.3 Security Models */}
              <div id="sec-1-3" className="card">
                <h3>1.3 Security models</h3>
                <ul>
                  <li>
                    <strong>Kerckhoffs&apos;s principle:</strong> A cryptosystem
                    must remain secure even if everything about the algorithm is
                    public, except the secret key. Never rely on &quot;security
                    through obscurity.&quot;
                  </li>
                  <li>
                    <strong>Computational security:</strong> Practical ciphers
                    are not unbreakable in theory (only the impractical One-Time
                    Pad is). Breaking them just takes infeasible work (e.g., 2
                    <sup>128</sup> operations).
                  </li>
                  <li>
                    <strong>IND-CPA &amp; IND-CCA2:</strong> Under{" "}
                    <em>Chosen-Plaintext Attack (CPA)</em>, encrypting the same
                    message twice must produce different ciphertexts (achieved
                    via random IVs or nonces). Under{" "}
                    <em>Chosen-Ciphertext Attack (CCA2)</em>, security holds
                    even if an attacker submits modified ciphertexts to a
                    decryption oracle (achieved via AEAD).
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
                <h2>Hashing &amp; secret keys</h2>
                <p className="section__sub">
                  A hash proves that data did not change, but anyone can compute
                  one. A secret key adds the part an attacker cannot guess, and
                  its length sets how long guessing takes.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Digital fingerprints &amp; key space
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Base ingredients{" "}
                    <span>
                      · fingerprints for integrity, random bits for secrecy
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Hashing + secret keys</div>
                    <div className="mm-node-desc">
                      the two building blocks under every higher-level protocol
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Hash digest</div>
                      <div className="mm-node-desc">
                        fixed-length output that is deterministic, fast and
                        one-way (avalanche effect)
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Secret key (2<sup>bits</sup> space)
                      </div>
                      <div className="mm-node-desc">
                        random bitstring kept private, where every added bit
                        doubles the brute-force cost
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      The same input always gives the same digest. Any key can
                      be brute-forced in theory, so bit length is what makes
                      guessing infeasible.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;One-way does not mean un-guessable. Collisions cost
                      2<sup>n/2</sup>.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      You cannot reverse a hash back into its input. But if the
                      input is short or predictable, like a weak password, an
                      attacker can hash guesses until one matches.
                    </div>
                  </div>
                </div>
              </div>

              {/* 2.1 How Hashing Forms a Digest */}
              <div id="sec-2-1" className="grid-2">
                <div className="callout">
                  <h3>2.1 What forms a digest: a toy hash</h3>
                  <p>
                    Map <code>a=1, b=2, ..., z=26</code> and sum the letters:
                  </p>
                  <div className="math-box">{`"hello" → 8 + 5 + 12 + 12 + 15 = 52\n"cello" → 3 + 5 + 12 + 12 + 15 = 47`}</div>
                  <p style={{ marginTop: 10 }}>
                    Changing one letter changes the digest. You cannot
                    mathematically reverse <code>47</code> back to{" "}
                    <code>&quot;cello&quot;</code>. <strong>But</strong> you can
                    brute-force all 5-letter words to find{" "}
                    <code>&quot;cello&quot;</code> plus colliding words that
                    also sum to <code>47</code>.
                  </p>
                </div>

                <div className="card">
                  <h3>Determinism &amp; the avalanche effect</h3>
                  <p>
                    Real cryptographic hashes like <code>SHA-256</code> show the{" "}
                    <strong>avalanche effect</strong>: flipping 1 input bit
                    scrambles ~50% of all 256 output bits.
                  </p>
                  <p>
                    <strong>Note:</strong> <code>echo</code> appends a hidden
                    trailing newline (<code>\n</code>) that changes the digest.
                    Always pass <code>-n</code>:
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
                  Figure 2.1. Avalanche effect in SHA-256 and the Birthday
                  Paradox collision bound.
                </div>
              </div>

              {/* 2.2 & 2.3 Hash Properties & Algorithms */}
              <div id="sec-2-2" className="card">
                <h3>2.2 Hash properties &amp; birthday paradox</h3>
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
                    same digest. By the birthday paradox, <code>SHA-256</code>{" "}
                    provides <strong>128-bit collision resistance</strong> (2
                    <sup>128</sup> work).
                  </li>
                </ul>

                <h3 id="sec-2-3" style={{ marginTop: 18 }}>
                  2.3 Hash algorithms
                </h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Digest size</th>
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
                          <span className="tag tag--good">
                            Current standard
                          </span>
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
                          <span className="tag tag--good">Modern standard</span>
                        </td>
                        <td>
                          Won an open public contest. Its sponge construction is
                          immune to length extension.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>BLAKE2 and BLAKE3</strong>
                        </td>
                        <td className="num">256-bit default</td>
                        <td>
                          <span className="tag tag--good">
                            High-speed modern
                          </span>
                        </td>
                        <td>
                          <code>BLAKE3</code> offers parallel Merkle-tree
                          hashing, extendable output, and built-in keyed and KDF
                          modes. <code>BLAKE2b</code> (up to 512 bits) and{" "}
                          <code>BLAKE2s</code> (up to 256 bits) offer fast
                          sequential hashing with keyed MAC mode.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2.4 Secret Keys & Key Space Math */}
              <div id="sec-2-4" className="card">
                <h3>2.4 Secret keys &amp; key space math</h3>
                <p>
                  Designing secure cryptographic math is hard. Separating a
                  publicly vetted algorithm (like <code>AES</code>) from a
                  freshly generated secret bitstring lets billions of sessions
                  reuse the same math safely. <strong>Symmetric keys</strong>{" "}
                  are one identical random bitstring on both ends.{" "}
                  <strong>Asymmetric key pairs</strong> are two mathematically
                  linked keys generated simultaneously.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Key size</th>
                        <th>
                          Possible keys (2<sup>bits</sup>)
                        </th>
                        <th>Security verdict</th>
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
                          <span className="tag tag--bad">Toy example</span>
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
                          <span className="tag tag--warn">Obsolete</span> — 584
                          years exhaustive at 1 billion keys per second, broken
                          by clusters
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
                          <span className="tag tag--good">Classical floor</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="num">
                          <strong>256-bit</strong>
                        </td>
                        <td className="num">
                          <code>1.16 × 10⁷⁷</code>
                        </td>
                        <td>
                          <span className="tag tag--good">
                            Quantum-safe default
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
                <h2>Symmetric cryptography</h2>
                <p className="section__sub">
                  One shared key can hide data, catch changes and derive more
                  keys. This chapter shows which tool does which job, and the
                  nonce rules that keep it safe.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">One shared key, three jobs</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Symmetric cryptography{" "}
                    <span>
                      · fast bulk math using the exact same key on both sides
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Shared secret key</div>
                    <div className="mm-node-desc">
                      held by both peers and never sent in the clear
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Symmetric encryption (AES, ChaCha20)
                      </div>
                      <div className="mm-node-desc">
                        bulk confidentiality, always in an AEAD mode like GCM
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        MAC and HMAC (RFC 2104)
                      </div>
                      <div className="mm-node-desc">
                        keyed integrity and authentication against active MITM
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
                      Use AEAD (AES-GCM or ChaCha20-Poly1305) for bulk data,
                      HKDF for key expansion, and Argon2id for passwords.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;ECB leaks patterns, CBC needs a MAC, GCM does both.
                      Never reuse a nonce.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Symmetric ciphers are fast enough for high-throughput
                      network traffic and full-disk encryption. Combining
                      encryption and integrity in one AEAD call prevents
                      padding-oracle and ciphertext-tampering attacks.
                    </div>
                  </div>
                </div>
              </div>

              {/* 3.1 Symmetric Encryption */}
              <div id="sec-3-1" className="grid-2">
                <div className="callout">
                  <h3>3.1 Symmetric encryption mechanics</h3>
                  <div className="math-box">{`Encrypt: Plaintext (6) × Key (7) = Ciphertext (42)\nDecrypt: Ciphertext (42) ÷ Key (7) = Plaintext (6)`}</div>
                  <p style={{ marginTop: 10 }}>
                    Both sides use the exact same secret key. Modern defaults
                    are <code>AES-128</code>, <code>AES-192</code>, and{" "}
                    <code>AES-256</code> (hardware-accelerated) and{" "}
                    <code>ChaCha20</code> (256-bit, fast in software). Legacy{" "}
                    <code>DES</code> and <code>RC4</code> are broken, and{" "}
                    <code>3DES</code> is deprecated because its 64-bit block
                    size leaks data at scale.
                  </p>
                </div>

                <div className="card">
                  <h3>Quantum safety (Grover&apos;s algorithm)</h3>
                  <p>
                    Quantum computers running Grover&apos;s algorithm achieve
                    only a quadratic search speedup. That halves symmetric key
                    strength, so <code>AES-256</code> and <code>ChaCha20</code>{" "}
                    keep <strong>128-bit post-quantum security</strong>.
                  </p>
                </div>
              </div>

              {/* 3.2 Cipher Modes, AEAD & Nonce Rules */}
              <div id="sec-3-2" className="card">
                <h3>3.2 Cipher modes, AEAD, and nonce rules</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginBottom: 14 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>How it works</th>
                        <th>Status</th>
                        <th>Security notes</th>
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
                          XORs each plaintext block with previous ciphertext
                          block + random IV.
                        </td>
                        <td>
                          <span className="tag tag--warn">Legacy</span>
                        </td>
                        <td>
                          Vulnerable to padding-oracle attacks unless paired
                          with <strong>Encrypt-then-MAC</strong>.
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
                          Fast, but malleable on its own. Nonce reuse exposes
                          plaintext XORs.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>GCM and ChaCha20-Poly1305</strong>
                        </td>
                        <td>
                          CTR block mode (GCM) or stream cipher (ChaCha20) with
                          a built-in authentication tag over ciphertext and
                          associated data (AAD).
                        </td>
                        <td>
                          <span className="tag tag--good">Modern default</span>
                        </td>
                        <td>
                          Single-step AEAD (confidentiality, integrity, and
                          authentication).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div
                  className="callout callout--warn"
                  style={{ marginBottom: 14 }}
                >
                  <strong>Encryption nonce rule.</strong> An encryption nonce
                  (IV) is <strong>public</strong> (sent with the ciphertext) and{" "}
                  <strong>must never be reused with the same key</strong>.
                  Reusing a nonce in CTR, AES-GCM, or ChaCha20-Poly1305 leaks
                  plaintext XORs. In AES-GCM it exposes the internal GHASH key
                  for forgery on future messages, and in ChaCha20-Poly1305 it
                  exposes the per-nonce Poly1305 key.
                </div>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <AeadPipelineDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 3.1. Single-pass AEAD protects plaintext, associated
                  headers, and ciphertext integrity together.
                </div>
              </div>

              {/* 3.3 MAC, HMAC & AEAD */}
              <div id="sec-3-3" className="card">
                <h3>
                  3.3 MAC, HMAC &amp; why plain hashing fails against MITM
                </h3>
                <div className="grid-2" style={{ marginBottom: 14 }}>
                  <div className="callout callout--warn">
                    <h4>Why plain hashing fails in transit</h4>
                    <p>
                      Because <code>SHA-256</code> is public, a
                      man-in-the-middle can intercept <code>Msg + H(Msg)</code>,
                      replace <code>Msg</code> with <code>Msg&apos;</code>,
                      recompute <code>H(Msg&apos;)</code>, and forward both
                      undetected. Encryption alone does not stop tampering,
                      because attackers can still flip ciphertext bits.
                    </p>
                  </div>
                  <div>
                    <h4>HMAC (RFC 2104) and encrypt-then-MAC</h4>
                    <p>
                      A <strong>MAC</strong> (Message Authentication Code)
                      computes a tag with a shared secret key. Naive{" "}
                      <code>H(Key || Msg)</code> allows length-extension
                      attacks, so <strong>HMAC (RFC 2104)</strong> standardizes
                      a nested double-hash construction. Use{" "}
                      <code>HMAC-SHA256</code> for standalone MACs.{" "}
                      <code>Poly1305</code> is a fast one-time polynomial
                      authenticator used inside <code>ChaCha20-Poly1305</code>{" "}
                      AEAD (never reuse a Poly1305 key across messages). If you
                      combine separate encryption and MAC operations, use{" "}
                      <strong>Encrypt-then-MAC</strong>, or prefer AEAD.
                    </p>
                  </div>
                </div>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <HmacVerificationDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 3.2. HMAC guarantees integrity and authentication
                  because the attacker cannot recompute the keyed tag.
                </div>
              </div>

              {/* 3.4 PRFs, KDFs & Auxiliary Values */}
              <div id="sec-3-4" className="card">
                <h3>3.4 PRFs, KDFs &amp; auxiliary values</h3>
                <p>
                  A <strong>PRF</strong> (pseudorandom function, such as{" "}
                  <code>HMAC-SHA256</code>) maps a secret key and input to a
                  fixed-length pseudorandom output. A key-derivation function (
                  <strong>KDF</strong>) such as <code>HKDF</code> (RFC 5869)
                  builds on a PRF in two steps (Extract and Expand) to derive
                  separate labeled session keys up to{" "}
                  <code>255 × hash length</code> bytes (<code>8,160</code> bytes
                  for SHA-256). A <strong>password KDF</strong> (
                  <code>Argon2id</code>, <code>scrypt</code>, or{" "}
                  <code>bcrypt</code>) adds a random <strong>salt</strong> and
                  deliberate CPU and memory cost. At <code>0.1s</code> per guess
                  sequentially on one core, 1 trillion guesses take{" "}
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
                        <th>Primary purpose</th>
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
                          <strong>HKDF (RFC 5869)</strong>
                        </td>
                        <td>Secret, optional salt, context label, length</td>
                        <td>Bounded key material (up to 255 × hash length)</td>
                        <td>Fast</td>
                        <td>Expand one shared secret into labeled keys</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Password KDF</strong>
                        </td>
                        <td>Password, salt, cost parameters</td>
                        <td>Hardened key or password hash</td>
                        <td>
                          <span className="tag tag--good">
                            Intentionally slow
                          </span>
                        </td>
                        <td>
                          Defeat brute-force cracking (<code>Argon2id</code>)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h4>Salt, nonce and IV, pepper, and seed</h4>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Value</th>
                        <th>Secret?</th>
                        <th>Unique per operation?</th>
                        <th>Stored with output?</th>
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
                          Defeats rainbow tables and makes identical passwords
                          hash differently.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Nonce (IV)</strong>
                        </td>
                        <td>No</td>
                        <td>Yes (per key)</td>
                        <td>Yes</td>
                        <td>
                          Randomizes ciphertext (IND-CPA). Never reuse one with
                          the same key.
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
                <h2>Asymmetric cryptography &amp; digital signatures</h2>
                <p className="section__sub">
                  A key pair lets anyone encrypt to you or check your signature
                  without a shared secret. RSA is the worked example, and nonce
                  reuse is the classic way that signatures fail.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">One key pair, three operations</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Asymmetric cryptography{" "}
                    <span>· which key acts first depends on the operation</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Public / private key pair
                    </div>
                    <div className="mm-node-desc">
                      two linked keys, too slow for bulk data, so used for
                      handshakes and identity
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Encryption (RSA-OAEP, or KEM / HPKE)
                      </div>
                      <div className="mm-node-desc">
                        Public key locks and private key opens (small payloads
                        or key wrapping)
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Digital signatures (RSA, DSA, ECDSA, Ed25519)
                      </div>
                      <div className="mm-node-desc">
                        Private signs → Public verifies (Integrity + Auth +
                        Non-Repudiation)
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Key exchange (RSA, DH, ECDH)
                      </div>
                      <div className="mm-node-desc">
                        Both sides participate → Shared secret
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Public key first gives confidentiality. Private key first
                      gives publicly verifiable authentication and
                      non-repudiation.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Public locks, private opens. Private signs, public
                      checks.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Asymmetric math is far slower than symmetric ciphers.
                      Never encrypt bulk files with RSA. Hash files before
                      signing, and wrap symmetric keys for bulk data.
                    </div>
                  </div>
                </div>
              </div>

              {/* 4.1 Asymmetric Capability Matrix */}
              <div id="sec-4-1" className="card">
                <h3>4.1 Asymmetric capability matrix</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Encryption</th>
                        <th>Digital signatures</th>
                        <th>Key exchange</th>
                        <th>Forward secrecy?</th>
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
                          <span className="tag tag--warn">Yes (static)</span>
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
                          <span className="tag tag--good">Yes (only)</span>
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
                          <span className="tag tag--good">Yes (only)</span>
                        </td>
                        <td>
                          <span className="tag tag--good">Yes (ephemeral)</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4.2 Worked Small-Prime RSA Math */}
              <div id="sec-4-2" className="callout">
                <h3>4.2 Worked example: small-prime RSA</h3>
                <ol>
                  <li>
                    Pick primes <code>p = 11, q = 13</code> → modulus{" "}
                    <code>n = 143</code>, totient{" "}
                    <code>φ(n) = 10 × 12 = 120</code>.
                  </li>
                  <li>
                    Choose public exponent <code>e = 7</code>. Compute private
                    exponent <code>d = 103</code> since{" "}
                    <code>(7 × 103) mod 120 = 1</code>.
                  </li>
                  <li>
                    <strong>Encrypt</strong> <code>m = 9</code> with public key{" "}
                    <code>(143, 7)</code>: <code>c = 9⁷ mod 143 = 48</code>.
                  </li>
                  <li>
                    <strong>Decrypt</strong> <code>c = 48</code> with private
                    key <code>(143, 103)</code>:{" "}
                    <code>m = 48¹⁰³ mod 143 = 9</code>.
                  </li>
                </ol>
                <p style={{ marginTop: 8 }}>
                  <strong>Rule.</strong> Always use <code>RSA-OAEP</code>{" "}
                  padding for encryption and <code>RSA-PSS</code> for
                  signatures. Real RSA signatures are not &quot;encrypting with
                  the private key.&quot; <code>RSA-PSS</code> hashes the message
                  with a random salt and encodes a structured block before
                  applying the private-key operation. For large payloads, use{" "}
                  <em>hybrid encryption</em> (wrap a random AES key with RSA).
                </p>
              </div>

              {/* 4.3 Digital signatures */}
              <div id="sec-4-3" className="card">
                <h3>4.3 Digital signatures: RSA, ECDSA, and Ed25519</h3>
                <p>
                  Only peers that share the secret key can verify a MAC. Anyone
                  with the signer&apos;s public key can verify a{" "}
                  <strong>digital signature</strong>, and only signatures
                  provide <strong>non-repudiation</strong>.
                </p>
                <div className="grid-2" style={{ marginBottom: 16 }}>
                  <div>
                    <h4>RSA signatures</h4>
                    <p>
                      Hash the file into a fixed-length <code>SHA-256</code>{" "}
                      digest first so RSA never processes gigabyte files
                      directly. Then sign the digest with the private key using{" "}
                      <code>RSA-PSS</code>. Verifiers hash the file and check
                      the signature with the public key.
                    </p>
                  </div>
                  <div>
                    <h4>
                      DSA, ECDSA, and secret nonce <code>k</code>
                    </h4>
                    <p>
                      No encryption happens. Dedicated <code>Sign()</code> and{" "}
                      <code>Verify()</code> formulas output <code>(r, s)</code>{" "}
                      and valid or invalid. <strong>Watch out.</strong> Unlike a
                      public encryption nonce, the DSA and ECDSA per-signature
                      nonce <code>k</code> must be both <strong>secret</strong>{" "}
                      and <strong>unique</strong>. Exposing or reusing{" "}
                      <code>k</code> leaks the private key algebraically. Use
                      deterministic RFC 6979 or <code>Ed25519</code>.
                    </p>
                  </div>
                </div>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <SignatureFlowsDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 4.1. RSA hashes and signs with the private key. DSA and
                  ECDSA hash the data and run dedicated Sign and Verify
                  formulas.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: KEY EXCHANGE & FORWARD SECRECY */}
          <section id="sec-5" className="section">
            <div className="section__head">
              <div className="section__num">05</div>
              <div>
                <h2>Key exchange &amp; forward secrecy</h2>
                <p className="section__sub">
                  Two sides can agree on a secret over an open network.
                  Throwaway key pairs make the agreement forward secret, so a
                  key stolen later cannot open recorded traffic.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Agreeing on a secret in public</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Key exchange{" "}
                    <span>
                      · so both sides can use fast symmetric crypto without
                      sending a key
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Key exchange → shared secret → PRF → session keys
                    </div>
                    <div className="mm-node-desc">
                      raw agreed seed feeds HKDF to mint symmetric keys
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Static RSA key exchange (legacy)
                      </div>
                      <div className="mm-node-desc">
                        no forward secrecy — stolen private key decrypts past
                        recordings
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Ephemeral Diffie-Hellman (DHE / ECDHE)
                      </div>
                      <div className="mm-node-desc">
                        forward secrecy, because temporary exponents are purged
                        from RAM immediately
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Forward secrecy requires ephemeral private values that
                      never touch disk and are erased from RAM right after
                      computing the shared secret.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Never send the secret. Compute it on both sides,
                      then burn the scratchpad.&quot;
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
              <div className="grid-2">
                <div id="sec-5-1" className="card">
                  <h3>5.1 Key exchange &amp; static RSA limits</h3>
                  <p>
                    A <strong>shared secret</strong> is the raw value that a key
                    exchange produces. <strong>Secret keys</strong> are the
                    symmetric keys derived from it through a KDF such as{" "}
                    <code>HKDF</code>. In legacy{" "}
                    <strong>RSA key exchange</strong>, the client encrypts a
                    random seed with the server&apos;s static RSA public key. If
                    that long-term private key leaks years later, an attacker
                    who recorded past handshakes can decrypt every archived
                    session (<em>Harvest Now, Decrypt Later</em>).
                  </p>
                </div>

                <div id="sec-5-2" className="callout">
                  <h3>5.2 Why addition fails: a Diffie-Hellman analogy</h3>
                  <div className="math-box">{`Public base = 27\nAlice picks 11 → sends 27 + 11 = 38\nBob   picks 35 → sends 27 + 35 = 62\nBoth compute: 62 + 11 = 73 and 38 + 35 = 73`}</div>
                  <p style={{ marginTop: 8 }}>
                    Eve reverses addition in one step (
                    <code>38 + 62 − 27 = 73</code>). Real Diffie-Hellman uses{" "}
                    <strong>modular exponentiation</strong> over a large prime.
                    For example, with prime <code>13</code> and base{" "}
                    <code>6</code>, both <code>6⁵ mod 13 = 2</code> and{" "}
                    <code>6¹⁷ mod 13 = 2</code> yield <code>2</code>. With a
                    2048-bit prime, recovering the exponent from the remainder
                    is infeasible.
                  </p>
                </div>
              </div>

              {/* Worked Real DH Math + SVG */}
              <div id="sec-5-3" className="card">
                <h3>5.3 Worked Diffie-Hellman exchange</h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <DiffieHellmanDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 5.1. Alice and Bob compute S = 3 independently and
                  purge ephemeral exponents from RAM for forward secrecy.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: ELLIPTIC CURVE & POST-QUANTUM CRYPTOGRAPHY */}
          <section id="sec-6" className="section">
            <div className="section__head">
              <div className="section__num">06</div>
              <div>
                <h2>Elliptic curve &amp; post-quantum cryptography</h2>
                <p className="section__sub">
                  Elliptic curves give the same security as RSA with much
                  smaller keys. Quantum computers break both, so new standards
                  replace them with lattice and hash-based math.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Upgrading the math engine</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Asymmetric math engines{" "}
                    <span>· same roles, stronger foundations</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Underlying hard problem</div>
                    <div className="mm-node-desc">
                      curve points replace large integers today, and lattices
                      are next
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        ECC (ECDSA, ECDH, Ed25519, X25519)
                      </div>
                      <div className="mm-node-desc">
                        256-bit keys match 3072-bit RSA for signatures and key
                        exchange
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Post-quantum (ML-KEM, ML-DSA, SLH-DSA)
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
                      ECC shrinks keys today. Hybrid X25519 + ML-KEM protects
                      key exchanges against future quantum computers.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Shor breaks RSA and ECC. Grover only halves
                      AES.&quot;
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
                <h3>6.1 Elliptic curve cryptography</h3>
                <p>
                  ECC replaces large-integer math with{" "}
                  <strong>(x, y) points</strong> on a named curve over a finite
                  field (<code>mod p</code>). Standard curves include{" "}
                  <code>P-256</code> (Weierstrass form{" "}
                  <code>y² = x³ + ax + b</code>) and <code>Curve25519</code>{" "}
                  (Montgomery form). Adding a public generator point{" "}
                  <code>G</code> to itself <code>k</code> times computes public
                  point <code>Q = k × G</code> quickly, but recovering private
                  scalar <code>k</code> from <code>G</code> and <code>Q</code>{" "}
                  is infeasible. <code>Ed25519</code>, <code>X25519</code>,{" "}
                  <code>ECDSA</code>, and <code>ECDH</code> are modern defaults.
                </p>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <EllipticCurveDiagram />
                </div>
                <div className="diagram-caption" style={{ marginBottom: 16 }}>
                  Figure 6.1. Geometric point addition on an elliptic curve and
                  128-bit equivalent key sizes across AES, ECC, and RSA.
                </div>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Security level</th>
                        <th>Symmetric</th>
                        <th>ECC key</th>
                        <th>RSA or DH key</th>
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
                          <code>256-bit</code> (X25519 or P-256)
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
                          <code>521-bit</code> (P-521)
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
                <h3>6.2 Post-quantum cryptography (PQC)</h3>
                <p>
                  Quantum algorithms threaten classical public-key math far more
                  than symmetric ciphers:
                </p>
                <ul>
                  <li>
                    <strong>Quantum impact.</strong> Shor&apos;s algorithm
                    breaks RSA, DH, DSA, ECDSA, and ECDH in polynomial time.
                    Grover&apos;s algorithm halves symmetric key strength and
                    hash pre-image strength, so <code>AES-256</code> keeps
                    128-bit security. Use <code>SHA-384</code> or{" "}
                    <code>SHA-512</code> when you need extra post-quantum
                    collision margin.
                  </li>
                  <li>
                    <strong>NIST standards.</strong> NIST standardized{" "}
                    <code>ML-KEM</code> (Kyber, FIPS 203) for key encapsulation,{" "}
                    <code>ML-DSA</code> (Dilithium, FIPS 204) for lattice
                    signatures, and <code>SLH-DSA</code> (SPHINCS+, FIPS 205)
                    for stateless hash-based signatures.
                  </li>
                  <li>
                    <strong>Hybrid key exchange.</strong> Deploying{" "}
                    <code>X25519 + ML-KEM-768</code> protects recorded traffic
                    even if either classical ECC or lattice math is weakened
                    later.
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
                <h2>PKI, certificates &amp; TLS 1.3</h2>
                <p className="section__sub">
                  A certificate proves which public key belongs to which name.
                  TLS 1.3 combines that proof with key exchange and AEAD in one
                  round trip.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Passports &amp; verified tunnels</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    PKI &amp; TLS 1.3{" "}
                    <span>· proving identity before locking the channel</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Public key (face) + X.509 certificate (passport) + CA
                      (issuer)
                    </div>
                    <div className="mm-node-desc">
                      binds a domain name to a real public key via signed trust
                      chains
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Trust chain</div>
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
                      Diffie-Hellman stops passive eavesdroppers. PKI
                      certificates and signatures stop active man-in-the-middle
                      impersonation.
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
                      Your browser checks that the certificate chains to a
                      built-in root CA and is not expired or revoked. It also
                      checks the server&apos;s live signature over the
                      handshake.
                    </div>
                  </div>
                </div>
              </div>

              {/* 7.1 PKI & Trust Chain */}
              <div id="sec-7-1" className="card">
                <h3>
                  7.1 Closing the MITM gap with PKI &amp; X.509 certificates
                </h3>
                <p>
                  An <strong>X.509 certificate</strong> binds a domain name
                  (Subject Alternative Name, or SAN), server public key,
                  validity window, and issuer signature. Certificate authorities
                  and browsers handle revocation with short-lived automated
                  certificates, Certificate Revocation Lists (CRLs), and OCSP
                  stapling.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <TrustChainDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 7.1. Three-tier X.509 chain of trust from a
                  pre-installed Root CA to the leaf server certificate.
                </div>
              </div>

              {/* 7.2 End-to-End TLS 1.3 */}
              <div id="sec-7-2" className="card">
                <h3>7.2 End-to-end TLS 1.3 (1-RTT) handshake</h3>
                <p>
                  TLS 1.3 completes key agreement, key derivation, and server
                  authentication in one round trip:
                </p>
                <ol>
                  <li>
                    <strong>Exchange key shares.</strong> The client and server
                    exchange ephemeral <code>X25519 + ML-KEM-768</code> public
                    values to compute a forward-secret shared secret.
                  </li>
                  <li>
                    <strong>Derive handshake keys.</strong> Both peers run{" "}
                    <code>HKDF</code> (using the negotiated <code>SHA-256</code>{" "}
                    or <code>SHA-384</code> hash) to derive handshake keys that
                    encrypt the rest of the handshake.
                  </li>
                  <li>
                    <strong>Authenticate the server.</strong> The server sends
                    its encrypted X.509 certificate chain, signs the transcript
                    hash with its private key (<code>ECDSA</code>,{" "}
                    <code>Ed25519</code>, or <code>RSA-PSS</code>), and proves
                    handshake integrity with <code>HMAC</code>.
                  </li>
                  <li>
                    <strong>Stream AEAD records.</strong> Both peers derive
                    directional application keys with <code>HKDF</code> and
                    encrypt application data with <code>AES-256-GCM</code>{" "}
                    (paired with <code>SHA-384</code>) or{" "}
                    <code>ChaCha20-Poly1305</code> (paired with{" "}
                    <code>SHA-256</code>).
                  </li>
                </ol>

                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap">
                  <TlsHandshakeDiagram />
                </div>
                <div className="diagram-caption">
                  Figure 7.2. How TLS 1.3 combines key exchange, PKI signatures,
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
                <h2>Production defaults</h2>
                <p className="section__sub">
                  Which algorithm and settings to use for each job.
                </p>
              </div>
            </div>

            <div className="scroll-hint">← Swipe to scroll →</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Modern default</th>
                    <th>Legacy / deprecated</th>
                    <th>Key notes</th>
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
                      <strong>Bulk encryption</strong>
                    </td>
                    <td>
                      <code>AES-256-GCM</code>, <code>ChaCha20-Poly1305</code>
                    </td>
                    <td>AES-ECB, DES, 3DES, RC4</td>
                    <td>
                      <span className="tag tag--good">AEAD default</span> Never
                      reuse a nonce.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>MAC and authentication tag</strong>
                    </td>
                    <td>
                      <code>HMAC-SHA256</code>
                    </td>
                    <td>
                      <code>H(Key || Msg)</code>, HMAC-MD5
                    </td>
                    <td>
                      Use AEAD when encrypting and authenticating.{" "}
                      <code>Poly1305</code> is a one-time MAC used only inside{" "}
                      <code>ChaCha20-Poly1305</code>.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Password storage</strong>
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
                      <strong>Key expansion</strong>
                    </td>
                    <td>
                      <code>HKDF-SHA256</code>
                    </td>
                    <td>Custom hashing</td>
                    <td>Pass distinct context labels per derived key.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Digital signatures</strong>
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
                      <strong>Key exchange</strong>
                    </td>
                    <td>
                      <code>X25519</code>, <code>ECDHE (P-256)</code>
                    </td>
                    <td>Static RSA, 1024-bit DH</td>
                    <td>
                      <span className="tag tag--good">Ephemeral</span> Required
                      for forward secrecy.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Post-quantum hybrid key exchange</strong>
                    </td>
                    <td>
                      <code>X25519 + ML-KEM-768</code>
                    </td>
                    <td>Unvetted schemes</td>
                    <td>
                      Defends recorded traffic against harvest-now,
                      decrypt-later attacks.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Post-quantum signatures</strong>
                    </td>
                    <td>
                      <code>ML-DSA</code>, <code>SLH-DSA</code>
                    </td>
                    <td>Unvetted schemes</td>
                    <td>
                      NIST FIPS 204 and 205 standards for post-quantum
                      authentication.
                    </td>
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
                <h2>Production security checklist</h2>
                <p className="section__sub">
                  Checks to run before shipping code that uses cryptography.
                </p>
              </div>
            </div>

            <div className="checklist-panel">
              <h3>What to check</h3>
              <ul className="checklist-panel__grid">
                <li>
                  <strong>
                    1. Use dedicated password KDFs instead of SHA-256
                  </strong>
                  GPUs compute billions of fast hashes per second. Always use{" "}
                  <code>Argon2id</code>, <code>scrypt</code>, or{" "}
                  <code>bcrypt</code> with a unique random salt.
                </li>
                <li>
                  <strong>
                    2. Treat Base64 and standard JWTs as encoded, not encrypted
                  </strong>
                  Encoding is publicly reversible. Standard JWTs (JWS) prove
                  only integrity. Use <code>JWE</code> or server-side sessions
                  for secrets.
                </li>
                <li>
                  <strong>
                    3. Guarantee unique nonces for AES-GCM and ChaCha20-Poly1305
                  </strong>
                  Reusing a nonce with the same key leaks plaintext XORs. In
                  AES-GCM it exposes the internal GHASH key, and in
                  ChaCha20-Poly1305 it exposes the per-nonce Poly1305 key,
                  allowing forged messages.
                </li>
                <li>
                  <strong>
                    4. Never use AES-ECB; use an authenticated mode
                  </strong>
                  ECB encrypts identical plaintext blocks into identical
                  ciphertext blocks, which leaves structural patterns visible.
                </li>
                <li>
                  <strong>5. Use AEAD or Encrypt-then-MAC</strong>
                  MAC-then-Encrypt enables padding-oracle attacks. Always use{" "}
                  AEAD, or strictly <strong>Encrypt-then-MAC</strong> if you
                  combine separate encryption and MAC operations.
                </li>
                <li>
                  <strong>
                    6. Use ephemeral key exchange instead of static RSA
                  </strong>
                  Static RSA lacks forward secrecy. If the server&apos;s private
                  key leaks later, an attacker can decrypt previously recorded
                  sessions.
                </li>
                <li>
                  <strong>
                    7. Use deterministic nonces (RFC 6979) or Ed25519 for
                    signatures
                  </strong>
                  Exposing or reusing the secret per-signature nonce{" "}
                  <code>k</code> across two DSA or ECDSA signatures leaks the
                  private key algebraically.
                </li>
                <li>
                  <strong>8. Rely on audited cryptographic libraries</strong>
                  Use vetted, misuse-resistant libraries (libsodium, Tink,
                  OpenSSL or BoringSSL, Go <code>crypto/*</code>) and OS
                  CSPRNGs.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          lead="Cryptography keeps data private on networks anyone can read, and proves who sent it."
          basics={{
            goalsTitle: "What it protects",
            goals: [
              ["Confidentiality", "Only the right people can read it."],
              ["Integrity", "Nobody can change it without being noticed."],
              ["Authentication", "You know who it came from."],
              ["Non-repudiation", "The sender cannot deny it later."],
            ],
            ideasTitle: "The ideas behind it",
            ideas: [
              {
                icon: "fingerprint",
                name: "Hash",
                text: "Turns any data into a short, fixed-size fingerprint. There is no way back to the data.",
                but: "anyone can make one, so it does not prove who did.",
              },
              {
                icon: "key",
                name: "Shared key",
                text: "One key locks and unlocks. It is fast enough for any amount of data.",
                but: "how do both sides get the same key?",
              },
              {
                icon: "halves",
                name: "Key pair",
                text: "A public key to give away and a private key to keep. Strangers can now agree on a shared key.",
                but: "whose public key is it, really?",
              },
              {
                icon: "certificate",
                name: "Certificate",
                text: 'An authority you already trust signs "this key belongs to this name".',
                but: "it only helps if your side checks it.",
              },
            ],
          }}
          topicsTitle="How cryptography works"
          topics={[
            {
              title: "Encoding, hashing, and encryption",
              summary:
                "Only encryption hides data, and only a key proves who sent it.",
              points: [
                "A hash is deterministic and one-way, so changing one bit scrambles the digest. Short or predictable inputs can still be guessed.",
                "Keep the key secret, not the algorithm. Each extra key bit doubles brute-force work.",
              ],
            },
            {
              title: "Symmetric encryption and key derivation",
              summary:
                "One shared secret key encrypts bulk data fast, detects tampering, and derives separate keys.",
              points: [
                "Use authenticated encryption such as AES-256-GCM or ChaCha20-Poly1305, and never reuse a nonce with the same key.",
                "Expand shared secrets into labeled keys with HKDF. Hash passwords with slow, salted Argon2id.",
              ],
            },
            {
              title: "Asymmetric cryptography and signatures",
              summary:
                "A public and private key pair lets strangers verify authorship and wrap keys without sharing a secret first.",
              points: [
                "Asymmetric math is slow, so systems use it to protect keys and hashes instead of bulk payloads.",
                "Only digital signatures give non-repudiation because only the private-key holder can create them.",
              ],
            },
            {
              title: "Key exchange and forward secrecy",
              summary:
                "Two sides can agree on a shared secret over an open network without sending it.",
              points: [
                "Diffie-Hellman lets each side combine its own private key with the other side's public key to reach the same secret.",
                "Throwaway keys per session give forward secrecy, so a leaked server key cannot open recorded traffic.",
              ],
            },
            {
              title: "Certificates and TLS 1.3",
              summary:
                "Key exchange stops eavesdroppers, while certificates and signatures stop impersonators.",
              points: [
                "An X.509 certificate ties a domain name to a public key, signed by a certificate authority chain your device trusts.",
                "In TLS 1.3, the server signs the handshake to prove it holds the private key, then both sides switch to AEAD in one round trip.",
              ],
            },
            {
              title: "Elliptic curves and post-quantum readiness",
              summary:
                "Modern curves shrink keys, and hybrid key exchange defends recorded traffic against future quantum computers.",
              points: [
                "Elliptic curves such as X25519 and P-256 match RSA security with much smaller keys and faster handshakes.",
                "Deploy hybrid X25519 and ML-KEM-768 now to stop recorded traffic from being decrypted later, and plan for ML-DSA signatures.",
              ],
            },
          ]}
          changes={[
            {
              job: "Agreeing on a key",
              before: "RSA key transport",
              now: "X25519 + ML-KEM-768",
              why: "A leaked server key or future quantum computer cannot open recorded traffic.",
            },
            {
              job: "Encrypting",
              before: "RC4, 3DES, AES-CBC",
              now: "AES-GCM, ChaCha20-Poly1305",
              why: "Hiding data was not enough. Changes must be caught too.",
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
              why: "Smaller keys and fewer verification pitfalls.",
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
              "Authentication",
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
                "A fingerprint you cannot reverse",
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
                "HMAC-SHA256 (or Poly1305 inside AEAD)",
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
                [
                  "To encrypt",
                  "The public key locks, and the private key opens.",
                ],
                [
                  "To sign",
                  "The private key signs, and the public key checks.",
                ],
                [
                  "To agree",
                  "Both sides use their own private key and the other's public key.",
                ],
                [
                  "Shared key",
                  "One key does both jobs. It is fast, so it carries the data.",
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
                ["Nonce and IV", "Public, new for every message."],
                ["Pepper", "Secret, kept outside the database."],
                [
                  "Password hash",
                  "Slow on purpose: Argon2id, scrypt, and bcrypt.",
                ],
              ],
            },
            {
              title: "Key strength",
              rows: [
                ["128-bit", "Matches AES-128, P-256, and RSA 3072."],
                ["256-bit", "Matches AES-256, P-521, and RSA 15360."],
                ["Collisions", "SHA-256 gives 128 bits, half its size."],
                ["Quantum", "Breaks RSA and ECC. Halves AES, so use 256-bit."],
              ],
            },
          ]}
          never={[
            "Store passwords as plain SHA-256",
            "Treat Base64 or a signed JWT as encrypted",
            "Encrypt with ECB, or with CBC and no MAC",
            "Write your own cryptography instead of using an audited library",
          ]}
          takeaway="Key pairs let strangers agree on a secret and prove who they are. A fast shared key does the rest. Real failures usually come from a missing check or a reused value, not from a broken algorithm."
        />
      </main>
    </>
  );
}
