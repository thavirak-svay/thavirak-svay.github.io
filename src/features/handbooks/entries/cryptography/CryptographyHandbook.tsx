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
import { CRYPTOGRAPHY_ROADMAP } from "./roadmap";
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

const { Hero, Section, Card } = handbookParts("cryptography");

export function CryptographyHandbook() {
  return (
    <>
      <Hero>
        A guide for engineers who use cryptography in their applications. It
        covers hashing, symmetric and asymmetric cryptography, key exchange,
        PKI, and TLS 1.3, with safe defaults and the mistakes that break them.
      </Hero>

      <main>
        <TopicRoadmap
          lead="Follow the line from top to bottom to learn the topics in order. Each box opens the section that explains it."
          stages={CRYPTOGRAPHY_ROADMAP}
        />
        <div className="container">
          <Section
            id="sec-1"
            lead="Encoding, hashing, and encryption can look alike, but each one protects something different. Pick the tool by the property you need."
          >
            <MentalModel
              title="Encoding vs. hashing vs. encryption"
              topic="Data transformations"
              note="three operations that look similar on the wire"
              root={[
                "Original data (plaintext)",
                "choose the operation that matches your security goal",
              ]}
              parts={[
                [
                  "Encoding (Base64, UTF-8, hex)",
                  "changes the format, anyone can reverse it, no security",
                ],
                [
                  "Hashing (SHA-256, SHA-3)",
                  "one-way fingerprint that detects changes (integrity)",
                ],
                [
                  "Encryption (AES, ChaCha20, RSA)",
                  "reversible with a key, hides content (confidentiality)",
                ],
              ]}
              rule="Encoding solves transport format, hashing solves integrity, and encryption solves confidentiality."
              hook="Encode to ship, hash to check, encrypt to hide."
              plain="Base64 looks unreadable, but any tool decodes it without a key. Decide which security property you need before you pick a tool."
            />
            <Card id="sec-1-1">
              <p>
                Every cryptographic tool provides one or more of these five
                properties. Mixing them up causes real bugs, such as using
                Base64 to hide a password.
              </p>
              <Table
                head={["Property", "What it means", "Provided by"]}
                rows={[
                  [
                    "Confidentiality",
                    "Only someone with the key can read the plaintext, in transit or at rest.",
                    "Symmetric and asymmetric encryption",
                  ],
                  [
                    "Integrity",
                    "Any change to the data is detected. A plain hash catches accidents. A MAC or a signature also catches an attacker.",
                    "Hashing (accidents only), MAC, digital signatures",
                  ],
                  [
                    "Authentication",
                    "You know who created the message: a peer with the shared secret key, or the holder of a private key.",
                    "MAC, digital signatures",
                  ],
                  [
                    "Non-repudiation",
                    "The signer cannot deny the message to a third party. A MAC cannot give this, because both peers hold the same key.",
                    "Digital signatures only",
                  ],
                  [
                    "Forward secrecy (PFS)",
                    "Recorded traffic stays unreadable even if a long-term private key is stolen later.",
                    <>
                      Ephemeral Diffie-Hellman (<code>DHE</code>,{" "}
                      <code>ECDHE</code>)
                    </>,
                  ],
                ]}
              />
            </Card>
            <Card id="sec-1-2">
              <Table
                head={[
                  "Operation",
                  "Reversible?",
                  "Key?",
                  "Security goal",
                  "Examples",
                ]}
                rows={[
                  [
                    "Encoding",
                    "Yes, by anyone",
                    "No",
                    "None",
                    <>
                      <code>Base64</code>, <code>Base64Url</code>,{" "}
                      <code>UTF-8</code>, <code>hex</code>
                    </>,
                  ],
                  [
                    "Hashing",
                    "No (one-way)",
                    "No",
                    "Integrity against accidents",
                    <>
                      <code>SHA-256</code>, <code>SHA-3</code>,{" "}
                      <code>BLAKE3</code>
                    </>,
                  ],
                  [
                    "Encryption",
                    "Yes, with the key",
                    "Yes",
                    "Confidentiality",
                    <>
                      <code>AES-GCM</code>, <code>ChaCha20-Poly1305</code>,{" "}
                      <code>RSA-OAEP</code>
                    </>,
                  ],
                ]}
              />
              <Figure caption="Figure 1.1. Encoding, hashing, and encryption side by side.">
                <TransformationsDiagram />
              </Figure>
              <Warning title="A standard JWT is encoded and signed, not encrypted">
                A signed JWT (JWS) has three parts:{" "}
                <code>header.payload.signature</code>. The header and payload
                are plain JSON in <code>Base64Url</code>, so anyone who holds
                the token can read them. The signature only detects tampering.
                For confidentiality, use JWE or keep the data on the server.
              </Warning>
            </Card>
            <Card id="sec-1-3">
              <ul>
                <li>
                  <strong>Kerckhoffs&apos;s principle.</strong> A system must
                  stay secure when everything about it is public except the key.
                  Do not use a product that keeps its algorithm secret.
                </li>
                <li>
                  <strong>Computational security.</strong> Practical ciphers can
                  be broken in theory. The work, such as 2<sup>128</sup>{" "}
                  operations, is what makes it infeasible.
                </li>
                <li>
                  <strong>IND-CPA.</strong> Encrypting the same message twice
                  must give different ciphertexts. A fresh nonce or IV provides
                  this.
                </li>
                <li>
                  <strong>IND-CCA2.</strong> The system stays secure even if an
                  attacker can submit modified ciphertexts for decryption. AEAD
                  provides this, because it rejects them.
                </li>
              </ul>
            </Card>
          </Section>

          <Section
            id="sec-2"
            lead="A hash shows that data did not change, but anyone can compute one. A secret key adds the part that an attacker cannot guess."
          >
            <MentalModel
              title="Digital fingerprints & key space"
              topic="Base ingredients"
              note="fingerprints for integrity, random bits for secrecy"
              root={[
                "Hashing + secret keys",
                "the two building blocks under every higher-level protocol",
              ]}
              parts={[
                [
                  "Hash digest",
                  "fixed length, deterministic, fast, and one-way (avalanche effect)",
                ],
                [
                  "Secret key",
                  "random bits kept private, where each added bit doubles the brute-force work",
                ],
              ]}
              rule="The same input always gives the same digest. Any key can be brute-forced in theory, so key length is what makes it infeasible."
              hook={
                <>
                  One-way does not stop guessing. Collisions cost 2
                  <sup>n/2</sup>.
                </>
              }
              plain="You cannot reverse a digest. But if the input is short or predictable, like a weak password, an attacker can hash guesses until one matches."
            />
            <Card id="sec-2-1">
              <p>
                Give each letter a number, <code>a=1, b=2, ..., z=26</code>, and
                add them up:
              </p>
              <div className="math-box">{`"hello" → 8 + 5 + 12 + 12 + 15 = 52\n"cello" → 3 + 5 + 12 + 12 + 15 = 47`}</div>
              <p>
                One changed letter changes the digest, and <code>47</code> alone
                does not tell you the word. You can still try every five-letter
                word. You will find <code>cello</code>, and also other words
                that add up to <code>47</code>. Those are collisions.
              </p>
              <p>
                A real hash such as <code>SHA-256</code> shows the{" "}
                <strong>avalanche effect</strong>: if you flip one input bit,
                about half of the 256 output bits change.
              </p>
              <Figure caption="Figure 2.1. The avalanche effect in SHA-256, and the birthday bound on collisions.">
                <AvalancheBirthdayDiagram />
              </Figure>
              <p>
                When two systems get different digests for the same text, look
                for a hidden newline first. <code>echo</code> adds one:
              </p>
              <Code>{`printf '%s' 'hello' | sha256sum   # hashes 5 bytes
echo 'hello' | sha256sum          # hashes 6 bytes, with the newline`}</Code>
            </Card>
            <Card id="sec-2-2">
              <p>
                For a digest of <code>n</code> bits, a secure hash has three
                properties:
              </p>
              <ul>
                <li>
                  <strong>
                    Pre-image resistance (2<sup>n</sup>).
                  </strong>{" "}
                  Given a digest <code>h</code>, you cannot find an input{" "}
                  <code>m</code> with <code>H(m) = h</code>.
                </li>
                <li>
                  <strong>
                    Second pre-image resistance (2<sup>n</sup>).
                  </strong>{" "}
                  Given <code>m₁</code>, you cannot find a different{" "}
                  <code>m₂</code> with the same digest.
                </li>
                <li>
                  <strong>
                    Collision resistance (2<sup>n/2</sup>).
                  </strong>{" "}
                  You cannot find any two inputs with the same digest. By the{" "}
                  <strong>birthday paradox</strong>, any matching pair will do,
                  so this takes only the square root of the work.{" "}
                  <code>SHA-256</code> gives 128-bit collision resistance.
                </li>
              </ul>
              <Warning title="A hash does not hide a short or common value">
                There are only 10 billion ten-digit phone numbers. A computer
                can hash them all in minutes and find yours. To replace such a
                value with a token, use HMAC with a secret key.
              </Warning>
            </Card>
            <Card id="sec-2-3">
              <Table
                head={["Algorithm", "Digest size", "Status", "Notes"]}
                rows={[
                  [
                    "MD5, SHA-1",
                    "128, 160 bits",
                    "Broken",
                    "Practical collisions exist. Never use them for security.",
                  ],
                  [
                    "SHA-2",
                    "224 to 512 bits",
                    "Current standard",
                    <>
                      <code>SHA-256</code> is the default. It uses the
                      Merkle–Damgård construction, so <code>H(key || msg)</code>{" "}
                      is open to length extension. Use HMAC.
                    </>,
                  ],
                  [
                    "SHA-3 (Keccak)",
                    "224 to 512 bits",
                    "Modern standard",
                    "Its sponge construction is immune to length extension. It is the backup if SHA-2 is ever broken.",
                  ],
                  [
                    "BLAKE2, BLAKE3",
                    "256 bits by default (BLAKE3)",
                    "Fast and modern",
                    "Very fast on large files. Not approved where FIPS rules apply.",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-2-4">
              <p>
                The algorithm, such as <code>AES</code>, is public and well
                tested. The key is random bits that you generate and keep
                secret.
              </p>
              <ul>
                <li>
                  <strong>Symmetric key.</strong> The same random bits on both
                  sides.
                </li>
                <li>
                  <strong>Asymmetric key pair.</strong> Two mathematically
                  linked keys, one public and one private.
                </li>
              </ul>
              <Table
                head={["Key size", "Possible keys", "Verdict"]}
                rows={[
                  ["3 bits", "8", "Toy example."],
                  [
                    "64 bits",
                    "1.84 × 10¹⁹",
                    "Obsolete. One machine at 1 billion keys per second needs 584 years, but a large cluster does not.",
                  ],
                  ["128 bits", "3.4 × 10³⁸", "The minimum for new systems."],
                  [
                    "256 bits",
                    "1.16 × 10⁷⁷",
                    "The largest margin, including against quantum computers.",
                  ],
                ]}
              />
            </Card>
          </Section>

          <Section
            id="sec-3"
            lead="One shared key can hide data, detect changes, and derive more keys. This chapter shows which tool does which job, and the nonce rules that keep it safe."
          >
            <MentalModel
              title="One shared key, three jobs"
              topic="Symmetric cryptography"
              note="fast bulk math with the same key on both sides"
              root={[
                "Shared secret key",
                "held by both peers and never sent in the clear",
              ]}
              parts={[
                [
                  "Symmetric encryption (AES, ChaCha20)",
                  "bulk confidentiality, always in an AEAD mode such as GCM",
                ],
                [
                  "MAC and HMAC (RFC 2104)",
                  "integrity and authentication against an active attacker",
                ],
                [
                  "PRF and KDF (HKDF, Argon2id)",
                  "derive session keys, or slow down password cracking",
                ],
              ]}
              rule="Use AEAD (AES-GCM or ChaCha20-Poly1305) for bulk data, HKDF to derive keys, and Argon2id for passwords."
              hook="ECB leaks patterns, CBC needs a MAC, GCM does both. Never reuse a nonce."
              plain="Symmetric ciphers are fast enough for network traffic and whole disks. AEAD encrypts and authenticates in one call, which stops padding-oracle and tampering attacks."
            />
            <Card id="sec-3-1">
              <div className="math-box">{`Encrypt: plaintext (6)   × key (7) = ciphertext (42)\nDecrypt: ciphertext (42) ÷ key (7) = plaintext (6)`}</div>
              <p>
                Both sides use the same secret key. Real ciphers replace the
                multiplication with many rounds of mixing.
              </p>
              <ul>
                <li>
                  <strong>Block cipher.</strong> <code>AES</code> works on
                  128-bit blocks with a 128, 192, or 256-bit key. Nearly all
                  server processors accelerate it.
                </li>
                <li>
                  <strong>Stream cipher.</strong> <code>ChaCha20</code> uses a
                  256-bit key and is fast without special hardware.
                </li>
                <li>
                  <strong>Broken or deprecated.</strong> <code>DES</code>,{" "}
                  <code>RC4</code>, and <code>3DES</code>. The 64-bit blocks of{" "}
                  <code>3DES</code> leak data at scale.
                </li>
              </ul>
            </Card>
            <Card id="sec-3-2">
              <p>
                A block cipher needs a <strong>mode</strong> to encrypt more
                than one block. Choose an <strong>AEAD</strong> mode
                (authenticated encryption with associated data). It adds a tag,
                and decryption fails if anything changed.
              </p>
              <Table
                head={["Mode", "How it works", "Status", "Security notes"]}
                rows={[
                  [
                    "ECB",
                    "Encrypts each block on its own.",
                    "Broken",
                    "Equal plaintext blocks give equal ciphertext blocks, so patterns stay visible.",
                  ],
                  [
                    "CBC",
                    "XORs each plaintext block with the previous ciphertext block, starting from a random IV.",
                    "Legacy",
                    "Open to padding-oracle attacks unless you add Encrypt-then-MAC.",
                  ],
                  [
                    "CTR",
                    <>
                      Encrypts <code>nonce || counter</code> into a keystream.
                    </>,
                    "Needs a MAC",
                    "Fast but malleable: an attacker can flip a ciphertext bit and flip the same plaintext bit.",
                  ],
                  [
                    "GCM",
                    "CTR with a built-in authentication tag.",
                    "Default",
                    "AEAD. The tag covers the ciphertext and the associated data (AAD).",
                  ],
                  [
                    "ChaCha20-Poly1305",
                    "ChaCha20 with a Poly1305 tag.",
                    "Default",
                    "AEAD. The best choice without AES hardware.",
                  ],
                ]}
              />
              <Figure caption="Figure 3.1. AEAD protects the plaintext, the associated data, and the integrity of the ciphertext in one pass.">
                <AeadPipelineDiagram />
              </Figure>
              <Warning title="Never reuse a nonce with the same key">
                An encryption nonce (IV) is public, and you store it next to the
                ciphertext. If you reuse one, the XOR of the two plaintexts
                leaks. In AES-GCM, it also exposes the GHASH key, so an attacker
                can forge messages.
              </Warning>
              <p>
                Use a new random 96-bit nonce for every message. Pass the record
                ID as AAD, so that a ciphertext copied to another record does
                not decrypt:
              </p>
              <Code>{`ciphertext, tag = AES-256-GCM(key, nonce, plaintext, AAD = record ID)
stored value    = nonce (12 bytes) || ciphertext || tag (16 bytes)`}</Code>
              <ul>
                <li>
                  <strong>Name the full mode.</strong> Some libraries fall back
                  to ECB when you ask only for <code>AES</code>, and the call
                  succeeds. Ask for <code>AES-GCM</code>.
                </li>
                <li>
                  <strong>Random nonces have a limit.</strong>{" "}
                  <a href="https://csrc.nist.gov/pubs/sp/800/38/d/final">
                    NIST allows
                  </a>{" "}
                  at most 2<sup>32</sup> messages per key with random 96-bit
                  nonces. Change the key long before that.
                </li>
                <li>
                  <strong>Counters are risky.</strong> A counter that restarts
                  after a crash or a restored backup repeats old nonces.
                </li>
              </ul>
              <h4>How to check it</h4>
              <p>
                Encrypt the same text twice, and the results must differ. Then
                change one byte or the record ID, and decryption must fail.
              </p>
            </Card>
            <Card id="sec-3-3">
              <p>
                <code>SHA-256</code> is public. A{" "}
                <strong>man in the middle (MITM)</strong> can take{" "}
                <code>msg + H(msg)</code>, change the message, compute a new
                hash, and forward both. Nobody notices.
              </p>
              <p>
                A <strong>MAC</strong> (message authentication code) mixes in a
                shared secret key, so an attacker cannot compute a valid tag.{" "}
                <strong>HMAC</strong> (RFC 2104) builds one from a hash. Its
                nested construction also prevents length extension, which breaks
                a plain <code>H(key || msg)</code>.
              </p>
              <Figure caption="Figure 3.2. The attacker can change the message but cannot compute a new HMAC tag without the key.">
                <HmacVerificationDiagram />
              </Figure>
              <ul>
                <li>
                  <strong>HMAC-SHA256.</strong> The default for a standalone
                  MAC, such as a signed webhook.
                </li>
                <li>
                  <strong>Poly1305.</strong> A fast one-time MAC inside{" "}
                  <code>ChaCha20-Poly1305</code>. Do not use it on its own.
                </li>
                <li>
                  <strong>Encrypt-then-MAC.</strong> The safe order if you must
                  combine a cipher and a MAC yourself. Prefer AEAD.
                </li>
              </ul>
              <p>
                To verify a webhook, the tag must cover the time and the raw
                body:
              </p>
              <Code>{`tag = HMAC-SHA256(key, time + "." + raw body)`}</Code>
              <ol>
                <li>
                  Refuse the request if its time is more than five minutes from
                  yours.
                </li>
                <li>Compute the tag again with your copy of the key.</li>
                <li>Compare it with the tag that you received.</li>
              </ol>
              <ul>
                <li>
                  <strong>Compare in constant time.</strong> A normal comparison
                  stops at the first wrong byte, and that timing can reveal the
                  tag.
                </li>
                <li>
                  <strong>Use the raw body.</strong> If you parse the JSON and
                  write it again, the bytes change and the tag no longer
                  matches.
                </li>
                <li>
                  <strong>Prevent replay.</strong> Sign the time, or an old
                  valid message can be sent again. For payments, also store the
                  message ID and refuse repeats.
                </li>
              </ul>
            </Card>
            <Card id="sec-3-4">
              <ul>
                <li>
                  <strong>PRF</strong> (pseudorandom function). Maps a secret
                  key and an input to output that looks random.{" "}
                  <code>HMAC-SHA256</code> is one.
                </li>
                <li>
                  <strong>KDF</strong> (key derivation function). Turns one
                  strong secret into several independent keys. <code>HKDF</code>{" "}
                  (RFC 5869) does this in two steps, <strong>extract</strong>{" "}
                  and <strong>expand</strong>.
                </li>
                <li>
                  <strong>Password KDF.</strong> Turns a weak password into a
                  hash that is slow to attack. <code>Argon2id</code> is the
                  default.
                </li>
              </ul>
              <Table
                head={["Operation", "Inputs", "Speed", "Purpose"]}
                rows={[
                  ["Hash", "Any message", "Fast", "Detect changes."],
                  [
                    "HKDF",
                    "Strong secret, optional salt, context label, output length",
                    "Fast",
                    "Derive one key per purpose.",
                  ],
                  [
                    "Password KDF",
                    "Password, salt, cost settings",
                    "Slow on purpose",
                    "Resist brute force.",
                  ],
                ]}
              />
              <p>
                Give each derived key its own context label. If key B leaks, key
                A stays safe:
              </p>
              <Code>{`master secret + "catalog-api/v1/encrypt-documents"  ->  key A
master secret + "catalog-api/v1/sign-webhooks"      ->  key B`}</Code>
              <p>
                Never use HKDF on a password. It is fast, so an attacker can try
                billions of guesses per second.
              </p>
              <h4>Salt, nonce, pepper, and seed</h4>
              <Table
                head={[
                  "Value",
                  "Secret?",
                  "Unique?",
                  "Stored with the output?",
                  "Job",
                ]}
                rows={[
                  [
                    "Salt",
                    "No",
                    "Per password",
                    "Yes",
                    "Makes equal passwords hash differently and defeats rainbow tables.",
                  ],
                  [
                    "Nonce (IV)",
                    "No",
                    "Per message under one key",
                    "Yes",
                    "Makes equal plaintexts encrypt differently (IND-CPA).",
                  ],
                  [
                    "Pepper",
                    "Yes",
                    "One per application",
                    "No. Keep it in a KMS or HSM.",
                    "Protects password hashes if only the database leaks.",
                  ],
                  [
                    "Seed",
                    "Yes",
                    "Per generator",
                    "No",
                    "Starts a secure random number generator (CSPRNG).",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-3-5">
              <p>
                Store a password as the output of a password KDF, never as a
                fast hash and never encrypted. These are the minimum settings
                from the{" "}
                <a href="https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html">
                  OWASP password storage guide
                </a>
                :
              </p>
              <Table
                head={["Algorithm", "Minimum setting", "Use it when"]}
                rows={[
                  [
                    "Argon2id",
                    "19 MiB of memory, 2 iterations, parallelism 1",
                    "Always, if you can.",
                  ],
                  [
                    "scrypt",
                    <>
                      N = 2<sup>17</sup>, r = 8, p = 1
                    </>,
                    "Argon2id is not available.",
                  ],
                  [
                    "bcrypt",
                    "Work factor 10, and at most 72 bytes of password",
                    "An older system already uses it.",
                  ],
                  [
                    "PBKDF2-HMAC-SHA-256",
                    "600,000 iterations",
                    "FIPS rules apply.",
                  ],
                ]}
              />
              <p>
                Go higher if your servers allow it, and test many sign-ins at
                once. With 64 MiB per hash, 100 sign-ins at the same time need
                more than 6 GB.
              </p>
              <h4>Upgrade old hashes at sign-in</h4>
              <ol>
                <li>Verify the password against the old hash.</li>
                <li>
                  If it is correct and the hash is old, compute a new hash and
                  replace the old one.
                </li>
                <li>
                  After a few months, require a password reset for the accounts
                  that are left.
                </li>
              </ol>
              <p>
                If the old hashes are MD5 or SHA-1, do not wait. Wrap the
                existing hashes in Argon2id today, and replace them with normal
                ones at sign-in.
              </p>
            </Card>
            <Card id="sec-3-6">
              <p>
                Encryption turns the problem of protecting data into the problem
                of protecting a key. A key in the same database as the data
                protects nothing. Use <strong>envelope encryption</strong>:
              </p>
              <ol>
                <li>
                  Create a random <strong>data encryption key (DEK)</strong> and
                  encrypt the data with it.
                </li>
                <li>
                  Ask a key service (KMS) to encrypt the DEK with a{" "}
                  <strong>key encryption key (KEK)</strong> that never leaves
                  the service.
                </li>
                <li>
                  Store the ciphertext, the encrypted DEK, and the KEK ID
                  together.
                </li>
              </ol>
              <p>
                To rotate the KEK, you encrypt only the small DEKs again. Store
                the key ID from the first day. Without it, you cannot tell which
                key opens which record.
              </p>
              <p>
                Rotation does not repair a leak. If a DEK was stolen, encrypt
                the data again with a new key, and assume that the old copies
                were read.
              </p>
            </Card>
          </Section>

          <Section
            id="sec-4"
            lead="A key pair lets anyone encrypt to you or verify your signature without a shared secret. RSA is the worked example, and nonce reuse is the classic way that signatures fail."
          >
            <MentalModel
              title="One key pair, three operations"
              topic="Asymmetric cryptography"
              note="the operation decides which key is used first"
              root={[
                "Public and private key pair",
                "two linked keys, too slow for bulk data, used for handshakes and identity",
              ]}
              parts={[
                [
                  "Encryption (RSA-OAEP)",
                  "the public key encrypts and the private key decrypts",
                ],
                [
                  "Digital signatures (RSA-PSS, ECDSA, Ed25519)",
                  "the private key signs and the public key verifies",
                ],
                [
                  "Key exchange (DH, ECDH)",
                  "both sides take part and get the same shared secret",
                ],
              ]}
              rule="Public key first gives confidentiality. Private key first gives authentication and non-repudiation."
              hook="Public locks, private opens. Private signs, public checks."
              plain="Asymmetric math is far slower than a symmetric cipher. Never encrypt a large file with RSA. Encrypt the file with AES, and encrypt only the AES key with RSA."
            />
            <Card id="sec-4-1">
              <Table
                head={[
                  "Algorithm",
                  "Encryption",
                  "Digital signatures",
                  "Key exchange",
                  "Forward secrecy?",
                ]}
                rows={[
                  [
                    "RSA",
                    "Yes (OAEP)",
                    "Yes (PSS)",
                    "Yes (static, legacy)",
                    "No",
                  ],
                  ["ECDSA, Ed25519", "No", "Yes", "No", "Does not apply"],
                  [
                    "Diffie-Hellman (DH, ECDH)",
                    "No",
                    "No",
                    "Yes",
                    "Yes, if the keys are ephemeral",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-4-2">
              <p>
                The primes here are far too small to be safe, but the steps are
                the real ones. <code>n</code> is the modulus, and{" "}
                <code>(p-1)(q-1)</code> is the totient <code>φ(n)</code>.
              </p>
              <Code>{`p = 11, q = 13        n = 143, (p-1)(q-1) = 120
public  e = 7
private d = 103       because 7 * 103 = 721 = 6 * 120 + 1

encrypt 9:   9^7   mod 143 = 48
decrypt 48:  48^103 mod 143 = 9`}</Code>
              <ul>
                <li>
                  <strong>Padding.</strong> This textbook version gives the same
                  ciphertext for the same message every time. Use{" "}
                  <code>OAEP</code> to encrypt and <code>PSS</code> to sign.
                </li>
                <li>
                  <strong>Hybrid encryption.</strong> RSA only fits small
                  inputs. Encrypt the data with a random AES key, then encrypt
                  that key with RSA. Libraries such as Tink do this for you.
                </li>
                <li>
                  <strong>
                    A signature is not encryption with the private key.
                  </strong>{" "}
                  <code>RSA-PSS</code> hashes the message and encodes the digest
                  with a random salt before the private-key step.
                </li>
              </ul>
            </Card>
            <Card id="sec-4-3">
              <p>
                Only peers with the secret key can verify a MAC. Anyone with the
                public key can verify a <strong>digital signature</strong>, and
                that is why only a signature gives non-repudiation. Both start
                by hashing the message.
              </p>
              <Figure caption="Figure 4.1. RSA and ECDSA both hash the data first. Only the private key can sign, and anyone can verify.">
                <SignatureFlowsDiagram />
              </Figure>
              <Table
                head={["Algorithm", "Use it when", "Keep in mind"]}
                rows={[
                  [
                    "Ed25519",
                    "You control both sides.",
                    "Small, fast, and deterministic. It has no nonce to get wrong.",
                  ],
                  [
                    "ECDSA with P-256",
                    "Certificates, phones, or hardware keys need it.",
                    <>
                      Needs a secret, unique nonce <code>k</code> for each
                      signature.
                    </>,
                  ],
                  [
                    "RSA-PSS",
                    "Partners already use RSA.",
                    "Large keys. Use at least 3072 bits for new ones.",
                  ],
                  [
                    "RSA PKCS#1 v1.5",
                    "A partner or certificate requires it.",
                    "Still common and accepted for signatures. Prefer PSS for new designs.",
                  ],
                ]}
              />
              <Warning title="The ECDSA nonce k must be secret and unique">
                An encryption nonce is public, but <code>k</code> is not. If{" "}
                <code>k</code> leaks, or two signatures share it, anyone can
                compute the private key. Use Ed25519, or an ECDSA library that
                follows RFC 6979 and derives <code>k</code> from the key and the
                message.
              </Warning>
            </Card>
          </Section>

          <Section
            id="sec-5"
            lead="Two sides can agree on a secret over an open network. Ephemeral key pairs make the agreement forward secret, so a key stolen later cannot open recorded traffic."
          >
            <MentalModel
              title="Agreeing on a secret in public"
              topic="Key exchange"
              note="so both sides can use fast symmetric cryptography"
              root={[
                "Key exchange → shared secret → HKDF → session keys",
                "the raw shared secret is never used as a key directly",
              ]}
              parts={[
                [
                  "Static RSA key exchange (legacy)",
                  "no forward secrecy, so a stolen private key decrypts old recordings",
                ],
                [
                  "Ephemeral Diffie-Hellman (DHE, ECDHE)",
                  "forward secrecy, because the private values are deleted after use",
                ],
              ]}
              rule="Forward secrecy needs ephemeral private values that are deleted as soon as the shared secret is computed."
              hook="Exchange public values, compute the secret, delete the private values."
              plain="TLS 1.3 removed static RSA key exchange. A server key stolen next year cannot open the traffic that someone recorded today."
            />
            <Card id="sec-5-1">
              <p>
                A <strong>shared secret</strong> is the raw result of a key
                exchange. <strong>Session keys</strong> are the symmetric keys
                that a KDF such as <code>HKDF</code> derives from it.
              </p>
              <p>
                In legacy <strong>static RSA key exchange</strong>, the client
                encrypts a random secret with the server&apos;s long-term public
                key. If the private key leaks years later, an attacker can
                decrypt every recorded session. This attack is called{" "}
                <strong>harvest now, decrypt later</strong>.
              </p>
              <p>
                TLS 1.3 requires forward secrecy for certificate-based
                connections. In TLS 1.2, allow only cipher suites that start
                with <code>ECDHE</code>. Also rotate session ticket keys every
                day, because an old ticket key can open old TLS 1.2 sessions.
              </p>
            </Card>
            <Card id="sec-5-2">
              <p>
                Suppose Alice and Bob use addition to hide their private
                numbers:
              </p>
              <div className="math-box">{`Public base = 27\nAlice picks 11 → sends 27 + 11 = 38\nBob   picks 35 → sends 27 + 35 = 62\nBoth compute: 62 + 11 = 73 and 38 + 35 = 73`}</div>
              <p>
                Eve sees 27, 38, and 62, and undoes the addition in one step:{" "}
                <code>38 + 62 − 27 = 73</code>.
              </p>
              <p>
                Diffie-Hellman uses <strong>modular exponentiation</strong>{" "}
                instead. With base 6 and prime 13, both <code>6⁵ mod 13</code>{" "}
                and <code>6¹⁷ mod 13</code> give 2, so the result does not
                reveal the exponent. With a prime of 2048 bits or more, nobody
                knows a practical way to recover it. This is the{" "}
                <strong>discrete logarithm problem</strong>.
              </p>
            </Card>
            <Card id="sec-5-3">
              <Figure caption="Figure 5.1. Alice and Bob both compute the shared secret 3, which never crosses the network.">
                <DiffieHellmanDiagram />
              </Figure>
              <Warning title="Diffie-Hellman alone does not authenticate">
                An active attacker can run one exchange with each side and read
                everything. Sign the exchange with a key that the other side
                already trusts. In TLS, the certificate does that job.
              </Warning>
            </Card>
          </Section>

          <Section
            id="sec-6"
            lead="Elliptic curves give the same security as RSA with much smaller keys. They do the same two jobs, key exchange and signatures."
          >
            <MentalModel
              title="From RSA to curves"
              topic="Elliptic curve cryptography"
              note="same roles as RSA and DH, different hard problem"
              root={[
                "Public key Q = k × G",
                "multiply a public point by a private number",
              ]}
              parts={[
                [
                  "Key exchange (X25519, ECDH P-256)",
                  "agree on a shared secret",
                ],
                [
                  "Signatures (Ed25519, ECDSA P-256)",
                  "prove who signed the data",
                ],
              ]}
              rule="A 256-bit ECC key matches a 3072-bit RSA key."
              hook="From k to Q is fast. From Q back to k is infeasible."
              plain="ECC does the same signature and key-exchange jobs with points on a curve instead of very large numbers. At the 128-bit level, its keys are 12 times smaller."
            />
            <Card id="sec-6-1">
              <p>
                ECC works with points <code>(x, y)</code> on a named curve over
                a finite field. Adding a public generator point <code>G</code>{" "}
                to itself <code>k</code> times gives the public key{" "}
                <code>Q = k × G</code>. That is fast. Recovering the private key{" "}
                <code>k</code> from <code>G</code> and <code>Q</code> is
                infeasible.
              </p>
              <Figure caption="Figure 6.1. Point addition on an elliptic curve, and key sizes with equal strength.">
                <EllipticCurveDiagram />
              </Figure>
            </Card>
            <Card id="sec-6-2">
              <Table
                head={["Security level", "Symmetric", "ECC", "RSA or DH"]}
                rows={[
                  [
                    "128-bit",
                    <code key="a">AES-128</code>,
                    "256 bits (X25519, P-256)",
                    "3072 bits",
                  ],
                  [
                    "192-bit",
                    <code key="b">AES-192</code>,
                    "384 bits (P-384)",
                    "7680 bits",
                  ],
                  [
                    "256-bit",
                    <code key="c">AES-256</code>,
                    "521 bits (P-521)",
                    "15360 bits",
                  ],
                ]}
              />
              <p>
                Use <code>X25519</code> for key exchange and{" "}
                <code>Ed25519</code> for signatures. Use <code>P-256</code>{" "}
                where hardware, certificates, or FIPS rules require it. Never
                implement the curve math yourself.
              </p>
            </Card>
          </Section>

          <Section
            id="sec-7"
            lead="A certificate proves which public key belongs to which name. TLS 1.3 combines that proof with key exchange and AEAD in one round trip."
          >
            <MentalModel
              title="Certificates & the TLS handshake"
              topic="PKI & TLS 1.3"
              note="prove identity, then protect the channel"
              root={[
                "X.509 certificate, signed by a CA",
                "a signed statement that this key belongs to this domain name",
              ]}
              parts={[
                [
                  "Trust chain",
                  "root CA in the trust store → intermediate CA → leaf certificate",
                ],
                [
                  "TLS 1.3 (1-RTT)",
                  "key exchange → certificate and signature → HKDF → AEAD records",
                ],
              ]}
              rule="Diffie-Hellman stops a passive listener. Certificates and signatures stop an active man in the middle."
              hook="Check the certificate, verify the signature, derive the keys, encrypt with AEAD."
              plain="The client checks that the certificate matches the name, has not expired, and chains to a root CA that it trusts. It also verifies the server's signature over the handshake."
            />
            <Card id="sec-7-1">
              <p>
                Public key infrastructure (<strong>PKI</strong>) closes the gap
                that Diffie-Hellman leaves open. An{" "}
                <strong>X.509 certificate</strong> binds a domain name (Subject
                Alternative Name, or SAN) to a public key for a limited time. A{" "}
                <strong>certificate authority (CA)</strong> signs it.
              </p>
              <Figure caption="Figure 7.1. The root CA signs the intermediate CA, and the intermediate CA signs the leaf certificate.">
                <TrustChainDiagram />
              </Figure>
              <ul>
                <li>
                  <strong>Send the full chain.</strong> The server sends the
                  leaf and the intermediate certificate. If the intermediate is
                  missing, many browsers find it anyway, but Java and
                  command-line clients fail.
                </li>
                <li>
                  <strong>Revocation.</strong> A CA can revoke a certificate
                  through a revocation list (CRL) or OCSP. Clients check them
                  unevenly, which is one reason that lifetimes are getting
                  shorter.
                </li>
              </ul>
              <Warning title="Never switch off certificate checks">
                A trust-all setting that was added for one test often reaches
                production. The connection is still encrypted, but it could be
                encrypted to anyone. Add your internal CA to the trust store
                instead.
              </Warning>
            </Card>
            <Card id="sec-7-2">
              <p>TLS 1.3 uses every earlier chapter in one round trip:</p>
              <ol>
                <li>
                  <strong>Exchange key shares.</strong> Both sides send
                  ephemeral public values, <code>X25519</code> or the
                  post-quantum hybrid <code>X25519MLKEM768</code> from{" "}
                  <a href="#sec-8">chapter 8</a>, and compute the shared secret.
                </li>
                <li>
                  <strong>Derive handshake keys.</strong> <code>HKDF</code>{" "}
                  derives the keys that encrypt the rest of the handshake.
                </li>
                <li>
                  <strong>Authenticate the server.</strong> The server sends its
                  certificate chain and signs the transcript hash with its
                  private key.
                </li>
                <li>
                  <strong>Stream AEAD records.</strong> <code>HKDF</code>{" "}
                  derives one application key per direction, for{" "}
                  <code>AES-GCM</code> or <code>ChaCha20-Poly1305</code>.
                </li>
              </ol>
              <Figure caption="Figure 7.2. How TLS 1.3 combines key exchange, PKI, HKDF, and AEAD in a 1-RTT handshake.">
                <TlsHandshakeDiagram />
              </Figure>
              <p>
                Allow TLS 1.3 and 1.2, and turn off everything older. Leave
                early data (0-RTT) off unless you need it.{" "}
                <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-8">
                  An attacker can replay it
                </a>
                , so it is only safe for requests that change nothing.
              </p>
            </Card>
            <Card id="sec-7-3">
              <p>
                Public certificates are getting shorter. The{" "}
                <a href="https://cabforum.org/working-groups/server/baseline-requirements/requirements/">
                  rules for browsers and authorities
                </a>{" "}
                set these limits:
              </p>
              <Table
                head={["Issued from", "Longest lifetime"]}
                rows={[
                  ["15 March 2026", "200 days"],
                  ["15 March 2027", "100 days"],
                  ["15 March 2029", "47 days"],
                ]}
              />
              <p>
                Automate renewal with ACME, for example through cert-manager,
                and renew when a third of the lifetime is left. Make sure that
                the server also loads the new file.
              </p>
              <h4>How to check it</h4>
              <p>
                Ask the running server, not the file. Alert when fewer than 14
                days are left:
              </p>
              <Code>{`openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \\
  | openssl x509 -noout -subject -enddate -ext subjectAltName`}</Code>
            </Card>
          </Section>

          <Section
            id="sec-8"
            lead="A large quantum computer would break RSA and elliptic curves, so new standards use lattice and hash-based math. Key exchange should change first."
          >
            <MentalModel
              title="From curves to lattices"
              topic="Post-quantum cryptography"
              note="same roles, different hard problems"
              root={[
                "A large quantum computer breaks RSA, DH, and ECC",
                "NIST standards replace them with math that resists Shor's algorithm",
              ]}
              parts={[
                [
                  "Key exchange (ML-KEM)",
                  "act now, because recorded traffic can be opened later",
                ],
                [
                  "Signatures (ML-DSA, SLH-DSA)",
                  "plan the change, because attacks only work while they are in use",
                ],
              ]}
              rule="Hybrid X25519 + ML-KEM protects key exchange against future quantum computers."
              hook="Shor breaks RSA and ECC. Grover only weakens AES."
              plain="An attacker can record traffic today and wait for a quantum computer. Turn on hybrid key exchange first, then plan the move to new signatures."
            />
            <Card id="sec-8-1">
              <ul>
                <li>
                  <strong>Shor&apos;s algorithm</strong> would break RSA, DH,
                  ECDSA, and ECDH on a large quantum computer. None exists
                  today.
                </li>
                <li>
                  <strong>Grover&apos;s algorithm</strong> speeds up brute
                  force. On paper, it halves the strength of a symmetric key. In
                  practice it is hard to run in parallel, and NIST expects{" "}
                  <a href="https://csrc.nist.gov/projects/post-quantum-cryptography/faqs">
                    even AES-128 to stay safe for decades
                  </a>
                  .
                </li>
              </ul>
            </Card>
            <Card id="sec-8-2">
              <Table
                head={["Job", "Quantum risk", "Standard", "What to do"]}
                rows={[
                  [
                    "Key exchange",
                    "High. Recorded traffic can be opened later.",
                    "ML-KEM (Kyber, FIPS 203)",
                    <>
                      Turn on the hybrid group <code>X25519MLKEM768</code> now.
                      It stays safe if either half does.
                    </>,
                  ],
                  [
                    "Signatures",
                    "Lower. An attacker must break them while they are in use.",
                    "ML-DSA (Dilithium, FIPS 204), SLH-DSA (SPHINCS+, FIPS 205)",
                    "Plan the change. Start with firmware and roots that live for many years.",
                  ],
                  [
                    "AES and SHA-2",
                    "Low",
                    "No change",
                    "Keep them. Use AES-256 if a policy asks for it.",
                  ],
                ]}
              />
              <p>
                The hybrid group makes the first TLS message larger than one
                network packet. Some old firewalls and load balancers fail on
                it, so test through the real network path.
              </p>
            </Card>
          </Section>

          <Section
            id="sec-9"
            lead="Which algorithm and settings to use for each job."
          >
            <Table
              head={["Task", "Modern default", "Legacy or broken", "Key notes"]}
              rows={[
                [
                  "Hashing",
                  <>
                    <code>SHA-256</code>, <code>SHA-3</code>,{" "}
                    <code>BLAKE3</code>
                  </>,
                  "MD5, SHA-1",
                  "Gives integrity only. Never use it alone for passwords.",
                ],
                [
                  "Bulk encryption",
                  <>
                    <code>AES-256-GCM</code>, <code>ChaCha20-Poly1305</code>
                  </>,
                  "AES-ECB, DES, 3DES, RC4",
                  "AEAD. Never reuse a nonce with the same key.",
                ],
                [
                  "MAC",
                  <code key="h">HMAC-SHA256</code>,
                  <>
                    <code>H(key || msg)</code>, HMAC-MD5
                  </>,
                  "Compare tags in constant time.",
                ],
                [
                  "Password storage",
                  <>
                    <code>Argon2id</code>, then <code>scrypt</code> or{" "}
                    <code>bcrypt</code>
                  </>,
                  "MD5, SHA-256, any unsalted hash",
                  "Unique random salt per password.",
                ],
                [
                  "Key derivation",
                  <code key="k">HKDF-SHA256</code>,
                  "Custom hashing",
                  "One context label per key.",
                ],
                [
                  "Key storage",
                  "KMS or Vault, with envelope encryption",
                  "Keys in code, config, or the same database",
                  "Store the key ID with each record.",
                ],
                [
                  "Digital signatures",
                  <>
                    <code>Ed25519</code>, <code>ECDSA P-256</code>,{" "}
                    <code>RSA-PSS</code>
                  </>,
                  "DSA, RSA PKCS#1 v1.5 for new designs",
                  "Ed25519 avoids nonce-reuse bugs.",
                ],
                [
                  "Key exchange",
                  <>
                    <code>X25519</code>, <code>ECDHE P-256</code>
                  </>,
                  "Static RSA, 1024-bit DH",
                  "Must be ephemeral for forward secrecy.",
                ],
                [
                  "Post-quantum key exchange",
                  <code key="q">X25519MLKEM768</code>,
                  "Schemes that no standard covers",
                  "Protects against harvest now, decrypt later.",
                ],
                [
                  "Post-quantum signatures",
                  <>
                    <code>ML-DSA</code>, <code>SLH-DSA</code>
                  </>,
                  "Schemes that no standard covers",
                  "Plan for long-lived roots and firmware first.",
                ],
                [
                  "Transport",
                  "TLS 1.3, with TLS 1.2 as a fallback",
                  "SSL, TLS 1.0, TLS 1.1",
                  "Automate certificate renewal.",
                ],
              ]}
            />
          </Section>

          <Section
            id="sec-10"
            lead="Check these points before you ship code that uses cryptography."
          >
            <Checklist
              items={[
                [
                  "Passwords use a password KDF",
                  <>
                    Every stored value starts with <code>$argon2id$</code>, or
                    with the prefix of the algorithm that you chose.
                  </>,
                ],
                [
                  "Base64 and JWTs are treated as readable",
                  <>
                    No secret sits in a JWT payload. Use JWE or keep it on the
                    server.
                  </>,
                ],
                [
                  "Nonces are unique per key",
                  <>
                    The same plaintext encrypted twice gives two different
                    ciphertexts.
                  </>,
                ],
                [
                  "Encryption uses an AEAD mode",
                  <>
                    One changed byte makes decryption fail. Every cipher call
                    names its mode, and none of them is <code>ECB</code>.
                  </>,
                ],
                [
                  "MACs are compared in constant time",
                  <>A changed body and an old timestamp are both refused.</>,
                ],
                [
                  "Key exchange is ephemeral",
                  <>
                    The server refuses TLS 1.2 cipher suites that do not start
                    with <code>ECDHE</code>.
                  </>,
                ],
                [
                  "Signatures use Ed25519 or RFC 6979",
                  <>
                    No code generates the ECDSA nonce <code>k</code> itself.
                  </>,
                ],
                [
                  "Keys can be rotated",
                  <>Rotate the KEK in staging. Old records still decrypt.</>,
                ],
                [
                  "Certificates renew on their own",
                  <>
                    An alert fires when the running server has fewer than 14
                    days left.
                  </>,
                ],
                [
                  "Libraries are maintained and well tested",
                  <>
                    Use Tink, libsodium, OpenSSL, or the standard library.
                    Random values come from the system CSPRNG.
                  </>,
                ],
              ]}
            />
          </Section>
        </div>
      </main>
    </>
  );
}
