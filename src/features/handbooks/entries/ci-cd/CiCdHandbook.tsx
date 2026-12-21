import { ClockIcon } from "../../components/Icons";
import { HeroGlyphs } from "../../components/HeroGlyphs";
import { TopicOverview } from "../../components/TopicOverview";
import { TopicRoadmap } from "../../components/TopicRoadmap";
import { getHandbookBySlug } from "../../registry";
import {
  BranchFlow,
  DeployChain,
  ExpandContract,
  GracefulShutdown,
  PipelineDag,
  RequestPath,
  RollingUpdate,
  VaultLogin,
} from "./diagrams/CiCdDiagrams";

export function CiCdHandbook() {
  return (
    <>
      {/* HERO HEADER */}
      <header id="top" className="hero wash">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1>CI/CD Handbook</h1>
            <p className="hero__lead">
              A reference for engineers who ship services to Kubernetes. It
              traces one change from merge request to production using GitLab
              CI, Helm, and Vault, and lists the settings to keep deploys
              reversible.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />~
                {getHandbookBySlug("ci-cd")?.readingTimeMinutes} min read
              </span>
              <span className="hero__meta-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero__meta-item num">10 chapters</span>
            </div>
          </div>

          <HeroGlyphs handbook="ci-cd" />

          <div className="hero__card">
            <h3>Contents</h3>
            <ul className="hero__toc">
              <li>
                <a href="#sec-1">
                  <span>01</span> Continuous integration &amp; pipeline design
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> Immutable artifacts &amp; container builds
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> Environments, promotion &amp; delivery models
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> Kubernetes delivery &amp; Helm packaging
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> Pod reliability, rollouts &amp; zero-downtime
                  shutdown
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> Configuration, secrets &amp; traffic routing
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> Release coordination &amp; database safety
                </a>
              </li>
              <li>
                <a href="#sec-8">
                  <span>08</span> Debugging, telemetry &amp; runbooks
                </a>
              </li>
              <li>
                <a href="#sec-9">
                  <span>09</span> Production defaults
                </a>
              </li>
              <li>
                <a href="#sec-10">
                  <span>10</span> Production delivery checklist
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <TopicRoadmap
          lead="Topics follow the path of a commit from pull request to production. Each box links to the section that explains it."
          stages={[
            {
              name: "Continuous integration",
              stops: [
                {
                  name: "Pipeline triggers",
                  at: "sec-1-1",
                  left: {
                    title: "Fast feedback",
                    topics: [
                      ["workflow:rules", "sec-1-1"],
                      ["needs DAG", "sec-1-1"],
                      ["Cache vs. artifacts", "sec-1-1"],
                      ["JUnit reports", "sec-1-1"],
                    ],
                  },
                  right: {
                    title: "Test gates",
                    topics: [
                      ["Unit & lint on MR", "sec-1-1"],
                      ["helm template check", "sec-4-2"],
                      ["Integration & DAST", "sec-2-2", "later"],
                    ],
                  },
                },
                {
                  name: "Shared templates",
                  at: "sec-1-2",
                  left: {
                    topics: [
                      ["Pinned tag include", "sec-1-2"],
                      ["spec:inputs", "sec-1-2"],
                      ["CI/CD Catalog components", "sec-1-2", "later"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Copied job YAML", "sec-1-2", "old"],
                      ["Unpinned ref: main", "sec-1-2", "old"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Artifacts & promotion",
              stops: [
                {
                  name: "Container build",
                  at: "sec-2-1",
                  left: {
                    title: "Image hygiene",
                    topics: [
                      ["Multi-stage Dockerfile", "sec-2-1"],
                      ["Dependency layer cache", "sec-2-1"],
                      ["Numeric USER 10001", "sec-2-1"],
                      ["Pinned base digest", "sec-2-1"],
                    ],
                  },
                  right: {
                    title: "Verification",
                    topics: [
                      ["Immutable sha256 digest", "sec-2-2"],
                      ["Secret & SAST scans", "sec-2-2"],
                      ["Container scanning", "sec-2-2"],
                      ["SBOM & Cosign signing", "sec-2-2", "later"],
                      ["Mutable :latest tag", "sec-2-2", "old"],
                    ],
                  },
                },
                {
                  name: "Promotion & GitOps",
                  at: "sec-3",
                  left: {
                    title: "Flow & controls",
                    topics: [
                      ["Non-prod vs. release registry", "sec-3-1"],
                      ["Parallel stage / stage2", "sec-3-1"],
                      ["Protected environments", "sec-3-2"],
                      ["CODEOWNERS", "sec-3-2"],
                      ["Separate stage and prod builds", "sec-3-1", "old"],
                    ],
                  },
                  right: {
                    title: "Delivery models",
                    topics: [
                      ["Push from CI", "sec-3-2"],
                      ["Pull GitOps (Argo CD / Flux)", "sec-3-2", "later"],
                      ["Trunk-based delivery", "sec-3-1", "later"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Running on Kubernetes",
              stops: [
                {
                  name: "Kubernetes & Helm",
                  at: "sec-4",
                  left: {
                    topics: [
                      ["Control-loop deploy chain", "sec-4-1"],
                      ["Namespace boundaries", "sec-4-1"],
                      ["NetworkPolicy & RBAC", "sec-4-1"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Layered Helm values", "sec-4-2"],
                      ["Helm release history", "sec-4-2"],
                      ["Kustomize overlays", "sec-4-2", "later"],
                    ],
                  },
                },
                {
                  name: "Pods & rollouts",
                  at: "sec-5",
                  left: {
                    title: "Health & limits",
                    topics: [
                      ["Requests & memory limits", "sec-5-1"],
                      ["Startup, liveness, readiness", "sec-5-1"],
                      ["Restricted Pod Security", "sec-5-1"],
                      ["HPA & JVM heap sizing", "sec-5-1"],
                    ],
                  },
                  right: {
                    title: "Zero downtime",
                    topics: [
                      ["Rolling updates", "sec-5-2"],
                      ["preStop & graceful shutdown", "sec-5-2"],
                      ["PodDisruptionBudget", "sec-5-2"],
                      ["Canary & feature flags", "sec-5-2", "later"],
                    ],
                  },
                },
                {
                  name: "Config, secrets & traffic",
                  at: "sec-6",
                  left: {
                    topics: [
                      ["ConfigMap & Config Server", "sec-6-1"],
                      ["Vault projected token", "sec-6-1"],
                      ["CI OIDC id_tokens", "sec-6-1"],
                      ["Plain Secrets in Git", "sec-6-1", "old"],
                    ],
                  },
                  right: {
                    topics: [
                      ["ClusterIP Service", "sec-6-2"],
                      ["Gateway API HTTPRoute", "sec-6-2"],
                      ["API gateway publishing", "sec-6-2"],
                      ["Ingress NGINX", "sec-6-2", "old"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Production delivery",
              stops: [
                {
                  name: "Releases & schemas",
                  at: "sec-7",
                  left: {
                    topics: [
                      ["Four-wave deploy order", "sec-7-1"],
                      ["Expand and contract", "sec-7-2"],
                      ["DR, RTO, and RPO", "sec-7-1", "later"],
                    ],
                  },
                  right: {
                    title: "Operations",
                    topics: [
                      ["5-command kubectl triage", "sec-8-1"],
                      ["Symptom-based alerts", "sec-8-2"],
                      ["Service runbooks", "sec-8-2"],
                    ],
                  },
                },
                {
                  name: "Defaults & checklist",
                  at: "sec-9",
                  left: {
                    topics: [
                      ["Production defaults", "sec-9"],
                      ["Delivery checklist", "sec-10"],
                    ],
                  },
                },
              ],
            },
          ]}
        />

        <div className="container">
          {/* ======================================================================
            01 CONTINUOUS INTEGRATION & PIPELINE DESIGN
            ====================================================================== */}
          <section id="sec-1" className="section">
            <div className="section__head">
              <div className="section__num">01</div>
              <div>
                <h2>Continuous integration &amp; pipeline design</h2>
                <p className="section__sub">
                  Continuous integration (CI) builds and tests every push before
                  review. Continuous delivery (CD) keeps every passing build
                  ready to deploy. Fast, shared pipelines make both habits
                  stick.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Every push runs the same pipeline
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Merge request{" "}
                    <span>· automated checks run before human review</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">git push</div>
                    <div className="mm-node-desc">
                      starts one pipeline and cancels any older run on the same
                      branch
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Fast checks</div>
                      <div className="mm-node-desc">
                        compile, unit tests, lint, and helm template
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Security scans</div>
                      <div className="mm-node-desc">
                        secret detection and static analysis on the diff
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Shared templates</div>
                      <div className="mm-node-desc">
                        job definitions live once, pinned by version tag
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Run fast, deterministic checks on every merge request, and
                      version pipeline templates like application code.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Run once, cancel stale runs, fail in minutes.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Throughout this handbook, the worked examples follow one
                      Spring Boot service named <code>ledger-api</code> in
                      GitLab CI and Kubernetes. The same delivery rules apply to
                      Go, Node.js, or Python services on GitHub Actions or
                      Buildkite.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-1-1" className="card">
                <h3>1.1 Triggers, duplicate prevention, and fast feedback</h3>
                <p>
                  GitLab can start a branch pipeline and a merge request
                  pipeline for the same commit. You burn twice the runner time
                  and get two status checks to reconcile. Add{" "}
                  <code>workflow:rules</code> so GitLab runs a merge request
                  pipeline whenever one is open, and a branch pipeline only when
                  no merge request exists.
                </p>
                <h4>.gitlab-ci.yml workflow rules</h4>
                <pre>
                  <code>{`workflow:
	rules:
		- if: $CI_PIPELINE_SOURCE == "merge_request_event"
		- if: $CI_COMMIT_BRANCH && $CI_OPEN_MERGE_REQUESTS
			when: never
		- if: $CI_COMMIT_BRANCH`}</code>
                </pre>
                <p style={{ marginTop: 12 }}>
                  Mark test and lint jobs <code>interruptible: true</code>, and
                  enable <strong>Auto-cancel redundant pipelines</strong> in the
                  project CI/CD settings. When you push a fix before the earlier
                  run finishes, GitLab stops the stale pipeline automatically.
                  Never mark deploy jobs interruptible, because stopping a live
                  deploy halfway leaves the cluster in an unknown state.
                </p>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <PipelineDag />
                </div>
                <div className="diagram-caption">
                  Figure 1.1. Stage barriers stall the whole pipeline behind the
                  slowest test job. Declaring explicit <code>needs</code> lets
                  independent jobs run in parallel.
                </div>

                <div className="grid-2" style={{ marginTop: 14 }}>
                  <div className="callout">
                    <h4>Cache vs. artifacts</h4>
                    <ul>
                      <li>
                        <strong>
                          <code>cache</code>
                        </strong>{" "}
                        reuses downloaded dependencies across pipelines. Key it
                        on lockfiles such as <code>build.gradle.kts</code> or{" "}
                        <code>package-lock.json</code>. Treat it as best effort:
                        a job must still pass on a cold cache.
                      </li>
                      <li>
                        <strong>
                          <code>artifacts</code>
                        </strong>{" "}
                        pass build outputs (JARs, dotenv files, JUnit XML) to
                        later jobs in the same pipeline. Attach{" "}
                        <code>when: always</code> to{" "}
                        <code>artifacts:reports:junit</code> so failed test runs
                        still render on the merge request page.
                      </li>
                    </ul>
                  </div>
                  <div className="callout callout--soft">
                    <h4>Keep MR gates fast and reliable</h4>
                    <ul>
                      <li>
                        <strong>Block merge requests</strong> on compile, unit
                        tests, lint,{" "}
                        <a href="#sec-4-2">
                          <code>helm template</code>
                        </a>
                        , and secret detection. Target under 10 minutes.
                      </li>
                      <li>
                        <strong>Run slower suites later.</strong> Push broad
                        end-to-end tests and DAST to post-merge or staging
                        pipelines.
                      </li>
                      <li>
                        <strong>Quarantine flaky tests fast.</strong> A test
                        that fails randomly trains engineers to click retry
                        without reading the error.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div id="sec-1-2" className="card">
                <h3>
                  1.2 Shared pipeline templates, pinned versions, and inputs
                </h3>
                <p>
                  When dozens of services copy the same pipeline YAML, every
                  security fix or chart upgrade requires dozens of pull
                  requests. Put shared job definitions in one platform templates
                  repository, and have each service include them at a pinned
                  release tag. A service&apos;s own <code>.gitlab-ci.yml</code>{" "}
                  then declares only its inputs, variables, stages, and
                  includes.
                </p>
                <h4>Worked example: .gitlab-ci.yml in ledger-api</h4>
                <pre>
                  <code>{`spec:
	inputs:
		enable_sast:
			type: boolean
			default: false
		enable_dependency_scanning:
			type: boolean
			default: false
		enable_secret_detection:
			type: boolean
			default: false
		enable_container_scanning:
			type: boolean
			default: false
		enable_dast:
			type: boolean
			default: false
		enable_api_publish:
			type: boolean
			default: false
---
variables:
	JDK_VERSION: "21"
	SERVICE_TIER: core          # options: core, payments, connector, pci
	AUTO_DEPLOY_DEV: "false"
	DEPLOY_ENV:
		value: dev
		options: [dev, qa, stage, stage2, prod]
		description: Target environment for a manual run

stages: [build, package, test, deploy, quality_gate, dast]

include:
	- project: platform/ci-templates
		ref: v4.2.0
		file:
			- rules/workflow.yml
			- templates/build.yml
			- templates/docker.yml
	- project: platform/ci-templates
		ref: v4.2.0
		file: templates/security.yml
		inputs:
			enable_sast: $[[ inputs.enable_sast ]]
			enable_dependency_scanning: $[[ inputs.enable_dependency_scanning ]]
			enable_secret_detection: $[[ inputs.enable_secret_detection ]]
			enable_container_scanning: $[[ inputs.enable_container_scanning ]]
	- project: platform/ci-templates
		ref: v4.2.0
		file: templates/dast.yml
		inputs:
			enable_dast: $[[ inputs.enable_dast ]]
	- project: platform/ci-templates
		ref: v4.2.0
		file: templates/deploy.yml
		inputs:
			service_tier: "$SERVICE_TIER"
			enable_api_publish: $[[ inputs.enable_api_publish ]]`}</code>
                </pre>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Sharing pattern</th>
                        <th>What happens when jobs change</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Copy YAML into each service repo</strong>
                        </td>
                        <td>
                          Copies drift apart. Security updates miss quiet repos.
                        </td>
                        <td>
                          <span className="tag tag--bad">Drifts</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>include:project</code> at <code>ref: main</code>
                        </td>
                        <td>
                          Every template merge hits every service on its next
                          run. Fast for central rollouts, but one broken change
                          affects all pipelines at once.
                        </td>
                        <td>
                          <span className="tag tag--warn">
                            Fast, unreviewed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>include:project</code> pinned to a version tag
                        </td>
                        <td>
                          Each service upgrades the tag in a merge request,
                          running the new template once before merge.
                        </td>
                        <td>
                          <span className="tag tag--good">Standard</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>include:component</code> at a version
                        </td>
                        <td>
                          Adds typed inputs and CI/CD Catalog discovery on top
                          of version pinning. Avoid <code>@~latest</code>.
                        </td>
                        <td>
                          <span className="tag tag--good">Modern option</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="grid-2" style={{ marginTop: 14 }}>
                  <div className="callout">
                    <h4>When to use spec:inputs</h4>
                    <p>
                      GitLab evaluates inputs when it constructs the pipeline
                      and checks their types (<code>string</code>,{" "}
                      <code>boolean</code>, <code>number</code>, or{" "}
                      <code>array</code>). Use boolean inputs when a setting
                      adds or removes whole jobs, such as{" "}
                      <code>enable_sast</code> or{" "}
                      <code>enable_api_publish</code>. Give every input a
                      default, or automatic merge request pipelines fail to
                      create.
                    </p>
                  </div>
                  <div className="callout callout--soft">
                    <h4>When to use CI/CD variables</h4>
                    <p>
                      Variables are plain strings read inside job scripts at run
                      time, such as <code>SERVICE_TIER</code> or{" "}
                      <code>JDK_VERSION</code>. Top-level variables with{" "}
                      <code>options</code> (such as <code>DEPLOY_ENV</code>)
                      render as dropdown menus in the{" "}
                      <strong>Run pipeline</strong> form.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            02 IMMUTABLE ARTIFACTS & CONTAINER BUILDS
            ====================================================================== */}
          <section id="sec-2" className="section">
            <div className="section__head">
              <div className="section__num">02</div>
              <div>
                <h2>Immutable artifacts &amp; container builds</h2>
                <p className="section__sub">
                  Build once per commit. Package only the runtime, pin the image
                  by its cryptographic digest, and scan the exact bytes you plan
                  to run.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Build once, address by digest</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Artifact lifecycle{" "}
                    <span>· one commit produces one immutable container</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Source commit</div>
                    <div className="mm-node-desc">
                      compiled inside a throwaway builder stage
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Minimal runtime image</div>
                      <div className="mm-node-desc">
                        only JRE and JAR, running as numeric UID 10001
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">sha256 digest</div>
                      <div className="mm-node-desc">
                        content hash that cannot be silently overwritten
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Scans &amp; provenance</div>
                      <div className="mm-node-desc">
                        OS packages, dependencies, SBOM, and signature
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Tags are for humans. Digests are for deployments.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Build once, scan the artifact, deploy the
                      digest.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      If you rebuild an image separately for staging and
                      production, a base-image update or dependency mirror
                      change between the two builds means production runs bytes
                      staging never tested.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-2-1" className="card">
                <h3>
                  2.1 Multi-stage builds, layer caching, and non-root containers
                </h3>
                <p>
                  In a shared-template platform, service repos often contain no{" "}
                  <code>Dockerfile</code> at all: the shared build job compiles
                  the JAR and the shared Docker template packages it into a
                  standardized runtime image. Whether the Dockerfile lives in
                  your repo or inside the platform template, apply the same
                  multi-stage rules: keep Gradle, the JDK, and source files out
                  of the runtime image to shrink pull times and reduce OS
                  package vulnerabilities.
                </p>
                <p>
                  Order layers from least-frequently changed to most-frequently
                  changed. Copy dependency manifests before copying{" "}
                  <code>src/</code> so edits to application code reuse the
                  cached dependency layer. Add a <code>.dockerignore</code> file
                  excluding <code>.git</code>, <code>build/</code>, and local
                  secrets so they never enter the build context.
                </p>
                <h4>Worked example: multi-stage Dockerfile for ledger-api</h4>
                <pre>
                  <code>{`# Pin base images by digest so builds stay repeatable
FROM eclipse-temurin:21.0.6_7-jdk@sha256:9f2a... AS build
WORKDIR /src
COPY gradlew settings.gradle.kts build.gradle.kts gradle.properties ./
COPY gradle ./gradle
RUN ./gradlew dependencies --no-daemon
COPY src ./src
RUN ./gradlew bootJar --no-daemon

FROM eclipse-temurin:21.0.6_7-jre@sha256:4c8e...
WORKDIR /app
COPY --from=build /src/build/libs/ledger-api.jar app.jar
USER 10001
ENTRYPOINT ["java", "-jar", "app.jar"]`}</code>
                </pre>
                <div
                  className="callout callout--warn"
                  style={{ marginTop: 14 }}
                >
                  <strong>Use a numeric UID in USER.</strong> A username such as{" "}
                  <code>USER appuser</code> forces Kubernetes to guess whether
                  that user maps to UID 0. When{" "}
                  <a href="#sec-5-1">Pod Security Standards</a> enforce{" "}
                  <code>runAsNonRoot: true</code>, the kubelet rejects named
                  users unless <code>runAsUser</code> is also set numerically.
                </div>
              </div>

              <div id="sec-2-2" className="card">
                <h3>2.2 Digests, security scans, and supply-chain hygiene</h3>
                <p>
                  Push the built image tagged with{" "}
                  <code>$CI_COMMIT_SHORT_SHA</code> for readability, then record
                  the registry&apos;s content hash (<code>sha256:3f9c...</code>)
                  in a dotenv artifact as <code>IMAGE_DIGEST</code>. Anyone with
                  push access can overwrite a mutable tag such as{" "}
                  <code>latest</code> or <code>1.0</code>. A digest hashes the
                  manifest itself, so it always resolves to the same bytes.
                </p>
                <p>
                  Run automated security scans on the same commit and artifact.
                  For higher-assurance environments, generate a Software Bill of
                  Materials (SBOM) in CycloneDX or SPDX format and sign the
                  digest with Cosign so admission controllers can verify build
                  provenance before a pod starts.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Scan</th>
                        <th>Inspects</th>
                        <th>GitLab tier</th>
                        <th>When to run</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Secret detection</strong>
                        </td>
                        <td>Git commits and diffs</td>
                        <td>
                          <span className="tag tag--good">All tiers</span>
                        </td>
                        <td>Every merge request and push</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>SAST</strong> (static analysis)
                        </td>
                        <td>Source code</td>
                        <td>
                          <span className="tag tag--good">All tiers</span>
                        </td>
                        <td>Every merge request</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Container scanning</strong>
                        </td>
                        <td>OS packages inside the built image</td>
                        <td>
                          <span className="tag tag--good">All tiers</span>
                        </td>
                        <td>Every image build</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Dependency scanning</strong>
                        </td>
                        <td>Application libraries (Gradle, npm, Go)</td>
                        <td>
                          <span className="tag tag--warn">Ultimate</span>
                        </td>
                        <td>Release branches at minimum</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>DAST</strong> (dynamic analysis)
                        </td>
                        <td>Running HTTP API via OpenAPI spec</td>
                        <td>
                          <span className="tag tag--warn">Ultimate</span>
                        </td>
                        <td>After a QA or staging deploy, never production</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  Keep the application version in one source of truth, such as{" "}
                  <code>version=1.0.0</code> in <code>gradle.properties</code>.
                  Many teams split registries by trust level: a non-production
                  registry for <code>dev</code> and <code>qa</code>, and a
                  release registry shared by <code>stage</code>,{" "}
                  <code>stage2</code>, <code>prod</code>, and <code>dr</code>.
                  Because staging already pulls from the release registry, a
                  release branch builds once and promotes that image straight to
                  production without copying between registries. If your staging
                  environment sits in the non-production registry instead,
                  promote the digest across registries with{" "}
                  <code>crane copy</code> rather than rebuilding.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            03 ENVIRONMENTS, PROMOTION & DELIVERY MODELS
            ====================================================================== */}
          <section id="sec-3" className="section">
            <div className="section__head">
              <div className="section__num">03</div>
              <div>
                <h2>Environments, promotion &amp; delivery models</h2>
                <p className="section__sub">
                  Environments differ in configuration and access controls,
                  never in the image. Decide both how branches map to
                  environments and whether CI pushes manifests or a cluster
                  agent pulls them.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Promote the digest, gate production
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Promotion path{" "}
                    <span>
                      · identical bytes moving across trust boundaries
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Release branch image</div>
                    <div className="mm-node-desc">
                      built once into the release registry on release/* or
                      hotfix/*
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Dev &amp; QA</div>
                      <div className="mm-node-desc">
                        built on feature/* and develop into the non-prod
                        registry
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Stage &amp; Stage2</div>
                      <div className="mm-node-desc">
                        verify release candidates directly from the release
                        registry
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Prod &amp; DR</div>
                      <div className="mm-node-desc">
                        same release image, gated by approval and resource group
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Code reaches production only through a tracked promotion
                      pipeline with explicit approval.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Same digest everywhere; only values and approvals
                      change.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Both release-branch workflows and trunk-based development
                      work well. Pick the branch model that matches your test
                      cadence, and enforce the same immutability rule either
                      way.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-3-1" className="card">
                <h3>3.1 Branching, environments, and artifact promotion</h3>
                <p>
                  In a release-branch workflow, the branch determines both the
                  target registry and which deploy jobs GitLab creates. Feature
                  and <code>develop</code> branches build into the non-prod
                  registry for <code>dev</code> and <code>qa</code>. A{" "}
                  <code>release/*</code> branch builds once into the release
                  registry and deploys that exact image to <code>stage</code>{" "}
                  (or <code>stage2</code>), <code>prod</code>, and disaster
                  recovery (<code>dr</code>).
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <BranchFlow />
                </div>
                <div className="diagram-caption">
                  Figure 3.1. Development branches push to the non-prod registry
                  for dev and qa. Release branches build once into the release
                  registry shared by stage, stage2, prod, and dr. Hotfixes skip
                  staging.
                </div>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Environment</th>
                        <th>Registry &amp; Vault</th>
                        <th>Purpose &amp; trigger</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>dev</strong>
                        </td>
                        <td>Non-prod registry · Non-prod Vault (dev)</td>
                        <td>
                          Developer checks on <code>feature/*</code>. Manual by
                          default (
                          <code>AUTO_DEPLOY_DEV: &quot;false&quot;</code>) so
                          one push does not overwrite a teammate&apos;s test.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>qa</strong>
                        </td>
                        <td>Non-prod registry · Non-prod Vault (qa)</td>
                        <td>
                          QA checks integrated features on <code>develop</code>.
                          Deploys automatically on merge.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>stage / stage2</strong>
                        </td>
                        <td>
                          Release registry · Non-prod Vault (staging / staging2)
                        </td>
                        <td>
                          Release candidate testing against production-like
                          sizing. Two slots let overlapping releases test in
                          parallel without blocking each other.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>prod</strong>
                        </td>
                        <td>Release registry · Prod Vault (prod)</td>
                        <td>
                          Live customer traffic. Manual deploy with
                          protected-environment approval.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>dr</strong>
                        </td>
                        <td>Release registry · Prod Vault (dr)</td>
                        <td>
                          Standby production site running the <code>prod</code>{" "}
                          app profile with the <code>dr</code> Vault namespace.
                          Deploys right after prod in the same window.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 12 }}>
                  After a release ships, merge its branch back into{" "}
                  <code>main</code> so <code>main</code> always reflects
                  production. Merge every <code>hotfix/*</code> branch back into
                  both <code>main</code> and any open release branch, or the
                  next release will reintroduce the bug.
                </p>
                <p>
                  <strong>Trunk-based development</strong> is the lighter
                  alternative: short-lived branches merge directly into{" "}
                  <code>main</code>, and creating a Git tag such as{" "}
                  <code>v1.0.0</code> promotes the image that <code>main</code>{" "}
                  already built. It removes long-lived release branches, but it
                  requires feature flags and strong automated tests so{" "}
                  <code>main</code> stays releasable on every commit.
                </p>
              </div>

              <div id="sec-3-2" className="card">
                <h3>
                  3.2 Tracked deploys, approvals, and push CI vs. pull GitOps
                </h3>
                <p>
                  Define the <code>environment</code> keyword on every deploy
                  job. GitLab then records deployment history, shows which
                  commit runs in each environment, and provides a one-click
                  rollback button that re-runs the previous deploy job. Add{" "}
                  <code>resource_group: production</code> so two concurrent
                  pipelines cannot overwrite each other during a rollout.
                </p>
                <h4>
                  Worked example: production deploy job in jobs/deploy.yml
                </h4>
                <pre>
                  <code>{`deploy-production:
	stage: deploy
	environment:
		name: production
		deployment_tier: production
	resource_group: production
	needs:
		- job: deploy-staging
			optional: true          # hotfix pipelines skip staging
	rules:
		- if: $CI_COMMIT_BRANCH =~ /^(release|hotfix)\\//
			when: manual
	script:
		# Helm 4 uses --rollback-on-failure; Helm 3 uses --atomic
		- helm upgrade --install "$CI_PROJECT_NAME" platform/service-chart --version 3.1.0
				--namespace "prod-$SERVICE_TIER"
				-f deployment/k8s/base/values.yaml
				-f deployment/k8s/prod/values.yaml
				--set container.image.digest="$IMAGE_DIGEST"
				--rollback-on-failure --timeout 10m`}</code>
                </pre>

                <p style={{ marginTop: 12 }}>
                  Keep all deploy logic inside the job script so re-running an
                  older job reproduces the exact deploy. On GitLab Premium or
                  Ultimate, configure <code>production</code> and{" "}
                  <code>dr</code> as <strong>Protected environments</strong>{" "}
                  with required deployment approvals. Add a{" "}
                  <code>CODEOWNERS</code> rule on <code>/.gitlab-ci.yml</code>{" "}
                  and <code>/deploy/</code> with{" "}
                  <strong>Required approval from code owners</strong> enabled so
                  the platform team reviews every deployment change.
                </p>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Push from CI (GitLab + Helm)</th>
                        <th>Pull with GitOps (Argo CD / Flux)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>How changes apply</strong>
                        </td>
                        <td>
                          CI runner runs <code>helm upgrade</code> against the
                          Kubernetes API.
                        </td>
                        <td>
                          CI commits the new digest to a Git repo; an in-cluster
                          controller reconciles it.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Cluster credentials</strong>
                        </td>
                        <td>CI holds short-lived or scoped cluster access.</td>
                        <td>
                          Credentials stay inside the cluster; CI only needs Git
                          write access.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Drift detection</strong>
                        </td>
                        <td>
                          Manual <code>kubectl edit</code> persists until the
                          next deploy.
                        </td>
                        <td>
                          Controller detects and reverts manual cluster edits
                          continuously.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Rollback</strong>
                        </td>
                        <td>
                          <code>helm rollback</code> or re-run the earlier CI
                          deploy job.
                        </td>
                        <td>
                          <code>git revert</code> on the manifest repo; the
                          controller reconciles back.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Best fit</strong>
                        </td>
                        <td>
                          Small platform teams wanting fewer moving parts to
                          operate.
                        </td>
                        <td>
                          Multi-cluster setups and strict audit or compliance
                          boundaries.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            04 KUBERNETES DELIVERY & HELM PACKAGING
            ====================================================================== */}
          <section id="sec-4" className="section">
            <div className="section__head">
              <div className="section__num">04</div>
              <div>
                <h2>Kubernetes delivery &amp; Helm packaging</h2>
                <p className="section__sub">
                  Kubernetes does not execute imperative deploy steps. You
                  declare desired state through Helm manifests and values, and
                  independent control loops converge the cluster toward it.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Declare desired state, vary only values
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Kubernetes reconciliation{" "}
                    <span>· chart + layered values feed the API server</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Shared chart + layered values
                    </div>
                    <div className="mm-node-desc">
                      rendered into Kubernetes YAML manifests
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">API server &amp; etcd</div>
                      <div className="mm-node-desc">
                        stores desired state and serves watch streams
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Controllers &amp; scheduler
                      </div>
                      <div className="mm-node-desc">
                        create ReplicaSets, create pods, and assign nodes
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        kubelet &amp; EndpointSlice
                      </div>
                      <div className="mm-node-desc">
                        start container, run readiness, and route traffic
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Keep one shared chart for every service and put only
                      per-environment differences in small values files.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Every stuck deploy stalls at one link in the control
                      loop.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Learning this eight-step chain pays off the first time a
                      deploy hangs at 2 AM. Each pod state in{" "}
                      <code>kubectl</code> points straight to the exact
                      component that blocked progress.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-4-1" className="card">
                <h3>
                  4.1 From helm upgrade to a ready pod and namespace boundaries
                </h3>
                <p>
                  No Kubernetes component calls the next one directly. Each
                  controller watches the API server, compares desired state with
                  observed state, and fixes one gap.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <DeployChain />
                </div>
                <div className="diagram-caption">
                  Figure 4.1. Eight steps from <code>helm upgrade</code> to live
                  traffic. Chapter 08 maps every failure symptom back to this
                  chain.
                </div>

                <ol style={{ marginTop: 14 }}>
                  <li>
                    Helm renders the chart and sends manifests to the API
                    server, which persists them in <code>etcd</code>.
                  </li>
                  <li>
                    The Deployment controller sees a new pod template and
                    creates a new ReplicaSet.
                  </li>
                  <li>
                    The ReplicaSet controller creates Pod objects until it
                    reaches the requested replica count.
                  </li>
                  <li>
                    The scheduler binds each pod to a node with enough
                    unreserved CPU and memory requests. It evaluates requests,
                    not current usage.
                  </li>
                  <li>
                    The kubelet on that node pulls the image by digest, starts
                    the container, and runs probes.
                  </li>
                  <li>
                    After the readiness probe passes, the EndpointSlice
                    controller adds the pod IP to the Service and traffic
                    begins.
                  </li>
                </ol>

                <div className="grid-2" style={{ marginTop: 14 }}>
                  <div className="callout">
                    <h4>Naming and DNS inside namespaces</h4>
                    <p>
                      Group services with matching risk levels into namespaces
                      named by environment and tier, such as{" "}
                      <code>qa-core</code> or <code>prod-core</code>. Pods in
                      the same namespace reach <code>ledger-api</code> by short
                      name. Callers in other namespaces use{" "}
                      <code>ledger-api.prod-core.svc.cluster.local</code>.
                    </p>
                  </div>
                  <div className="callout callout--warn">
                    <h4>What a namespace does NOT isolate</h4>
                    <ul>
                      <li>
                        <strong>Network traffic:</strong> Any pod can call any
                        pod until a <code>NetworkPolicy</code> blocks it (and
                        the CNI plugin enforces policies).
                      </li>
                      <li>
                        <strong>Secrets:</strong> Anyone who can create a pod in
                        a namespace can mount every Secret in it.
                      </li>
                      <li>
                        <strong>Nodes:</strong> Workloads share worker nodes
                        unless <code>nodeSelector</code> or taints separate
                        them. Use dedicated clusters for strict production
                        isolation.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div id="sec-4-2" className="card">
                <h3>4.2 Layered Helm values, release history, and Kustomize</h3>
                <p>
                  Instead of maintaining a Helm chart inside every service repo,
                  have the platform team publish one versioned chart (such as{" "}
                  <code>platform/service-chart</code>). Each service stores a
                  shared <code>base/values.yaml</code> and tiny overrides per
                  environment:
                </p>
                <h4>Service deployment folder layout</h4>
                <pre>
                  <code>{`deployment/
	k8s/
		base/values.yaml          # labels, probes, securityContext, port, rbac, otel, nodeSelector
		dev/values.yaml           # non-prod registry, internal ingress on, dev profile
		qa/values.yaml            # non-prod registry, internal ingress on, qa profile
		stage/values.yaml         # release registry, ingress off, staging Vault NS
		stage2/values.yaml        # release registry, ingress off, staging2 Vault NS
		prod/values.yaml          # release registry, ingress off, HPA min 2+, prod Vault NS
		dr/values.yaml            # release registry, prod profile, dr Vault NS
	gateway/
		dev/  qa/  stage/  stage2/  prod/    # api.yaml, api_meta.yaml, Definitions/swagger.yaml`}</code>
                </pre>

                <p style={{ marginTop: 12 }}>
                  Pass <code>-f deployment/k8s/base/values.yaml</code> first and
                  the environment file second. Helm gives precedence to the
                  rightmost file, merging maps key by key. Setting a key to{" "}
                  <code>null</code> removes a base default. Keep shared knobs in{" "}
                  <code>base/values.yaml</code>: pod annotations for Fluent Bit
                  and Prometheus, <code>nodeSelector</code> for the workload
                  pool, <code>antiAffinity</code>, <code>minReadySeconds</code>,
                  probes, restricted <code>securityContext</code>, and optional{" "}
                  <code>statefulSet</code> plus a headless Service (
                  <code>clusterIP: None</code>) when pods require stable
                  identities.
                </p>

                <div
                  className="callout callout--warn"
                  style={{ marginTop: 12 }}
                >
                  <strong>Helm lists do not merge.</strong> If{" "}
                  <code>base/values.yaml</code> defines an <code>env</code> list
                  of 5 items and <code>production/values.yaml</code> adds 1 item
                  to <code>env</code>, Helm replaces the entire list with that
                  single item. Structure chart values as maps (key-value
                  objects) wherever environments need to override individual
                  entries.
                </div>

                <p style={{ marginTop: 12 }}>
                  Every <code>helm upgrade</code> stores a new release revision
                  as a Secret in the target namespace. Run{" "}
                  <code>helm template</code> for every environment inside the
                  merge request pipeline so a YAML typo fails review instead of
                  a production deploy.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Command</th>
                        <th>What it answers or does</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>helm template</code>
                        </td>
                        <td>
                          Renders final Kubernetes manifests locally before any
                          cluster call.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>helm history ledger-api -n prod-core</code>
                        </td>
                        <td>
                          Lists past release revisions, timestamps, and status.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>
                            helm get values ledger-api -n prod-core --revision 7
                          </code>
                        </td>
                        <td>
                          Shows the exact values supplied to a past revision.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>helm rollback ledger-api -n prod-core</code>
                        </td>
                        <td>
                          Creates a new revision restoring the previous release
                          manifests.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 12 }}>
                  <strong>Kustomize</strong> is the standard template-free
                  alternative. You keep plain YAML in a <code>base/</code>{" "}
                  folder, apply strategic merge patches per environment overlay,
                  and deploy with <code>kubectl apply -k</code>. Kustomize
                  avoids Go template syntax, while Helm excels when one platform
                  team distributes a single packaged chart to many repos.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            05 POD RELIABILITY, ROLLOUTS & ZERO-DOWNTIME SHUTDOWN
            ====================================================================== */}
          <section id="sec-5" className="section">
            <div className="section__head">
              <div className="section__num">05</div>
              <div>
                <h2>Pod reliability, rollouts &amp; zero-downtime shutdown</h2>
                <p className="section__sub">
                  A safe deploy replaces pods while live traffic hits them. That
                  requires honest health probes, explicit resource sizing,
                  locked-down containers, and graceful termination.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Three probes check every pod</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Probes{" "}
                    <span>· the kubelet calls your health endpoints</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Pod starts</div>
                    <div className="mm-node-desc">
                      the process needs boot time before answering traffic
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Startup</div>
                      <div className="mm-node-desc">
                        &quot;Has it booted?&quot; Holds liveness and readiness
                        until ready.
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Liveness</div>
                      <div className="mm-node-desc">
                        &quot;Is the process wedged?&quot; Failure restarts the
                        container.
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Readiness</div>
                      <div className="mm-node-desc">
                        &quot;Can it serve requests?&quot; Failure removes it
                        from the Service.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Liveness checks only the app process itself. Downstream
                      dependencies belong in readiness.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Startup waits, liveness restarts, readiness
                      reroutes.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Putting a database check inside liveness turns a brief
                      database blip into a restart storm: Kubernetes kills every
                      healthy pod at once, then floods the recovering database
                      with cold-start connections.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-5-1" className="card">
                <h3>
                  5.1 Resources, JVM sizing, probes, and Pod Security Standards
                </h3>
                <div className="grid-2" style={{ marginBottom: 14 }}>
                  <div className="callout">
                    <h4>Requests, limits, and JVM heap</h4>
                    <p>
                      The scheduler places pods using <strong>requests</strong>.{" "}
                      <strong>Limits</strong> cap runtime use, and CPU and
                      memory fail differently. Exceeding the memory limit
                      triggers a kernel kill (<code>OOMKilled</code>). Exceeding
                      the CPU limit only throttles the container, so many teams
                      set a memory limit equal to or above the request and omit
                      CPU limits to avoid unnecessary throttling.
                    </p>
                    <p style={{ marginTop: 8 }}>
                      Modern JVMs detect container memory limits, but default
                      the heap to 25%. Size memory in one of two ways: either
                      declare explicit JVM regions in your chart (
                      <code>heap</code>, <code>metaspace</code>,{" "}
                      <code>compressedClassSpaceSize</code>, code cache, and{" "}
                      <code>buffer</code> with <code>-XX:+UseG1GC</code>) so the
                      chart computes exact container requests and limits, or set{" "}
                      <code>-XX:MaxRAMPercentage=75</code> when passing raw JVM
                      flags directly.
                    </p>
                  </div>
                  <div className="callout callout--soft">
                    <h4>HorizontalPodAutoscaler (HPA) rules</h4>
                    <p>
                      An HPA scales pods against CPU and memory requests, or
                      against custom pod metrics (such as active open
                      connections). Without resource requests, CPU and memory
                      HPA targets cannot calculate utilization.
                    </p>
                    <ul style={{ marginTop: 8 }}>
                      <li>
                        Set <code>minReplicas: 2</code> or higher in production
                        and enable pod anti-affinity so one lost node causes
                        zero downtime.
                      </li>
                      <li>
                        Configure <code>behavior</code> stabilization windows
                        (for example, 60s scale-up at max 50% per 30s; 300s
                        scale-down at max 20% per 60s) so traffic spikes do not
                        cause pod thrashing.
                      </li>
                      <li>
                        In <code>dev</code> and <code>qa</code>, keep{" "}
                        <code>minReplicas: 1</code> so non-prod stays light
                        while exercising the same chart template.
                      </li>
                    </ul>
                  </div>
                </div>

                <h4>Probe defaults (Spring Boot Actuator example)</h4>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Probe</th>
                        <th>Endpoint</th>
                        <th>Typical budget</th>
                        <th>On failure</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Startup</strong>
                        </td>
                        <td>
                          <code>/actuator/health/liveness</code>
                        </td>
                        <td>Every 10s, 30 tries (5 min max boot)</td>
                        <td>Restart container</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Liveness</strong>
                        </td>
                        <td>
                          <code>/actuator/health/liveness</code>
                        </td>
                        <td>Every 10s, 3 tries</td>
                        <td>Restart container</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Readiness</strong>
                        </td>
                        <td>
                          <code>/actuator/health/readiness</code>
                        </td>
                        <td>Every 5s, 3 tries</td>
                        <td>Remove pod IP from EndpointSlice</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h4 style={{ marginTop: 18 }}>
                  Pod Security Standards (restricted profile)
                </h4>
                <p>
                  Kubernetes defines three Pod Security Standards: privileged,
                  baseline, and restricted. Put the restricted security context
                  in <code>base/values.yaml</code> so every environment inherits
                  it, and label namespaces{" "}
                  <code>pod-security.kubernetes.io/enforce: restricted</code>.
                </p>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Setting</th>
                        <th>Value</th>
                        <th>What it blocks</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>runAsNonRoot</code>, <code>runAsUser</code>
                        </td>
                        <td>
                          <code>true</code>, <code>10001</code>
                        </td>
                        <td>
                          Root processes. Matches numeric <code>USER</code> in
                          the Dockerfile.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>allowPrivilegeEscalation</code>
                        </td>
                        <td>
                          <code>false</code>
                        </td>
                        <td>
                          Child processes gaining more privileges than the
                          parent.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>capabilities.drop</code>
                        </td>
                        <td>
                          <code>[&quot;ALL&quot;]</code>
                        </td>
                        <td>Linux kernel capabilities a web API never uses.</td>
                      </tr>
                      <tr>
                        <td>
                          <code>seccompProfile.type</code>
                        </td>
                        <td>
                          <code>RuntimeDefault</code>
                        </td>
                        <td>
                          High-risk system calls outside the runtime profile.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>readOnlyRootFilesystem</code>
                        </td>
                        <td>
                          <code>true</code>
                        </td>
                        <td>
                          Runtime tampering with binaries. Mount a bounded{" "}
                          <code>emptyDir</code> at <code>/tmp</code> for temp
                          files.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="sec-5-2" className="card">
                <h3>
                  5.2 Rolling updates, graceful shutdown, and rollback
                  strategies
                </h3>
                <p>
                  During a rolling update, <code>maxSurge</code> caps extra pods
                  and <code>maxUnavailable</code> caps missing pods. Both
                  default to 25%. For 2 replicas, Kubernetes rounds up surge to
                  1 extra pod and rounds down unavailable to 0, so capacity
                  never drops below 2 ready pods.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <RollingUpdate />
                </div>
                <div className="diagram-caption">
                  Figure 5.1. Rolling update with 2 replicas,{" "}
                  <code>maxSurge: 1</code>, and <code>maxUnavailable: 0</code>.
                  An old pod terminates only after a new pod passes readiness.
                </div>

                <p style={{ marginTop: 12 }}>
                  Readiness sets the rollout pace. If the new pod never becomes
                  ready, Kubernetes stalls and marks the rollout failed after{" "}
                  <code>progressDeadlineSeconds</code> (600 seconds by default).
                  Kubernetes does not roll back automatically; old pods keep
                  serving until Helm (<code>--rollback-on-failure</code> in Helm
                  4, <code>--atomic</code> in Helm 3) or an engineer rolls back.
                </p>

                <h4 style={{ marginTop: 16 }}>
                  Closing the shutdown race condition
                </h4>
                <p>
                  Even with <code>maxUnavailable: 0</code>, deploys still return
                  brief 502 errors if a pod closes its HTTP port the instant{" "}
                  <code>SIGTERM</code> arrives. Kubernetes removes the pod from{" "}
                  <code>EndpointSlice</code> and signals the container{" "}
                  <strong>in parallel</strong>. Nodes and gateways need a few
                  seconds to stop routing new traffic to the dying pod.
                </p>
                <div className="scroll-hint" style={{ marginTop: 10 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <GracefulShutdown />
                </div>
                <div className="diagram-caption">
                  Figure 5.2. A 10-second <code>preStop</code> sleep keeps the
                  pod accepting straggler packets while routing rules propagate,
                  before <code>SIGTERM</code> starts graceful app draining.
                </div>

                <p style={{ marginTop: 12 }}>
                  Pair three settings together: a <code>preStop</code> hook (
                  <code>sleep 10</code>), application graceful shutdown (such as{" "}
                  <code>server.shutdown=graceful</code> in Spring Boot), and a{" "}
                  <code>terminationGracePeriodSeconds</code> larger than the sum
                  of both (for example, 45 seconds). Add a{" "}
                  <code>PodDisruptionBudget</code> (<code>minAvailable: 1</code>{" "}
                  or <code>maxUnavailable: 1</code>) so node upgrades and
                  cluster drains never evict all replicas at once.
                </p>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How traffic shifts</th>
                        <th>Rollback path</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Rolling update</strong>
                        </td>
                        <td>Replaces pods incrementally behind one Service.</td>
                        <td>
                          <code>helm rollback</code> (runs another rolling
                          update).
                        </td>
                        <td>
                          <span className="tag tag--good">Built in</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Canary</strong>
                        </td>
                        <td>
                          Routes 1% to 10% of traffic to the new version first.
                        </td>
                        <td>Set canary traffic weight back to 0%.</td>
                        <td>
                          <span className="tag tag--warn">
                            Needs traffic splitting
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Blue-green</strong>
                        </td>
                        <td>
                          Runs two full fleets and switches the router at once.
                        </td>
                        <td>Switch the router back to the previous fleet.</td>
                        <td>
                          <span className="tag tag--warn">2x peak compute</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Feature flag</strong>
                        </td>
                        <td>
                          Deploys code dark, then enables by user or percentage.
                        </td>
                        <td>Toggle the flag off with no deploy.</td>
                        <td>
                          <span className="tag tag--warn">
                            Requires flag cleanup
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  Every rollback strategy assumes the previous app version still
                  works against the current database schema.{" "}
                  <a href="#sec-7-2">Expand-and-contract migrations</a> keep
                  that invariant intact.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            06 CONFIGURATION, SECRETS & TRAFFIC ROUTING
            ====================================================================== */}
          <section id="sec-6" className="section">
            <div className="section__head">
              <div className="section__num">06</div>
              <div>
                <h2>Configuration, secrets &amp; traffic routing</h2>
                <p className="section__sub">
                  Keep plain settings out of the image, keep secrets out of Git,
                  and give external callers one controlled entry point in
                  production.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Three sources, three kinds of value
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Pod startup{" "}
                    <span>· where a service loads runtime values</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">ledger-api pod</div>
                    <div className="mm-node-desc">
                      loads settings and proves identity before passing
                      readiness
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">
                        ConfigMap / Config Server
                      </div>
                      <div className="mm-node-desc">
                        non-secret environment settings and feature flags
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Vault</div>
                      <div className="mm-node-desc">
                        passwords, tokens, and keys per environment namespace
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Mounted secret file</div>
                      <div className="mm-node-desc">
                        read-only certs or keystores for client libraries
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Pass the Twelve-Factor test: you could open-source the
                      repository today without leaking a single credential.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;The profile picks the config. The Vault namespace
                      picks the secrets.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Kubernetes Secrets are only Base64-encoded, not encrypted
                      by default. Treat a plain Secret manifest committed to Git
                      as a leaked password.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-6-1" className="card">
                <h3>6.1 External configuration, Vault auth, and CI OIDC</h3>
                <div className="grid-2" style={{ marginBottom: 14 }}>
                  <div className="callout">
                    <h4>Kubernetes ConfigMaps</h4>
                    <p>
                      ConfigMaps store plain environment settings inside the
                      cluster. Values injected as environment variables update
                      only after a pod restart (
                      <code>kubectl rollout restart</code>). Values mounted as
                      files sync automatically after a short delay unless you
                      mount them with <code>subPath</code>.
                    </p>
                  </div>
                  <div className="callout callout--soft">
                    <h4>Spring Cloud Config Server</h4>
                    <p>
                      Spring teams often centralize YAML files in a Config
                      Server keyed by <code>SPRING_PROFILES_ACTIVE</code> (for
                      example, <code>ledger-api-qa.yml</code>). Keep files in a
                      Git backend so updates need no image rebuild. If a team
                      packages configs inside the Config Server image using the{" "}
                      <code>native</code> profile, deploy the Config Server
                      before any service reading new keys.
                    </p>
                  </div>
                </div>

                <p>
                  For secrets, never bake static Vault tokens into images or
                  Helm values. Project a short-lived, audience-bound{" "}
                  <code>serviceAccountToken</code> volume into the pod so Vault
                  can verify the pod&apos;s identity directly against the
                  Kubernetes API.
                </p>
                <h4>Projected ServiceAccount token for Vault</h4>
                <pre>
                  <code>{`volumes:
	- name: vault-token
		projected:
			sources:
				- serviceAccountToken:
						path: vault-token
						audience: https://vault.example.internal
						expirationSeconds: 3600`}</code>
                </pre>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <VaultLogin />
                </div>
                <div className="diagram-caption">
                  Figure 6.1. Vault calls Kubernetes <code>TokenReview</code> to
                  verify the service account and namespace before issuing a
                  scoped token.
                </div>

                <p style={{ marginTop: 12 }}>
                  Bind each Vault role to one service account and one namespace
                  (such as <code>ledger-api</code> in <code>prod-core</code>).
                  Split Vault by trust boundary: point <code>dev</code>,{" "}
                  <code>qa</code>, <code>stage</code>, and <code>stage2</code>{" "}
                  at a non-production Vault (each in its own Vault namespace),
                  and point <code>prod</code> and <code>dr</code> at the
                  production Vault (with separate <code>prod</code> and{" "}
                  <code>dr</code> namespaces). The kubelet rotates the projected
                  token at 80% of its lifetime, so the app or Vault client must
                  re-read the file instead of caching it. For client libraries
                  that require credentials on disk (such as Kafka), mount a
                  read-only Kubernetes Secret volume at <code>/etc/creds</code>.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Secret delivery option</th>
                        <th>How the secret arrives</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>App authenticates to Vault</strong>
                        </td>
                        <td>
                          App exchanges projected token at startup (Figure 6.1).
                        </td>
                        <td>
                          <span className="tag tag--good">Direct</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Vault Agent Injector</strong>
                        </td>
                        <td>
                          Sidecar logs in and renders secrets under{" "}
                          <code>/vault/secrets</code>.
                        </td>
                        <td>
                          <span className="tag tag--good">No app SDK</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            External Secrets / Vault Secrets Operator
                          </strong>
                        </td>
                        <td>
                          Operator syncs external secrets into Kubernetes
                          Secrets.
                        </td>
                        <td>
                          <span className="tag tag--warn">Stored in etcd</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Sealed Secrets or SOPS</strong>
                        </td>
                        <td>
                          Encrypted values live in Git and decrypt inside the
                          cluster.
                        </td>
                        <td>
                          <span className="tag tag--warn">
                            Rotate by commit
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Plain Kubernetes Secret in Git</strong>
                        </td>
                        <td>
                          Base64 text readable by anyone with repo access.
                        </td>
                        <td>
                          <span className="tag tag--bad">Never</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div
                  className="callout callout--warn"
                  style={{ marginTop: 14 }}
                >
                  <strong>Pipeline credentials need OIDC too.</strong> Avoid
                  storing long-lived cloud or Vault keys in GitLab CI/CD
                  variables. Masking only hides values from job logs, not from a
                  modified script. Configure <code>id_tokens</code> in the job
                  so GitLab issues a short-lived OIDC JWT that Vault or your
                  cloud IAM exchanges for temporary credentials.
                </div>
              </div>

              <div id="sec-6-2" className="card">
                <h3>
                  6.2 Services, Gateway API test routes, and API gateway
                  publishing
                </h3>
                <p>
                  A Kubernetes <code>ClusterIP</code> Service gives ready pods
                  one stable internal DNS name and load balances across them. In
                  production, leave services reachable only inside the cluster
                  so external traffic must pass through the API gateway.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <RequestPath />
                </div>
                <div className="diagram-caption">
                  Figure 6.2. Staging, production, and DR disable direct ingress
                  so external traffic passes only through the API gateway. Dev
                  and QA enable a direct internal route.
                </div>

                <p style={{ marginTop: 12 }}>
                  In <code>dev</code> and <code>qa</code>, enable a direct
                  internal route (<code>ingress.enabled: true</code>) that
                  strips the <code>/ledger-api</code> prefix so testers can call
                  endpoints without configuring the API gateway. In{" "}
                  <code>stage</code>, <code>stage2</code>, <code>prod</code>,
                  and <code>dr</code>, set <code>ingress.enabled: false</code>{" "}
                  so the API gateway is the only way in. For new clusters or
                  migrations, prefer Kubernetes <strong>Gateway API</strong> (
                  <code>HTTPRoute</code>) over Ingress NGINX, which retired in
                  March 2026 and receives no further security fixes.
                </p>
                <h4>Worked example: QA test route stripping /ledger-api</h4>
                <pre>
                  <code>{`apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
	name: ledger-api
spec:
	parentRefs:
		- name: internal-gateway
	hostnames: ["services.qa.example.internal"]
	rules:
		- matches:
				- path: { type: PathPrefix, value: /ledger-api }
			filters:
				- type: URLRewrite
					urlRewrite:
						path: { type: ReplacePrefixMatch, replacePrefixMatch: / }
			backendRefs:
				- name: ledger-api
					port: 8080`}</code>
                </pre>

                <p style={{ marginTop: 12 }}>
                  A route moves packets, but it does not enforce caller identity
                  or quotas. An API gateway such as WSO2 API Manager, Kong, or
                  Tyk verifies access tokens, enforces rate plans, and manages
                  subscriptions. Version the API definition (
                  <code>api.yaml</code>, <code>api_meta.yaml</code> with{" "}
                  <code>update: true</code>,{" "}
                  <code>deployment_environments.yaml</code>, and{" "}
                  <code>Definitions/swagger.yaml</code>) in{" "}
                  <code>deployment/gateway/&lt;env&gt;/</code>, and import it in
                  the deploy pipeline when <code>enable_api_publish</code> is
                  true. Point the gateway backend URL at the cluster Service DNS
                  name (<code>http://ledger-api.prod-core.svc:8080</code>),
                  never at a pod IP or a dev/QA route.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            07 RELEASE COORDINATION & DATABASE SAFETY
            ====================================================================== */}
          <section id="sec-7" className="section">
            <div className="section__head">
              <div className="section__num">07</div>
              <div>
                <h2>Release coordination &amp; database safety</h2>
                <p className="section__sub">
                  Most production outages follow a live change. Order every
                  change outside the container image before the app rollout, and
                  keep database schemas backward-compatible so rollbacks work.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">A release runs in four waves</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Release order{" "}
                    <span>· prerequisites land before consumers</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Release candidate</div>
                    <div className="mm-node-desc">
                      version bumped once, digest verified in staging
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">1. Platform</div>
                      <div className="mm-node-desc">
                        Vault keys, Kafka topics, NetworkPolicies, expand DDL
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">2. Config</div>
                      <div className="mm-node-desc">
                        new config keys live before pods read them
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">3. Apps</div>
                      <div className="mm-node-desc">
                        downstream providers first, then callers, then verify
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">4. DR</div>
                      <div className="mm-node-desc">
                        deploy the identical digest to DR in the same window
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Put every dependency in place before deploying the service
                      that reads it.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Platform first, config next, apps after, DR
                      last.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Google&apos;s SRE book notes that roughly 70% of outages
                      are triggered by changes to a live system. Writing the
                      exact run order and owners before the window catches
                      missing Vault keys and firewall rules while nobody is
                      paged.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-7-1" className="card">
                <h3>
                  7.1 Coordinated releases, deploy order, and disaster recovery
                </h3>
                <p>
                  A container image cannot carry new Kafka topics, Vault secret
                  keys, cross-namespace NetworkPolicies, API gateway
                  subscriptions, or manual DDL grants. For multi-service
                  releases, track those external items in one release plan (a
                  ticket, Markdown checklist, or shared workbook) that records
                  only what this release changes, who owns each step, and what
                  success looks like. List secret key names, never secret
                  values.
                </p>

                <ol style={{ marginTop: 12 }}>
                  <li>
                    Create platform prerequisites: Vault secret entries, Kafka
                    topics, NetworkPolicies, and backward-compatible DDL
                    scripts.
                  </li>
                  <li>
                    Apply new configuration keys so they exist before new pods
                    start.
                  </li>
                  <li>
                    Deploy services bottom-up: downstream providers first, then
                    upstream callers.
                  </li>
                  <li>
                    Smoke-test each changed endpoint through the production API
                    gateway, not an internal port-forward.
                  </li>
                  <li>
                    Deploy the same image digests and config to DR in the same
                    release window.
                  </li>
                  <li>
                    Run the service&apos;s{" "}
                    <a href="#sec-8-2">runbook health checks</a> and watch error
                    and latency dashboards.
                  </li>
                </ol>

                <p style={{ marginTop: 12 }}>
                  Leaving DR on an older version silently breaks failover: DR
                  reintroduces fixed bugs or crashes on new config keys. Define
                  two explicit DR targets and test failover on a schedule:
                </p>
                <ul>
                  <li>
                    <strong>Recovery Time Objective (RTO):</strong> maximum
                    acceptable downtime during failover.
                  </li>
                  <li>
                    <strong>Recovery Point Objective (RPO):</strong> maximum
                    acceptable data loss measured in time.
                  </li>
                </ul>

                <h4 style={{ marginTop: 16 }}>
                  Where delivery files live and who owns them
                </h4>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Asset</th>
                        <th>Repository or system</th>
                        <th>Owner</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>.gitlab-ci.yml</code>,{" "}
                          <code>docs/RUNBOOK.md</code>
                        </td>
                        <td>Service repo</td>
                        <td>Service team</td>
                      </tr>
                      <tr>
                        <td>
                          <code>deployment/k8s/*/values.yaml</code>,{" "}
                          <code>deployment/gateway/*/</code>
                        </td>
                        <td>Service repo</td>
                        <td>Service team (platform CODEOWNERS review)</td>
                      </tr>
                      <tr>
                        <td>
                          <code>rules/workflow.yml</code>,{" "}
                          <code>templates/*.yml</code>,{" "}
                          <code>platform/service-chart</code>
                        </td>
                        <td>Platform template &amp; chart repos</td>
                        <td>Platform team</td>
                      </tr>
                      <tr>
                        <td>
                          <code>ledger-api-&lt;profile&gt;.yml</code>
                        </td>
                        <td>Config repo</td>
                        <td>Service team</td>
                      </tr>
                      <tr>
                        <td>Vault roles, policies, and secret values</td>
                        <td>Vault</td>
                        <td>Platform team / Vault operators</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="sec-7-2" className="card">
                <h3>
                  7.2 Zero-downtime database migrations with expand and contract
                </h3>
                <p>
                  During a rolling update, old pods (<code>v1.0.0</code>) and
                  new pods (<code>v1.1.0</code>) query the same database at the
                  same time. If <code>v1.1.0</code> renames a column, drops a
                  column, or adds a <code>NOT NULL</code> constraint without a
                  default, live <code>v1.0.0</code> pods fail immediately and{" "}
                  <code>helm rollback</code> cannot recover the outage.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <ExpandContract />
                </div>
                <div className="diagram-caption">
                  Figure 7.1. Expand and contract splits a breaking schema
                  change across phases so both adjacent app versions stay valid
                  and rollback remains safe.
                </div>
                <p style={{ marginTop: 12 }}>
                  Follow four rules for every production schema change: add new
                  columns as nullable first, deploy code that writes both old
                  and new shapes while backfilling historical rows, switch reads
                  once data is verified, and drop the obsolete column only in a
                  subsequent release after rollback is no longer needed.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            08 DEBUGGING, TELEMETRY & RUNBOOKS
            ====================================================================== */}
          <section id="sec-8" className="section">
            <div className="section__head">
              <div className="section__num">08</div>
              <div>
                <h2>Debugging, telemetry &amp; runbooks</h2>
                <p className="section__sub">
                  When a deploy succeeds in CI but traffic fails in the cluster,
                  walk the Kubernetes control-loop chain in order. Alert on user
                  symptoms, and link every alert to a runbook next to the code.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Walk the chain from symptom to stalled step
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Incident triage{" "}
                    <span>· isolate which control loop stopped</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Alert or failed deploy</div>
                    <div className="mm-node-desc">
                      start with rollout state before guessing
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">1. Rollout &amp; pods</div>
                      <div className="mm-node-desc">
                        Pending, ImagePullBackOff, CrashLoopBackOff, or NotReady
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">2. Describe &amp; logs</div>
                      <div className="mm-node-desc">
                        read Events at the bottom and --previous container logs
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">3. EndpointSlice</div>
                      <div className="mm-node-desc">
                        confirm ready pod IPs actually registered on the Service
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Check the rollout, pod events, previous logs, and
                      EndpointSlice in order before restarting anything.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Status, pods, describe, previous logs,
                      endpoints.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Deleting a crashing pod without reading{" "}
                      <code>--previous</code> logs destroys the stack trace that
                      explains why it died.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-8-1" className="card">
                <h3>8.1 Five kubectl commands and symptom triage</h3>
                <p>
                  Run these five commands in sequence to pinpoint where the{" "}
                  <a href="#sec-4-1">deploy chain</a> stalled:
                </p>
                <pre>
                  <code>{`kubectl rollout status deployment/ledger-api -n prod-core
kubectl get pods -n prod-core -l app.kubernetes.io/name=ledger-api
kubectl describe pod <pod> -n prod-core          # read Events at the bottom
kubectl logs <pod> -n prod-core --previous       # last logs before crash
kubectl get endpointslices -n prod-core -l kubernetes.io/service-name=ledger-api`}</code>
                </pre>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Symptom</th>
                        <th>Stalled at</th>
                        <th>Usual cause</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>Pending</code>
                        </td>
                        <td>Scheduler</td>
                        <td>
                          No node has enough unreserved CPU or memory for the
                          pod&apos;s requests.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>ImagePullBackOff</code>
                        </td>
                        <td>kubelet</td>
                        <td>
                          Wrong digest or registry path, or missing{" "}
                          <code>imagePullSecrets</code>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>CrashLoopBackOff</code>
                        </td>
                        <td>kubelet</td>
                        <td>
                          Process exits at startup. Check{" "}
                          <code>--previous</code> logs for missing config or
                          Vault auth errors.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>OOMKilled</code> in describe
                        </td>
                        <td>kubelet</td>
                        <td>
                          Memory limit too low, or JVM heap sized too close to
                          the limit.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <code>Running</code> but <code>0/1 Ready</code>
                        </td>
                        <td>Readiness probe</td>
                        <td>
                          App cannot reach database, Config Server, or Vault
                          (often a missing <code>NetworkPolicy</code>).
                        </td>
                      </tr>
                      <tr>
                        <td>API gateway returns 503</td>
                        <td>Service / EndpointSlice</td>
                        <td>
                          Zero ready pods, wrong target port, or Service
                          selector labels do not match pod labels.
                        </td>
                      </tr>
                      <tr>
                        <td>Kafka consumer lag climbs</td>
                        <td>Application</td>
                        <td>
                          Consumers are slower than incoming traffic or crashed.
                          Compare active replicas with topic partition count.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="sec-8-2" className="card">
                <h3>8.2 Telemetry, symptom-based alerts, and runbooks</h3>
                <p>
                  Wire telemetry once in <code>base/values.yaml</code>:
                  structured JSON logs, Prometheus scrape annotations for{" "}
                  <code>/actuator/prometheus</code>, an OpenTelemetry agent for
                  distributed trace IDs, and an owner team label on every pod.
                </p>
                <p>
                  Alert on the <strong>four golden signals</strong> that users
                  feel: error rate, latency, traffic drops, and saturation.
                  Include a <code>for:</code> duration so brief spikes do not
                  page on-call, and link every alert to{" "}
                  <code>docs/RUNBOOK.md</code> in the service repository.
                </p>
                <h4>Worked example: symptom-based Prometheus alert</h4>
                <pre>
                  <code>{`- alert: LedgerApiHighErrorRate
	expr: |
		sum(rate(http_server_requests_seconds_count{job="ledger-api", status=~"5.."}[5m]))
			/ sum(rate(http_server_requests_seconds_count{job="ledger-api"}[5m])) > 0.05
	for: 10m
	labels:
		severity: page
	annotations:
		summary: More than 5% of ledger-api requests return 5xx
		runbook_url: https://runbooks.example.internal/ledger-api`}</code>
                </pre>

                <div
                  className="callout callout--soft"
                  style={{ marginTop: 14 }}
                >
                  <h4>What belongs in docs/RUNBOOK.md</h4>
                  <ul>
                    <li>
                      <strong>Startup verification:</strong> log lines that
                      confirm active profile, hosts, and feature flags (never
                      secrets).
                    </li>
                    <li>
                      <strong>Healthy baselines:</strong> three or four normal
                      numbers (p95 latency, error rate, consumer lag, heap use).
                    </li>
                    <li>
                      <strong>Symptom-to-action table:</strong> exact commands
                      and rollback steps for the top five failure modes.
                    </li>
                    <li>
                      <strong>Alert thresholds:</strong> each paging rule paired
                      with its window and escalation owner.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            09 PRODUCTION DEFAULTS
            ====================================================================== */}
          <section id="sec-9" className="section">
            <div className="section__head">
              <div className="section__num">09</div>
              <div>
                <h2>Production defaults</h2>
                <p className="section__sub">
                  Concrete baseline settings for services shipped with GitLab CI
                  and Kubernetes. Deviate only when you have a measured reason.
                </p>
              </div>
            </div>

            <div className="scroll-hint">← Swipe to scroll →</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Use</th>
                    <th>Avoid</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Pipeline templates</strong>
                    </td>
                    <td>
                      <code>include</code> pinned to a SemVer tag (
                      <code>v4.2.0</code>)
                    </td>
                    <td>
                      <code>ref: main</code> or copied YAML per repo
                    </td>
                    <td>
                      Upgrades pass merge request review per service without
                      drifting.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Container image</strong>
                    </td>
                    <td>
                      Multi-stage build, pinned base digest,{" "}
                      <code>USER 10001</code>
                    </td>
                    <td>
                      Floating <code>:latest</code> tag, JDK in runtime, root
                      user
                    </td>
                    <td>
                      Smaller attack surface, repeatable builds, passes
                      restricted Pod Security.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Deploy image reference</strong>
                    </td>
                    <td>
                      One release build in the release registry promoted from{" "}
                      <code>stage</code> to <code>prod</code> and{" "}
                      <code>dr</code> (or digest-pinned)
                    </td>
                    <td>
                      Rebuilding separately for staging and production, or
                      mutable <code>:latest</code> tags
                    </td>
                    <td>
                      Guarantees production and DR run the exact image verified
                      in staging.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Production deploy gate</strong>
                    </td>
                    <td>
                      Protected environment, manual approval,{" "}
                      <code>resource_group</code>
                    </td>
                    <td>
                      Unserialized auto-deploy without approval or CODEOWNERS
                    </td>
                    <td>
                      Prevents concurrent rollouts and unreviewed pipeline
                      edits.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Resources &amp; JVM</strong>
                    </td>
                    <td>
                      Explicit JVM memory budget (or{" "}
                      <code>-XX:MaxRAMPercentage=75</code>), HPA{" "}
                      <code>minReplicas &gt;= 2</code> with stabilization
                      windows
                    </td>
                    <td>
                      Missing requests, default 25% JVM heap, single prod pod
                    </td>
                    <td>
                      Prevents <code>OOMKilled</code> loops and lets HPA and
                      drains keep traffic up.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Health probes</strong>
                    </td>
                    <td>
                      Startup + process-only liveness + dependency readiness
                    </td>
                    <td>Database checks inside liveness probe</td>
                    <td>
                      Prevents cascading pod restarts during brief downstream
                      blips.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Zero-downtime shutdown</strong>
                    </td>
                    <td>
                      <code>preStop: sleep 10</code>, graceful app drain,{" "}
                      <code>terminationGracePeriodSeconds: 45</code>, PDB
                    </td>
                    <td>
                      Immediate exit on <code>SIGTERM</code> with no PDB
                    </td>
                    <td>
                      Eliminates 502 errors during rolling updates and node
                      drains.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Secrets &amp; CI auth</strong>
                    </td>
                    <td>
                      Projected ServiceAccount token to Vault; CI{" "}
                      <code>id_tokens</code> (OIDC)
                    </td>
                    <td>
                      Plain Secrets in Git; long-lived static CI variables
                    </td>
                    <td>
                      Short-lived credentials scoped to one identity and
                      namespace.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Traffic &amp; routing</strong>
                    </td>
                    <td>
                      <code>ingress.enabled: false</code> in stage, prod, and
                      DR; API gateway only (Gateway API for new internal routes)
                    </td>
                    <td>
                      Direct external ingress in staging or prod; new setups on
                      retired Ingress NGINX
                    </td>
                    <td>
                      Enforces auth and rate plans on every external call in
                      staging and production.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Schema changes</strong>
                    </td>
                    <td>Expand-and-contract across releases</td>
                    <td>
                      Dropping or renaming columns in the same deploy as app
                      code
                    </td>
                    <td>
                      Keeps <code>helm rollback</code> safe while old and new
                      pods coexist.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ======================================================================
            10 PRODUCTION DELIVERY CHECKLIST
            ====================================================================== */}
          <section id="sec-10" className="section">
            <div className="section__head">
              <div className="section__num">10</div>
              <div>
                <h2>Production delivery checklist</h2>
                <p className="section__sub">
                  Verify these eight items before a service takes live
                  production traffic.
                </p>
              </div>
            </div>

            <div className="checklist-panel">
              <h3>Before go-live</h3>
              <ul className="checklist-panel__grid">
                <li>
                  <strong>
                    1. One release image across staging, prod, and DR
                  </strong>
                  Confirm <code>stage</code>, <code>prod</code>, and{" "}
                  <code>dr</code> pull the exact image built once by the release
                  pipeline in the release registry, with no rebuild between
                  staging sign-off and production.
                </li>
                <li>
                  <strong>
                    2. Pipeline templates governed and protected by CODEOWNERS
                  </strong>
                  Keep shared templates in one platform repository, require code
                  owner review on <code>.gitlab-ci.yml</code> and{" "}
                  <code>deployment/</code>, and protect <code>prod</code> and{" "}
                  <code>dr</code> environments.
                </li>
                <li>
                  <strong>
                    3. Container passes restricted Pod Security Standards
                  </strong>
                  Verify numeric <code>USER 10001</code>,{" "}
                  <code>runAsNonRoot: true</code>,{" "}
                  <code>allowPrivilegeEscalation: false</code>,{" "}
                  <code>capabilities.drop: [&quot;ALL&quot;]</code>, and{" "}
                  <code>readOnlyRootFilesystem: true</code> with a bounded{" "}
                  <code>/tmp</code> mount.
                </li>
                <li>
                  <strong>
                    4. Probes separated and zero-downtime shutdown wired
                  </strong>
                  Confirm liveness checks no external databases, readiness
                  protects traffic, <code>preStop</code> sleeps before{" "}
                  <code>SIGTERM</code>, and a <code>PodDisruptionBudget</code>{" "}
                  guards at least 2 production replicas.
                </li>
                <li>
                  <strong>
                    5. Zero static secrets in Git or CI/CD variables
                  </strong>
                  Verify pods authenticate to Vault via projected{" "}
                  <code>serviceAccountToken</code> in an environment-isolated
                  namespace, and CI jobs trade OIDC <code>id_tokens</code> for
                  short-lived credentials.
                </li>
                <li>
                  <strong>
                    6. Stage, prod, and DR reachable only via the API gateway
                  </strong>
                  Confirm <code>ingress.enabled: false</code> in{" "}
                  <code>stage</code>, <code>stage2</code>, <code>prod</code>,
                  and <code>dr</code> values files, and verify the gateway
                  backend points to the internal Service DNS name.
                </li>
                <li>
                  <strong>
                    7. Rollback tested against the live database schema
                  </strong>
                  Verify schema migrations use expand and contract so{" "}
                  <code>helm rollback</code> restores the prior version cleanly,
                  and DR receives the same digest in the same release window.
                </li>
                <li>
                  <strong>
                    8. Symptom-based alerts linked to docs/RUNBOOK.md
                  </strong>
                  Confirm 5xx error and latency alerts carry a <code>for:</code>{" "}
                  window and point to a tested runbook with startup log checks
                  and rollback steps.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          lead="Reliable delivery turns shipping software into a boring routine: verify every push fast, build one immutable image, declare cluster state, and keep every release reversible."
          basics={{
            goalsTitle: "What CI/CD guarantees",
            goals: [
              [
                "Fast feedback",
                "Broken code fails in minutes on the merge request, not after merge.",
              ],
              [
                "Immutability",
                "Production runs the exact container digest verified in staging.",
              ],
              [
                "Repeatability",
                "Cluster state comes from versioned charts and values, not manual edits.",
              ],
              [
                "Reversibility",
                "Any bad deploy rolls back cleanly without dropping requests or corrupting data.",
              ],
            ],
            ideasTitle: "The ideas behind it",
            ideas: [
              {
                icon: "pipeline",
                name: "Automated pipeline",
                text: "Every push runs the same build, tests, and scans before anyone reviews the diff.",
                but: "passing on a build runner does not prove the same bytes will run in production.",
              },
              {
                icon: "container",
                name: "Immutable image",
                text: "Build once in a multi-stage Dockerfile and address the output by its sha256 digest.",
                but: "the cluster still needs desired state, health checks, and environment config to run it.",
              },
              {
                icon: "cluster",
                name: "Declarative rollout",
                text: "Helm values or GitOps describe pods, probes, and limits so controllers replace pods gradually.",
                but: "a clean pod rollback still fails if a schema migration broke the older app.",
              },
              {
                icon: "rollback",
                name: "Reversible release",
                text: "Order platform prerequisites first, expand schemas before contracting, and keep DR in sync.",
                but: "teams still need symptom alerts and runbooks when dependencies fail at runtime.",
              },
            ],
          }}
          topicsTitle="How modern CI/CD works"
          topics={[
            {
              title: "Pipelines and shared templates",
              summary:
                "Prevent duplicate runs, parallelize with needs, and pin shared templates by tag.",
              points: [
                "Use workflow:rules and auto-cancel so stale runs stop when you push a fix.",
                "Use spec:inputs to toggle jobs cleanly and variables for runtime script values.",
              ],
            },
            {
              title: "Immutable container builds",
              summary:
                "Package once with minimal runtime, non-root UID, and clear registry boundaries.",
              points: [
                "Use shared multi-stage packaging, pin base digests, and run as numeric USER 10001.",
                "Separate the non-prod registry (dev, qa) from the release registry (stage, stage2, prod, dr) so staging and prod run the exact same release build.",
              ],
            },
            {
              title: "Promotion and GitOps",
              summary:
                "Separate environments by config and approval gates, never by image bytes.",
              points: [
                "Track every deploy with GitLab environments, resource_group locks, and protected approvals.",
                "Use push CI for simplicity or pull GitOps (Argo CD / Flux) for continuous drift correction.",
              ],
            },
            {
              title: "Kubernetes and Helm",
              summary:
                "Reconciliation loops drive every pod from helm upgrade to EndpointSlice.",
              points: [
                "Keep one shared chart and small base plus per-environment values files, avoiding list overrides.",
                "Remember that namespaces scope names, not network traffic or node isolation.",
              ],
            },
            {
              title: "Zero-downtime pods and rollouts",
              summary:
                "Combine honest probes, graceful shutdown, and PodDisruptionBudgets.",
              points: [
                "Keep downstream databases out of liveness probes to avoid cluster-wide restart cascades.",
                "Add a 10-second preStop sleep before SIGTERM so routing updates finish before the app drains.",
              ],
            },
            {
              title: "Secrets, traffic, and operations",
              summary:
                "Authenticate with short-lived tokens, gate production traffic, and triage by control loop.",
              points: [
                "Use projected ServiceAccount tokens for Vault and OIDC id_tokens for CI jobs.",
                "Order releases platform -> config -> apps -> DR, and pair expand-and-contract with runbooks.",
              ],
            },
          ]}
          changes={[
            {
              job: "Release artifact promotion",
              before: "Separate manual builds for staging, prod, and DR",
              now: "One release build shared by stage, prod, and DR",
              why: "Staging and production run the exact same image from the release registry.",
            },
            {
              job: "Applying manifests",
              before: "Manual SSH or ad-hoc kubectl apply",
              now: "Versioned Helm charts or GitOps (Argo CD / Flux)",
              why: "Every change is reviewed, auditable, and repeatable.",
            },
            {
              job: "Pipeline credentials",
              before: "Static long-lived API tokens in CI variables",
              now: "Short-lived OIDC id_tokens",
              why: "Tokens expire in minutes and bind to a single repo and branch.",
            },
            {
              job: "Pod secrets",
              before: "Base64 Secrets in Git or static Vault tokens",
              now: "Projected ServiceAccount token to Vault",
              why: "No long-lived secret sits in Git or on disk.",
            },
            {
              job: "Cluster HTTP routing",
              before: "Community Ingress NGINX with regex annotations",
              now: "Gateway API HTTPRoute + production API gateway",
              why: "Ingress NGINX retired in March 2026; Gateway API is the Kubernetes standard.",
            },
            {
              job: "Database schema changes",
              before: "Big-bang rename or drop during maintenance window",
              now: "Expand and contract across releases",
              why: "Old and new pods coexist safely and rollback stays viable.",
            },
          ]}
          compare={{
            title: "Comparing rollout strategies",
            head: [
              "Strategy",
              "How it shifts traffic",
              "Extra compute",
              "Zero downtime",
              "Needs traffic split",
              "Rollback speed",
            ],
            rows: [
              [
                "Rolling update",
                "Replaces pods in small batches",
                "1 surge pod",
                "Yes (with preStop)",
                "No",
                "Minutes (Helm rollback)",
              ],
              [
                "Canary",
                "Sends 1% to 10% to new version first",
                "Small canary fleet",
                "Yes",
                "Yes",
                "Seconds (weight to 0%)",
              ],
              [
                "Blue-green",
                "Switches router between two full fleets",
                "2x full fleet",
                "Yes",
                "Yes",
                "Seconds (flip router)",
              ],
              [
                "Feature flag",
                "Ships dark, toggles at runtime",
                "None",
                "Yes",
                "No",
                "Instant (toggle off)",
              ],
            ],
          }}
          lists={[
            {
              title: "Debug a stuck deploy, in order",
              ordered: true,
              rows: [
                ["rollout status", "Confirm whether the Deployment stalled."],
                ["get pods", "Read Pending, CrashLoop, or 0/1 Ready state."],
                ["describe pod", "Read Events at the bottom for root cause."],
                ["logs --previous", "Inspect the crashing container's exit."],
                [
                  "get endpointslices",
                  "Verify ready IPs registered on Service.",
                ],
              ],
            },
            {
              title: "Easy to mix up",
              rows: [
                [
                  "Cache vs. artifacts",
                  "Cache speeds future runs; artifacts pass outputs within one run.",
                ],
                [
                  "Tag vs. digest",
                  "Tags are mutable labels; sha256 digests identify exact bytes.",
                ],
                [
                  "Request vs. limit",
                  "Requests drive scheduling and HPA; limits cap runtime use.",
                ],
                [
                  "Liveness vs. readiness",
                  "Liveness restarts the container; readiness removes it from traffic.",
                ],
              ],
            },
            {
              title: "Words you will meet",
              rows: [
                [
                  "Digest",
                  "Immutable sha256 hash of a container image manifest.",
                ],
                [
                  "EndpointSlice",
                  "List of ready pod IPs backing a Kubernetes Service.",
                ],
                [
                  "PDB",
                  "PodDisruptionBudget capping simultaneous voluntary evictions.",
                ],
                [
                  "RTO / RPO",
                  "Maximum acceptable downtime / data loss during failover.",
                ],
              ],
            },
          ]}
          never={[
            "Deploy mutable tags like :latest or rebuild between staging and prod",
            "Check an external database inside a Kubernetes liveness probe",
            "Commit plain Kubernetes Secrets or static tokens to Git",
            "Drop or rename a live database column in the same deploy as app code",
          ]}
          takeaway="Good CI/CD removes heroics from release day. Build one minimal image by digest, promote it through declarative environments with honest health checks and graceful shutdown, and keep every schema and release step reversible."
        />
      </main>
    </>
  );
}
