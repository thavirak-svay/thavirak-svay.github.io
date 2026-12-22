import Link from "next/link";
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
import { CI_CD_ROADMAP } from "./roadmap";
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

const { Hero, Section, Card } = handbookParts("ci-cd");

export function CiCdHandbook() {
  return (
    <>
      <Hero>
        A guide for engineers who ship services to Kubernetes. It covers
        continuous integration, immutable images, promotion, Helm, zero-downtime
        rollouts, secrets, and database migrations. The examples use GitLab CI,
        Helm, Vault, and Spring Boot.
      </Hero>

      <main>
        <TopicRoadmap
          lead="Follow the line from a commit to production. Each box opens the section that explains it."
          stages={CI_CD_ROADMAP}
        />
        <div className="container">
          <Section
            id="sec-1"
            lead="Continuous integration (CI) builds and tests every push. Continuous delivery (CD) keeps every passing build ready to deploy."
          >
            <MentalModel
              title={"Every push runs the same pipeline"}
              topic={"Merge request"}
              note={"automated checks run before human review"}
              root={[
                "git push",
                "starts one pipeline and cancels the older run on the same branch",
              ]}
              parts={[
                ["Fast checks", "compile, unit tests, lint, and helm template"],
                [
                  "Security scans",
                  "secret detection and static analysis (SAST)",
                ],
                [
                  "Shared templates",
                  "job definitions live once, pinned by version tag",
                ],
              ]}
              rule={
                "Run fast, repeatable checks on every merge request, and version pipeline templates like application code."
              }
              hook={"Run once, cancel stale runs, fail in minutes."}
              plain={
                "When a pipeline is slow or flaky, people start to ignore its results."
              }
            />
            <Card id="sec-1-1">
              <p>
                The examples in this handbook follow one Spring Boot service,{" "}
                <code>catalog-api</code>, in GitLab CI and Kubernetes.
              </p>
              <h4>Prevent duplicate pipelines</h4>
              <p>
                GitLab can start two pipelines for the same commit, one for the
                branch and one for the merge request. That doubles the wait and
                gives two results. These rules keep only one:
              </p>
              <Code>{`workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_TAG
    - if: $CI_COMMIT_BRANCH && $CI_OPEN_MERGE_REQUESTS
      when: never
    - if: $CI_COMMIT_BRANCH`}</Code>
              <p>
                Keep the tag line if you release from tags. A tag pipeline has
                no <code>CI_COMMIT_BRANCH</code>, so without that line no rule
                matches and pushing a tag starts nothing.
              </p>
              <p>
                Set <code>interruptible: true</code> on build and test jobs, so
                that a new push cancels the old run. Never set it on a deploy
                job. A deploy that stops halfway can leave the cluster with a
                half-finished release.
              </p>
              <h4>Run jobs in parallel with needs</h4>
              <p>
                By default, a stage waits for every job in the stage before it.
                With <code>needs</code>, the pipeline becomes a directed acyclic
                graph (DAG). A job starts as soon as the jobs that it depends on
                are done.
              </p>
              <Figure caption="Figure 1.1. The same jobs finish sooner when the image build does not wait for the integration tests.">
                <PipelineDag />
              </Figure>
              <Warning title="needs also decides which files a job gets">
                A job that uses <code>needs</code>{" "}
                <a href="https://docs.gitlab.com/ci/yaml/#needs">
                  downloads artifacts only from the jobs it lists
                </a>
                . If a deploy job lists only the staging deploy, the image
                digest from the build job is empty. List the build job too.
              </Warning>
              <h4>Cache vs. artifacts</h4>
              <ul>
                {" "}
                <li>
                  {" "}
                  <strong>Cache.</strong> Speeds up downloads between pipelines.
                  It can be empty at any time, so a job must pass without it.
                </li>
                <li>
                  <strong>Artifacts.</strong> Pass files to later jobs in the
                  same pipeline. Use them for anything that a later job needs.
                </li>
                <li>
                  <strong>Test reports.</strong> Upload them with{" "}
                  <code>when: always</code>. By default, GitLab keeps artifacts
                  only from jobs that pass, so the failed report is the one you
                  lose.
                </li>
              </ul>
              <p>
                Aim for under 10 minutes on a merge request: compile, unit
                tests, lint, <code>helm template</code>, and secret detection.
                Run long end-to-end tests after the merge. Quarantine a flaky
                test: move it out of the required set on the day you find it,
                and give it an owner.
              </p>
            </Card>
            <Card id="sec-1-2">
              <p>
                When 30 services copy the same YAML, one security fix needs 30
                merge requests. Keep the jobs in one repository and include them
                at a fixed version:
              </p>
              <Code>{`stages: [build, package, test, deploy, verify]

include:
  - project: infra/ci-templates
    ref: v4.2.0
    file:
      - rules/workflow.yml
      - templates/build.yml
      - templates/docker.yml
  - project: infra/ci-templates
    ref: v4.2.0
    file: templates/deploy.yml
    inputs:
      app_zone: app
      sync_gateway: true`}</Code>
              <Table
                head={[
                  "How you share",
                  "What happens when the template changes",
                ]}
                rows={[
                  [
                    "Copy the YAML",
                    "Nothing. Copies drift apart, and quiet services miss fixes.",
                  ],
                  [
                    "Include from main",
                    "Every service gets it on its next run. One mistake stops all of them.",
                  ],
                  [
                    "Include at a version tag",
                    "Each service updates in its own merge request, and that pipeline tests the change.",
                  ],
                  [
                    "CI/CD components",
                    <>
                      The same, with a catalog and typed inputs. Avoid{" "}
                      <code>~latest</code>, which acts like main.
                    </>,
                  ],
                ]}
              />
              <p>
                Use <code>inputs</code> for choices that change the shape of the
                pipeline, because GitLab reads them before it creates any job.
                Use variables for values that a script reads. Give every input a
                default, or pipelines that nobody starts by hand cannot be
                created.
              </p>
              <p>
                A fixed version also needs a reminder. Have a bot open the
                update merge requests, or most services will stay on the old
                one.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-2"
            lead="Build once per release. Package only the runtime, pin the image by its digest, and scan the exact bytes that you plan to run."
          >
            <MentalModel
              title={"Build once, address by digest"}
              topic={"Artifact lifecycle"}
              note={"one release commit produces one immutable image"}
              root={[
                "Source commit",
                "compiled inside a builder stage that is thrown away",
              ]}
              parts={[
                [
                  "Minimal runtime image",
                  "only the JRE and the JAR, running as numeric UID 10001",
                ],
                [
                  "sha256 digest",
                  "a content hash that cannot be moved to another image",
                ],
                [
                  "Scans and provenance",
                  "OS packages, libraries, SBOM, and signature",
                ],
              ]}
              rule={"Tags are for people. Digests are for deployments."}
              hook={"Build once, scan the artifact, deploy the digest."}
              plain={
                "Rebuilding the same commit can produce a different image, because base images and dependencies change."
              }
            />
            <Card id="sec-2-1">
              <p>
                A <strong>multi-stage build</strong> compiles in one stage and
                copies only the result into the next. The final image is smaller
                and has less to attack.
              </p>
              <Code>{`FROM eclipse-temurin:21-jdk@sha256:<jdk digest> AS build
WORKDIR /src
COPY gradlew settings.gradle.kts build.gradle.kts gradle.properties ./
COPY gradle ./gradle
RUN ./gradlew dependencies --no-daemon
COPY src ./src
RUN ./gradlew bootJar --no-daemon

FROM eclipse-temurin:21-jre@sha256:<jre digest>
WORKDIR /app
COPY --from=build /src/build/libs/catalog-api.jar app.jar
USER 10001
ENTRYPOINT ["java", "-jar", "app.jar"]`}</Code>
              <ul>
                <li>
                  <strong>Multi-stage.</strong> The JDK, Gradle, and source code
                  stay in the first one.
                </li>
                <li>
                  <strong>Layer caching.</strong> Copy the build files before{" "}
                  <code>src</code>. A code change then reuses the downloaded
                  dependencies.
                </li>
                <li>
                  <strong>Non-root, numeric UID.</strong> With{" "}
                  <code>runAsNonRoot: true</code>, Kubernetes cannot tell
                  whether a user name is root. It refuses to start the container
                  unless the user is a number.
                </li>
                <li>
                  <strong>
                    <code>.dockerignore</code>.
                  </strong>{" "}
                  List <code>.git</code>, <code>build</code>, and local secret
                  files. A secret that was copied into a layer stays in the
                  image even if a later line deletes it.
                </li>
              </ul>
              <p>
                A fixed base digest makes builds repeatable, but it also freezes
                old security bugs. Let a bot propose new digests every week.
              </p>
            </Card>
            <Card id="sec-2-2">
              <p>
                Anyone who can push to the registry can move a tag to another
                image. A tag is <strong>mutable</strong>. A digest is a hash of
                the image itself, so it is <strong>immutable</strong> and always
                means the same bytes. Use the tag for people and the digest for
                deploys. Save it when you push:
              </p>
              <Code>{`build-image:
  stage: package
  script:
    - echo "$CI_REGISTRY_PASSWORD" | docker login "$CI_REGISTRY" -u "$CI_REGISTRY_USER" --password-stdin
    - docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA" .
    - docker push "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA"
    - REF=$(docker inspect --format '{{index .RepoDigests 0}}' "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA")
    - echo "IMAGE_DIGEST=\${REF#*@}" >> build.env
  artifacts:
    reports:
      dotenv: build.env`}</Code>
              <p>
                Do not rebuild for production. A new base image or dependency
                can arrive between the two builds, and production then runs
                something that staging never tested. If the registries are
                separate, copy the image with a tool such as{" "}
                <code>crane copy</code>. The digest stays the same.
              </p>
              <h4>How to check it</h4>
              <p>
                Compare the digest in staging with the one in production after a
                release. They must be equal:
              </p>
              <Code>{`kubectl get pods -n prod-app -l app.kubernetes.io/name=catalog-api \\
  -o jsonpath='{.items[*].status.containerStatuses[0].imageID}'`}</Code>
            </Card>
            <Card id="sec-2-3">
              <Table
                head={[
                  "Scan",
                  "What it reads",
                  "When to run it",
                  "GitLab tier",
                ]}
                rows={[
                  [
                    "Secret detection",
                    "Commits",
                    "Every push. Replace a leaked secret, even if you delete the commit.",
                    "All",
                  ],
                  [
                    "Static analysis (SAST)",
                    "Source code",
                    "Every merge request.",
                    "All",
                  ],
                  [
                    "Container scanning",
                    "Packages in the image",
                    "Every image, and again every day for images that are running.",
                    "All",
                  ],
                  [
                    "Dependency scanning",
                    "Libraries",
                    "Every merge request that changes them.",
                    "Ultimate",
                  ],
                  [
                    "Dynamic analysis (DAST)",
                    "The running API",
                    "After a deploy to QA or staging. Never against production.",
                    "Ultimate",
                  ],
                ]}
              />
              <p>
                Block a merge only on new findings that are serious and have a
                fix. If the pipeline blocks on everything, people will turn the
                scan off.
              </p>
              <p>
                For a stronger <strong>supply chain</strong>, attach a software
                bill of materials (SBOM) in CycloneDX or SPDX format, and sign
                the digest with Cosign. The signature only helps if an admission
                controller refuses unsigned images, so set up both sides.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-3"
            lead="Environments differ in configuration and access, never in the image. Decide how branches map to environments, and whether CI pushes or the cluster pulls."
          >
            <MentalModel
              title={"Promote the digest, gate production"}
              topic={"Promotion path"}
              note={"the same bytes move across trust boundaries"}
              root={[
                "Release branch image",
                "built once into the release registry from release/* or hotfix/*",
              ]}
              parts={[
                [
                  "Dev and QA",
                  "test builds from feature/* and develop, in the non-production registry",
                ],
                [
                  "Staging",
                  "tests the release candidate from the release registry",
                ],
                [
                  "Production and DR",
                  "the same image, behind an approval and a resource group",
                ],
              ]}
              rule={
                "Code reaches production only through a tracked pipeline with an explicit approval."
              }
              hook={"Same digest everywhere. Only values and approvals change."}
              plain={
                "Release branches and trunk-based development both work. Keep the image immutable either way."
              }
            />
            <Card id="sec-3-1">
              <Figure caption="Figure 3.1. Dev and QA run their own builds. Staging, production, and disaster recovery (DR) run the image that the release branch built.">
                <BranchFlow />
              </Figure>
              <Table
                head={[
                  "Environment",
                  "Comes from",
                  "How it deploys",
                  "Purpose",
                ]}
                rows={[
                  [
                    "dev",
                    <code key="b">feature/*</code>,
                    "By hand, so one push does not replace a teammate's test.",
                    "Try a change.",
                  ],
                  [
                    "qa",
                    <code key="b">develop</code>,
                    "On every merge.",
                    "Test features together.",
                  ],
                  [
                    "staging",
                    <code key="b">release/*</code>,
                    "On every push to the branch.",
                    "Test the release image with settings close to production.",
                  ],
                  [
                    "prod",
                    <span key="b">
                      <code>release/*</code> or <code>hotfix/*</code>
                    </span>,
                    "By hand, after approval.",
                    "Serve users.",
                  ],
                  [
                    "dr",
                    "The same branch as prod",
                    "In the same release window as prod.",
                    "Take over if the main site fails.",
                  ],
                ]}
              />
              <p>
                After a release, merge the branch back into <code>main</code>{" "}
                and <code>develop</code>. Merge a hotfix into every open release
                branch as well. If you forget, the next release brings the bug
                back.
              </p>
              <h4>When to use trunk-based development instead</h4>
              <p>
                Everyone merges small changes into <code>main</code>, and a tag
                promotes an image that is already built. There is less merging
                and feedback is faster. It needs good automated tests, and
                feature flags to hide unfinished work. If you test a release by
                hand for several days, a release branch fits better.
              </p>
            </Card>
            <Card id="sec-3-2">
              <p>
                The <code>environment</code> keyword makes this a tracked
                deployment. GitLab records which commit runs where and offers a
                rollback button.
              </p>
              <Code>{`deploy-production:
  stage: deploy
  environment:
    name: production
    deployment_tier: production
  resource_group: production
  needs:
    - job: build-image
      artifacts: true
    - job: deploy-staging
      optional: true
  rules:
    - if: $CI_COMMIT_BRANCH =~ /^(release|hotfix)\\//
      when: manual
  script:
    - test -n "$IMAGE_DIGEST"
    - >-
      helm upgrade --install catalog-api infra/app-chart
      --version 3.1.0
      --namespace prod-app
      -f k8s/base/values.yaml
      -f k8s/prod/values.yaml
      --set container.image.digest="$IMAGE_DIGEST"
      --rollback-on-failure
      --timeout 10m`}</Code>
              <ul>
                <li>
                  <strong>
                    <code>build-image</code> in <code>needs</code>.
                  </strong>{" "}
                  Brings in <code>IMAGE_DIGEST</code>. The <code>test</code>{" "}
                  line stops the job if it is empty.
                </li>
                <li>
                  <strong>
                    <code>optional: true</code>.
                  </strong>{" "}
                  Lets a hotfix pipeline run without a staging job.
                </li>
                <li>
                  <strong>
                    <code>resource_group</code>.
                  </strong>{" "}
                  Runs one production deploy at a time. Also turn on{" "}
                  <a href="https://docs.gitlab.com/ci/environments/deployment_safety/">
                    Prevent outdated deployment jobs
                  </a>
                  , so an old pipeline cannot replace a newer release.
                </li>
                <li>
                  <strong>
                    <code>--rollback-on-failure</code>.
                  </strong>{" "}
                  Goes back if the pods do not become ready. This is the Helm 4
                  name. In Helm 3 it is <code>--atomic</code>.
                </li>
              </ul>
              <p>
                On GitLab Premium or Ultimate, make <code>production</code> a
                protected environment with required approvals. Add code owners
                for <code>.gitlab-ci.yml</code> and <code>k8s/</code>. Without
                them, anyone who can edit the pipeline can remove the approval.
              </p>
            </Card>
            <Card id="sec-3-3">
              <p>
                In the <strong>push</strong> model, CI runs Helm against the
                cluster. In the <strong>pull</strong> model, called{" "}
                <strong>GitOps</strong>, a controller in the cluster applies
                what is in Git.
              </p>
              <Table
                head={[
                  "Topic",
                  "Push from CI (Helm)",
                  "Pull with GitOps (Argo CD, Flux)",
                ]}
                rows={[
                  [
                    "How a change arrives",
                    "The runner calls the cluster.",
                    "The pipeline commits the digest. Argo CD or Flux applies it.",
                  ],
                  [
                    "Cluster access",
                    "The pipeline needs it.",
                    "It stays inside the cluster.",
                  ],
                  [
                    "Drift (manual changes)",
                    "Stay until the next deploy.",
                    "Are found, and undone if you turn that on.",
                  ],
                  [
                    "Rollback",
                    <>
                      <code>helm rollback</code> or run the old job again.
                    </>,
                    "Revert the commit.",
                  ],
                  [
                    "Good fit",
                    "A few clusters and a small team.",
                    "Many clusters or strict audit rules.",
                  ],
                ]}
              />
              <p>
                Pick one per environment. If a pipeline runs{" "}
                <code>helm upgrade</code> on something that a controller also
                manages, the controller undoes the change.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-4"
            lead="You declare the desired state through Helm. Independent control loops in Kubernetes then move the cluster toward it."
          >
            <MentalModel
              title={"Declare desired state, vary only values"}
              topic={"Kubernetes reconciliation"}
              note={"each controller closes one gap"}
              root={[
                "Shared chart + layered values",
                "rendered into Kubernetes manifests",
              ]}
              parts={[
                [
                  "API server and etcd",
                  "store the desired state and let others watch it",
                ],
                [
                  "Controllers and scheduler",
                  "create ReplicaSets and pods, then assign nodes",
                ],
                [
                  "kubelet and EndpointSlice",
                  "start the container, run probes, and route traffic",
                ],
              ]}
              rule={
                "Keep one shared chart for every service. Put only the differences between environments in small values files."
              }
              hook={"Deploy stuck? Find the controller that stopped."}
              plain={
                "No component calls the next one. Each one watches the API server and fixes the gap that it is responsible for."
              }
            />
            <Card id="sec-4-1">
              <Figure caption="Figure 4.1. Eight steps from helm upgrade to live traffic. Each one watches the API server and does its own part.">
                <DeployChain />
              </Figure>
              <ol>
                <li>
                  Helm renders the chart and sends the manifests to the API
                  server, which stores them in <code>etcd</code>.
                </li>
                <li>
                  The Deployment controller sees a new pod template and creates
                  a ReplicaSet.
                </li>
                <li>
                  The ReplicaSet controller creates pods until the count is
                  right.
                </li>
                <li>
                  The scheduler assigns each pod to a node with enough free CPU
                  and memory. It looks at requests, not at current use.
                </li>
                <li>
                  The kubelet pulls the image, starts the container, and runs
                  the probes.
                </li>
                <li>
                  When readiness passes, the EndpointSlice controller adds the
                  pod to the Service. Traffic starts.
                </li>
              </ol>
              <p>
                This is why <code>helm upgrade</code> can succeed while no new
                pod starts. Without a wait option, Helm finishes when the API
                server accepts the files. Everything after that happens later.
                Chapter 8 uses this chain to find where a deploy stopped.
              </p>
              <h4>What a namespace does not protect</h4>
              <ul>
                <li>
                  <strong>Network.</strong> Pods in other namespaces can call
                  yours until a NetworkPolicy blocks them. The network plugin
                  must support policies, or they do nothing.
                </li>
                <li>
                  <strong>Secrets.</strong> Anyone who can create a pod in a
                  namespace{" "}
                  <a href="https://kubernetes.io/docs/concepts/configuration/secret/">
                    can read every Secret in it
                  </a>
                  .
                </li>
                <li>
                  <strong>Nodes.</strong> Workloads share machines unless you
                  separate them with taints or node selectors.
                </li>
              </ul>
            </Card>
            <Card id="sec-4-2">
              <p>
                Publish one versioned chart for all services. Each service keeps
                a base values file and a short file per environment. Helm merges
                them, and the last <code>-f</code> file wins:
              </p>
              <Code>{`k8s/
  base/values.yaml      labels, probes, security settings, port
  dev/values.yaml       test registry, internal route on
  qa/values.yaml        test registry, internal route on
  staging/values.yaml   release registry, internal route off
  prod/values.yaml      release registry, internal route off, 2 or more pods
  dr/values.yaml        same as prod, with its own Vault namespace`}</Code>
              <Warning title="Helm replaces lists, it does not merge them">
                If <code>base/values.yaml</code> has five environment variables
                in a list and <code>prod/values.yaml</code> adds one, production
                gets only that one. Design the chart to take maps instead, such
                as <code>env.LOG_LEVEL: info</code>.
              </Warning>
              <p>
                Run <code>helm template</code> for every environment in the
                merge request, and show the difference from the target branch.
                Reviewers then see the final YAML, including a list that just
                lost four items.
              </p>
              <Table
                head={["Command", "What it tells you"]}
                rows={[
                  [
                    <code key="c">helm history catalog-api -n prod-app</code>,
                    "Which releases ran, when, and whether they worked.",
                  ],
                  [
                    <code key="c">
                      helm get values catalog-api -n prod-app --revision 7
                    </code>,
                    "The exact settings of an old release.",
                  ],
                  [
                    <code key="c">
                      helm rollback catalog-api 7 -n prod-app
                    </code>,
                    "Goes back to release 7. It does not undo database changes.",
                  ],
                ]}
              />
              <p>
                If you want plain YAML without templates, Kustomize does the
                same job with a base folder and patches. Helm fits better when
                one team publishes a chart for many others.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-5"
            lead="A safe deploy replaces pods while users send requests. It needs correct resource sizes, probes with one job each, and a graceful shutdown."
          >
            <MentalModel
              title={"Three probes check every pod"}
              topic={"Probes"}
              note={"the kubelet calls your health endpoints"}
              root={[
                "Pod starts",
                "the process needs time to boot before it can answer",
              ]}
              parts={[
                [
                  "Startup",
                  "Has it booted? Holds back the other two probes until it passes.",
                ],
                [
                  "Liveness",
                  "Is the process stuck? Failure restarts the container.",
                ],
                [
                  "Readiness",
                  "Can it serve requests? Failure removes the pod from the Service.",
                ],
              ]}
              rule={
                "Liveness checks only the process itself. A dependency belongs in readiness, and only if the pod cannot serve any request without it."
              }
              hook={"Startup waits, liveness restarts, readiness reroutes."}
              plain={
                "A database check inside liveness turns a short database problem into a restart of every pod at once."
              }
            />
            <Card id="sec-5-1">
              <p>
                The scheduler places pods by their <strong>requests</strong>,
                not by what they use. <strong>Limits</strong> act at run time,
                and the two kinds act differently. A container over its memory
                limit is killed (<code>OOMKilled</code>). A container over its
                CPU limit is throttled, so it only gets slower.
              </p>
              <ul>
                <li>
                  <strong>Memory.</strong> Set the limit equal to the request,
                  so the pod keeps the memory that it was promised.
                </li>
                <li>
                  <strong>CPU.</strong> Always set a request. Many teams set no
                  limit, because throttling slows startup and garbage
                  collection.
                </li>
                <li>
                  <strong>Heap.</strong> Java uses{" "}
                  <a href="https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html">
                    25% of the container&apos;s memory by default
                  </a>
                  . Start with <code>-XX:MaxRAMPercentage=75</code>. The rest is
                  for threads, class data, and network buffers.
                </li>
              </ul>
              <p>
                75% is too much for small containers. With 512 MB, only 128 MB
                is left for everything outside the heap, and the container can
                be killed while the heap still looks fine. Give it more memory
                or lower the percentage.
              </p>
              <p>
                A <strong>HorizontalPodAutoscaler (HPA)</strong> on CPU also
                depends on requests, because it compares use with the request.
                Set <code>minReplicas</code> to at least 2 in production. Slow
                the scale-down with a stabilization window, or the number of
                pods jumps up and down with every burst.
              </p>
            </Card>
            <Card id="sec-5-2">
              <Table
                head={["Probe", "Question", "If it fails", "Starting value"]}
                rows={[
                  [
                    "Startup",
                    "Has the app finished starting?",
                    "The container restarts.",
                    "Every 10 seconds, up to 30 times.",
                  ],
                  [
                    "Liveness",
                    "Is the process stuck?",
                    "The container restarts.",
                    <>
                      Every 10 seconds, 3 failures.{" "}
                      <code>/actuator/health/liveness</code>
                    </>,
                  ],
                  [
                    "Readiness",
                    "Can this pod take requests?",
                    "The pod gets no traffic, but keeps running.",
                    <>
                      Every 5 seconds, 3 failures.{" "}
                      <code>/actuator/health/readiness</code>
                    </>,
                  ],
                ]}
              />
              <Warning title="Never check the database in the liveness probe">
                When the database is slow for a minute, Kubernetes restarts
                every pod at once. They all reconnect at the same moment, and
                the database gets worse.
              </Warning>
              <p>
                Be careful with shared dependencies in readiness too. If every
                pod checks the same database, a short problem removes all of
                them, and users get 503 instead of a partial answer. Check a
                dependency there only when the pod can do nothing useful without
                it.
              </p>
            </Card>
            <Card id="sec-5-3">
              <p>
                In a rolling update, a new pod must be ready before an old one
                stops. <code>maxSurge</code> limits the extra pods, and{" "}
                <code>maxUnavailable</code> limits the missing ones. Both
                default to 25%. With two pods, that means one extra pod and
                never fewer than two.
              </p>
              <Figure caption="Figure 5.1. Two pods during an update. Capacity never drops below two ready pods.">
                <RollingUpdate />
              </Figure>
              <p>
                Users can still see errors when the old pod stops. Kubernetes
                removes the pod from the EndpointSlice and starts its shutdown
                at the same time. For a few seconds, some nodes still send
                requests to a pod that is already closing. A{" "}
                <code>preStop</code> hook delays <code>SIGTERM</code> for a few
                seconds, which gives them time to stop.
              </p>
              <Figure caption="Figure 5.2. The short sleep keeps the pod answering until the rest of the cluster stops sending it traffic.">
                <GracefulShutdown />
              </Figure>
              <Code>{`spec:
  terminationGracePeriodSeconds: 45
  containers:
    - name: catalog-api
      lifecycle:
        preStop:
          sleep:
            seconds: 10`}</Code>
              <p>
                The built-in <code>sleep</code> is on by default since
                Kubernetes 1.30 and works in images without a shell. On older
                clusters, use <code>exec</code> with a <code>sleep</code>{" "}
                command.
              </p>
              <p>
                The grace period must be longer than the sleep and the
                application&apos;s own shutdown together. Spring Boot waits up
                to 30 seconds, so 10 plus 30 fits in 45. Graceful shutdown{" "}
                <a href="https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html">
                  is on by default in current versions
                </a>
                . Before 3.4, set <code>server.shutdown=graceful</code>.
              </p>
              <p>
                Add a <strong>PodDisruptionBudget (PDB)</strong> with{" "}
                <code>maxUnavailable: 1</code>, so that a node upgrade cannot
                remove all pods at once. Do not use <code>minAvailable: 1</code>{" "}
                with a single pod. The node can then never be drained.
              </p>
              <h4>How to check it</h4>
              <p>
                Send steady traffic to staging and run{" "}
                <code>kubectl rollout restart</code>. Count the failed requests.
                The answer should be zero.
              </p>
              <p>
                A rollout that never becomes ready is marked failed after 10
                minutes (<code>progressDeadlineSeconds</code>). Kubernetes does
                not roll back on its own. The old pods keep serving until Helm
                or a person does it.
              </p>
            </Card>
            <Card id="sec-5-4">
              <Table
                head={[
                  "Strategy",
                  "How traffic moves",
                  "Rollback",
                  "Trade-off",
                ]}
                rows={[
                  [
                    "Rolling update",
                    "Pods are replaced step by step behind one Service.",
                    <>
                      <code>helm rollback</code>, which is another rolling
                      update
                    </>,
                    "Built in. Both versions run at the same time.",
                  ],
                  [
                    "Canary",
                    "The new version gets a small share first, such as 5%.",
                    "Set its share back to 0%.",
                    "Needs traffic splitting and good metrics.",
                  ],
                  [
                    "Blue-green",
                    "Two full sets run, and the router switches at once.",
                    "Switch the router back.",
                    "Needs twice the capacity during the release.",
                  ],
                  [
                    "Feature flag",
                    "The code is deployed but off, then turned on for some users.",
                    "Turn the flag off. No deploy is needed.",
                    "Old flags must be removed.",
                  ],
                ]}
              />
              <p>
                Every strategy assumes that the previous version still works
                with the current database schema. Section 7.2 shows how to keep
                that true.
              </p>
            </Card>
            <Card id="sec-5-5">
              <p>
                Kubernetes defines three <strong>Pod Security Standards</strong>
                : privileged, baseline, and restricted.
              </p>
              <p>
                Put these container settings in the base values, so that no
                service has to remember them. All except the last are part of
                the Kubernetes{" "}
                <a href="https://kubernetes.io/docs/concepts/security/pod-security-standards/">
                  restricted profile
                </a>
                .
              </p>
              <Code>{`securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]
  seccompProfile:
    type: RuntimeDefault
  readOnlyRootFilesystem: true`}</Code>
              <p>
                With a read-only file system, Java still needs a place for
                temporary files. Mount an <code>emptyDir</code> with a size
                limit at <code>/tmp</code>. To enforce the profile, label the
                namespace with{" "}
                <code>pod-security.kubernetes.io/enforce: restricted</code>. Use{" "}
                <code>warn</code> first and fix what it reports.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-6"
            lead="Keep settings out of the image and secrets out of Git. Give outside callers one controlled entry point."
          >
            <MentalModel
              title={"Three sources, three kinds of value"}
              topic={"Pod startup"}
              note={"where a service loads its runtime values"}
              root={[
                "catalog-api pod",
                "loads settings and proves its identity before it passes readiness",
              ]}
              parts={[
                [
                  "ConfigMap or Config Server",
                  "settings that are not secret, one set per environment",
                ],
                [
                  "Vault",
                  "passwords, tokens, and keys, one namespace per environment",
                ],
                [
                  "Mounted secret file",
                  "certificates and keystores that a client library reads from disk",
                ],
              ]}
              rule={
                "The Twelve-Factor test: you could publish the repository today without leaking a credential."
              }
              hook={
                "The profile picks the config. The Vault namespace picks the secrets."
              }
              plain={
                "Kubernetes Secrets are encoded with Base64, not encrypted. A Secret committed to Git is a leaked password."
              }
            />
            <Card id="sec-6-1">
              <p>
                The same image runs everywhere, so everything that differs comes
                from outside it.
              </p>
              <Table
                head={[
                  "Source",
                  "How a change reaches the pod",
                  "Keep in mind",
                ]}
                rows={[
                  [
                    "ConfigMap as environment variables",
                    <>
                      Only after a restart, such as{" "}
                      <code>kubectl rollout restart</code>
                    </>,
                    "Restart as part of the deploy, or old and new values run side by side.",
                  ],
                  [
                    "ConfigMap as mounted files",
                    "On its own, after a short delay",
                    <>
                      A file mounted with <code>subPath</code> never updates.
                    </>,
                  ],
                  [
                    "Spring Cloud Config Server",
                    <>
                      At startup, by <code>SPRING_PROFILES_ACTIVE</code>
                    </>,
                    "Publish new keys before you deploy the service that reads them.",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-6-2">
              <p>
                Do not put a static Vault token in the image or the Helm values.
                Mount a <strong>projected ServiceAccount token</strong> instead.
                The pod uses it to prove who it is, and Vault checks it with the
                Kubernetes <code>TokenReview</code> API.
              </p>
              <Figure caption="Figure 6.1. Vault asks Kubernetes whether the pod's token is real, then returns a token for that app only.">
                <VaultLogin />
              </Figure>
              <Code>{`volumes:
  - name: vault-token
    projected:
      sources:
        - serviceAccountToken:
            path: vault-token
            audience: https://vault.example.internal
            expirationSeconds: 3600`}</Code>
              <p>
                Limit each Vault role to one service account, one namespace, and
                this audience. Kubernetes replaces the token file{" "}
                <a href="https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/">
                  when 80% of its lifetime has passed
                </a>
                . Read the file again before each login. An app that keeps the
                first token works in every short test and fails later.
              </p>
              <Table
                head={["Other options", "Good", "Keep in mind"]}
                rows={[
                  [
                    "Vault Agent",
                    "The app reads a file and knows nothing about Vault.",
                    "One more container in every pod.",
                  ],
                  [
                    "External Secrets",
                    "Works with any app that reads a Secret.",
                    "A copy lives in the cluster. Turn on encryption for etcd.",
                  ],
                  [
                    "Sealed Secrets or SOPS",
                    "Encrypted values can live in Git.",
                    "Changing a secret needs a commit. The old value stays in history.",
                  ],
                ]}
              />
              <h4>CI authentication with OIDC</h4>
              <p>
                A long-lived key in a CI variable can be read by anyone who can
                change the pipeline. Masking only hides it in the log. Use{" "}
                <a href="https://docs.gitlab.com/ci/secrets/id_token_authentication/">
                  ID tokens
                </a>{" "}
                to log in for one job. GitLab issues a short-lived OIDC token,
                and Vault exchanges it for its own:
              </p>
              <Code>{`publish-config:
  id_tokens:
    VAULT_ID_TOKEN:
      aud: https://vault.example.internal
  script:
    - export VAULT_TOKEN="$(vault write -field=token auth/jwt/login role=catalog-ci jwt="$VAULT_ID_TOKEN")"
    - ./scripts/publish-config.sh`}</Code>
              <p>
                In the Vault role, check the project and the protected branch,
                not only the audience. Otherwise any project on the same GitLab
                server can log in.
              </p>
            </Card>
            <Card id="sec-6-3">
              <p>
                A <code>ClusterIP</code> <strong>Service</strong> gives ready
                pods one stable name inside the cluster. A{" "}
                <strong>route</strong> lets traffic in. An{" "}
                <strong>API gateway</strong> also checks tokens and enforces
                rate limits.
              </p>
              <Figure caption="Figure 6.2. Testers can call the service directly in dev and QA. Everywhere else, outside traffic goes through the API gateway.">
                <RequestPath />
              </Figure>
              <p>
                A direct route in production skips the token check and the rate
                limits. Turn it off in staging too, or you test a path that
                users never take. For the internal test route, use the Gateway
                API:
              </p>
              <Code>{`apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: catalog-api
  namespace: qa-app
spec:
  parentRefs:
    - name: internal-gateway
      namespace: gateways
  hostnames: ["services.qa.example.internal"]
  rules:
    - matches:
        - path: { type: PathPrefix, value: /catalog-api }
      filters:
        - type: URLRewrite
          urlRewrite:
            path: { type: ReplacePrefixMatch, replacePrefixMatch: / }
      backendRefs:
        - name: catalog-api
          port: 8080`}</Code>
              <p>
                Do not start new work on Ingress NGINX.{" "}
                <a href="https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/">
                  The project was retired in March 2026
                </a>{" "}
                and gets no more security fixes.
              </p>
              <h4>Publish the API to the gateway</h4>
              <p>
                Keep <code>openapi.yaml</code> and the settings for each
                environment in the service repository. Import them in the deploy
                pipeline, so that the gateway and the code change together.
                Point the gateway at the Service name, such as{" "}
                <code>http://catalog-api.prod-app.svc:8080</code>, never at a
                pod IP.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-7"
            lead="Put every change outside the image in place before the app rollout. Keep the schema backward-compatible, so that a rollback works."
          >
            <MentalModel
              title={"A release runs in four waves"}
              topic={"Release order"}
              note={"dependencies land before the services that need them"}
              root={["Release candidate", "one digest, tested in staging"]}
              parts={[
                [
                  "1. Infrastructure",
                  "Vault keys, Kafka topics, NetworkPolicies, and new columns",
                ],
                [
                  "2. Configuration",
                  "new keys exist before any pod reads them",
                ],
                [
                  "3. Applications",
                  "downstream services first, then their callers",
                ],
                [
                  "4. Disaster recovery",
                  "the same digest, in the same release window",
                ],
              ]}
              rule={
                "Put every dependency in place before you deploy the service that reads it."
              }
              hook={"Infra first, config next, apps after, DR last."}
              plain={
                "Most failed releases are not caused by the image. Something outside it was missing."
              }
            />
            <Card id="sec-7-1">
              <p>
                An image cannot carry a Kafka topic, a Vault key, or a network
                rule. Write a short plan for each release with these items, an
                owner for each step, and how you know that it worked. List the
                names of secrets, never their values. Then release in this
                order:
              </p>
              <ol>
                <li>
                  Create Vault keys, topics, network rules, and new database
                  columns.
                </li>
                <li>Publish new configuration.</li>
                <li>Deploy services that others call, then their callers.</li>
                <li>
                  Test each changed endpoint through the production gateway.
                </li>
                <li>Deploy the same digest to disaster recovery.</li>
              </ol>
              <p>
                Do not leave disaster recovery for later. A site that runs last
                month&apos;s version may not work with the current data when you
                fail over. Set two targets and test them on a schedule. The
                recovery time objective (RTO) is how long you can be down. The
                recovery point objective (RPO) is how much data you can lose.
              </p>
              <h4>Who owns which file</h4>
              <Table
                head={["Asset", "Where it lives", "Owner"]}
                rows={[
                  [
                    <>
                      <code>.gitlab-ci.yml</code> and{" "}
                      <code>docs/RUNBOOK.md</code>
                    </>,
                    "Service repository",
                    "Service team",
                  ],
                  [
                    <>
                      <code>k8s/</code> and <code>gateway/</code>
                    </>,
                    "Service repository",
                    "Service team, with infrastructure code owners as reviewers",
                  ],
                  [
                    "Pipeline templates and the shared chart",
                    "Shared repositories",
                    "Infrastructure team",
                  ],
                  [
                    "Application configuration",
                    "Config repository",
                    "Service team",
                  ],
                  [
                    "Vault roles, policies, and values",
                    "Vault",
                    "Infrastructure team",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-7-2">
              <p>
                During a rollout, the old and new versions use the same
                database. If the new version renames a column, the old pods fail
                at once, and a rollback fails too. The{" "}
                <strong>expand-and-contract</strong> pattern splits the change
                over several releases. First add the new column, then write to
                both, then switch reads, and drop the old one last:
              </p>
              <Figure caption="Figure 7.1. Each phase works with the version before it, so you can always go back one step.">
                <ExpandContract />
              </Figure>
              <ul>
                <li>
                  <strong>Backfill in small batches.</strong> One large update
                  can lock the table and fill the log.
                </li>
                <li>
                  <strong>Set a lock timeout.</strong> Even a quick change waits
                  for a lock, and every query behind it waits as well.
                </li>
                <li>
                  <strong>Drop the column last.</strong> Wait until you are sure
                  that you will not go back to a version that uses it.
                </li>
              </ul>
              <h4>How to check it</h4>
              <p>
                In staging, apply the new schema and run the previous version of
                the app against it. If its tests pass, a rollback is safe.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-8"
            lead="When the pipeline is green but traffic fails, walk the control loop from chapter 4 in order. Save the evidence before you restart anything."
          >
            <MentalModel
              title={"Walk the chain from symptom to stalled step"}
              topic={"Incident triage"}
              note={"find the control loop that stopped"}
              root={[
                "Alert or failed deploy",
                "start with the rollout state, not with a guess",
              ]}
              parts={[
                [
                  "1. Rollout and pods",
                  "Pending, ImagePullBackOff, CrashLoopBackOff, or not ready",
                ],
                [
                  "2. Describe and logs",
                  "the events at the bottom, and the logs of the crashed container",
                ],
                [
                  "3. EndpointSlice",
                  "are ready pod IPs registered on the Service?",
                ],
              ]}
              rule={
                "Check the rollout, pods, events, previous logs, and EndpointSlice before you restart anything."
              }
              hook={"Status, pods, describe, previous logs, endpoints."}
              plain={
                "A pod that never started has no logs. Read its events instead."
              }
            />
            <Card id="sec-8-1">
              <Code>{`kubectl rollout status deployment/catalog-api -n prod-app --timeout=30s
kubectl get pods -n prod-app -l app.kubernetes.io/name=catalog-api
kubectl describe pod <pod> -n prod-app
kubectl logs <pod> -n prod-app --previous
kubectl get endpointslices -n prod-app -l kubernetes.io/service-name=catalog-api`}</Code>
              <Table
                head={["What you see", "Where it stopped", "Usual cause"]}
                rows={[
                  [
                    "No new pods",
                    "ReplicaSet controller",
                    "A quota is full, or the security profile refused the pod. Describe the ReplicaSet.",
                  ],
                  [
                    "Pending",
                    "Scheduler",
                    "No node has enough free CPU or memory for the request.",
                  ],
                  [
                    "ImagePullBackOff",
                    "kubelet",
                    "Wrong digest or registry, or no permission to pull.",
                  ],
                  [
                    "CrashLoopBackOff",
                    "Application start",
                    "Missing setting, Vault login refused, or a liveness probe that fires too early.",
                  ],
                  [
                    "OOMKilled",
                    "Memory limit",
                    "Too little room outside the Java heap.",
                  ],
                  [
                    "Running, but 0/1 ready",
                    "Readiness probe",
                    "It cannot reach something it needs. Check network rules first.",
                  ],
                  [
                    "Ready, but the gateway returns 503",
                    "Service",
                    "The Service's labels or port do not match the pod.",
                  ],
                ]}
              />
              <p>
                <code>--previous</code> shows the logs of the container that
                crashed. If you delete the pod, they are gone.
              </p>
            </Card>
            <Card id="sec-8-2">
              <p>
                Set up telemetry once in the base values: JSON logs, Prometheus
                scraping, OpenTelemetry traces, and a label for the owning team.
              </p>
              <p>
                Alert on the <strong>four golden signals</strong>: latency,
                traffic, errors, and saturation. A <code>for:</code> window
                keeps a short spike from paging anyone:
              </p>
              <Code>{`- alert: CatalogApiHighErrorRate
  expr: |
    sum(rate(http_server_requests_seconds_count{job="catalog-api", status=~"5.."}[5m]))
      / sum(rate(http_server_requests_seconds_count{job="catalog-api"}[5m])) > 0.05
  for: 10m
  labels:
    severity: page
  annotations:
    summary: More than 5% of catalog-api requests return 5xx
    runbook_url: https://runbooks.example.internal/catalog-api`}</Code>
              <h4>What belongs in docs/RUNBOOK.md</h4>
              <ul>
                <li>
                  <strong>Startup check.</strong> The log lines that confirm the
                  active profile and hosts, never secrets.
                </li>
                <li>
                  <strong>Healthy baseline.</strong> Normal values for p95
                  latency, error rate, and heap use.
                </li>
                <li>
                  <strong>Symptom to action.</strong> The exact commands for the
                  most common failures, with the rollback steps.
                </li>
                <li>
                  <strong>Escalation.</strong> Who to call next.
                </li>
              </ul>
              <p>
                For burn-rate alerts, dashboards, and tracing, see the{" "}
                <Link href="/handbooks/observability">
                  Observability Handbook
                </Link>
                .
              </p>
            </Card>
          </Section>
          <Section
            id="sec-9"
            lead="Baseline settings for services shipped with GitLab CI and Kubernetes."
          >
            <Table
              head={["Area", "Default", "Avoid", "Why"]}
              rows={[
                [
                  "Pipeline templates",
                  <>
                    <code>include</code> at a version tag
                  </>,
                  <>
                    <code>ref: main</code>, or copied YAML
                  </>,
                  "Each service tests the change in its own merge request.",
                ],
                [
                  "Container image",
                  <>
                    Multi-stage build, pinned base digest,{" "}
                    <code>USER 10001</code>
                  </>,
                  <>
                    <code>latest</code>, a JDK at run time, root
                  </>,
                  "Smaller attack surface and repeatable builds.",
                ],
                [
                  "Promotion",
                  "One release image for staging, production, and DR",
                  "A separate build for production",
                  "Production runs the bytes that staging tested.",
                ],
                [
                  "Production deploy",
                  <>
                    Protected environment, approval, <code>resource_group</code>
                  </>,
                  "Automatic deploys with no approval",
                  "No unreviewed or overlapping rollouts.",
                ],
                [
                  "Memory",
                  <>
                    Limit equals request, <code>MaxRAMPercentage=75</code> or
                    lower
                  </>,
                  "The default heap of 25%, or no requests",
                  <>
                    The JVM uses its memory and avoids <code>OOMKilled</code>.
                  </>,
                ],
                [
                  "Replicas",
                  "At least 2, with a PDB and an HPA",
                  "One production pod",
                  "A node can drain with no downtime.",
                ],
                [
                  "Probes",
                  "Startup, process-only liveness, readiness",
                  "A database check in liveness",
                  "A slow database does not restart every pod.",
                ],
                [
                  "Shutdown",
                  <>
                    <code>preStop</code> sleep of 10 seconds, 45-second grace
                    period
                  </>,
                  <>
                    Exit at once on <code>SIGTERM</code>
                  </>,
                  "No failed requests during a rollout.",
                ],
                [
                  "Secrets",
                  "Projected token to Vault, OIDC for CI",
                  "Secrets in Git, long-lived CI variables",
                  "Credentials are short-lived and tied to one identity.",
                ],
                [
                  "Entry point",
                  "API gateway only, in staging and above",
                  "A direct route to the service",
                  "Every outside call gets a token check and a rate limit.",
                ],
                [
                  "Schema changes",
                  "Expand and contract",
                  "Drop or rename in the same release",
                  "A rollback stays safe.",
                ],
              ]}
            />
          </Section>
          <Section
            id="sec-10"
            lead="Verify these items before a service takes live traffic."
          >
            <Checklist
              items={[
                [
                  "One pipeline per commit",
                  "Push once and count the pipelines. The merge request finishes in under 10 minutes.",
                ],
                [
                  "Templates are pinned and protected",
                  <>
                    No <code>ref: main</code> in any <code>include</code>. Code
                    owners cover <code>.gitlab-ci.yml</code> and{" "}
                    <code>k8s/</code>.
                  </>,
                ],
                [
                  "One image in staging, production, and DR",
                  "The digests in all three are equal.",
                ],
                [
                  "The container runs without root",
                  <>
                    <code>docker run --entrypoint id</code> shows uid 10001, and
                    the restricted profile accepts the pod.
                  </>,
                ],
                [
                  "Old pipelines cannot deploy",
                  "Start the deploy job of an old pipeline. GitLab refuses it.",
                ],
                [
                  "Shutdown is graceful",
                  "Restart under steady traffic. No request fails.",
                ],
                [
                  "Memory is sized for load",
                  <>
                    A load test ends with no <code>OOMKilled</code> restart.
                  </>,
                ],
                [
                  "No static secrets",
                  "Secret detection is clean, and no CI variable holds a long-lived key.",
                ],
                [
                  "Only the gateway is reachable",
                  "A direct call from outside fails in staging, production, and DR.",
                ],
                [
                  "Rollback works on the new schema",
                  "The previous version passes its tests against it.",
                ],
              ]}
            />
          </Section>
        </div>
      </main>
    </>
  );
}
