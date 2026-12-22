import type { TopicRoadmapProps } from "../../components/TopicRoadmap";

export const CI_CD_ROADMAP: TopicRoadmapProps["stages"] = [
  {
    name: "Continuous integration",
    stops: [
      {
        name: "Pipeline design",
        at: "sec-1",
        left: {
          title: "Fast feedback",
          topics: [
            ["workflow:rules", "sec-1-1"],
            ["needs (DAG)", "sec-1-1"],
            ["Cache", "sec-1-1"],
            ["Artifacts", "sec-1-1"],
          ],
        },
        right: {
          title: "Shared templates",
          topics: [
            ["Version tag", "sec-1-2"],
            ["inputs", "sec-1-2"],
            ["CI/CD components", "sec-1-2", "later"],
            ["Copied YAML", "sec-1-2", "old"],
          ],
        },
      },
      {
        name: "Container images",
        at: "sec-2",
        left: {
          topics: [
            ["Multi-stage build", "sec-2-1"],
            ["Layer caching", "sec-2-1"],
            ["Non-root UID", "sec-2-1"],
            ["Immutable digest", "sec-2-2"],
          ],
        },
        right: {
          title: "Security scans",
          topics: [
            ["Secret detection", "sec-2-3"],
            ["SAST", "sec-2-3"],
            ["Container scanning", "sec-2-3"],
            ["DAST", "sec-2-3", "later"],
            ["SBOM", "sec-2-3", "later"],
            ["Cosign", "sec-2-3", "later"],
          ],
        },
      },
    ],
  },
  {
    name: "Continuous delivery",
    stops: [
      {
        name: "Environments",
        at: "sec-3",
        left: {
          title: "Promotion path",
          ordered: true,
          topics: [
            ["dev", "sec-3-1"],
            ["qa", "sec-3-1"],
            ["staging", "sec-3-1"],
            ["prod", "sec-3-1"],
            ["dr", "sec-3-1"],
          ],
        },
        right: {
          topics: [
            ["Required approvals", "sec-3-2"],
            ["resource_group", "sec-3-2"],
            ["Trunk-based development", "sec-3-1", "later"],
          ],
        },
      },
      {
        name: "Delivery models",
        at: "sec-3-3",
        left: { topics: [["Push from CI", "sec-3-3"]] },
        right: {
          topics: [
            ["GitOps", "sec-3-3", "later"],
            ["Argo CD", "sec-3-3", "later"],
            ["Flux", "sec-3-3", "later"],
          ],
        },
      },
      {
        name: "Helm",
        at: "sec-4",
        left: {
          topics: [
            ["Desired state", "sec-4"],
            ["Control loops", "sec-4"],
            ["Namespaces", "sec-4-1"],
          ],
        },
        right: {
          topics: [
            ["Shared chart", "sec-4-2"],
            ["Layered values", "sec-4-2"],
            ["helm rollback", "sec-4-2"],
            ["Kustomize", "sec-4-2", "later"],
          ],
        },
      },
    ],
  },
  {
    name: "Running on Kubernetes",
    stops: [
      {
        name: "Pod reliability",
        at: "sec-5",
        left: {
          title: "Probes",
          topics: [
            ["Startup", "sec-5-2"],
            ["Liveness", "sec-5-2"],
            ["Readiness", "sec-5-2"],
          ],
        },
        right: {
          topics: [
            ["Requests and limits", "sec-5-1"],
            ["JVM heap", "sec-5-1"],
            ["HPA", "sec-5-1"],
            ["Pod Security Standards", "sec-5-5"],
          ],
        },
      },
      {
        name: "Rollouts",
        at: "sec-5-3",
        left: {
          topics: [
            ["Graceful shutdown", "sec-5-3"],
            ["preStop", "sec-5-3"],
            ["PodDisruptionBudget", "sec-5-3"],
          ],
        },
        right: {
          title: "Strategies",
          topics: [
            ["Rolling update", "sec-5-4"],
            ["Canary", "sec-5-4", "later"],
            ["Blue-green", "sec-5-4", "later"],
            ["Feature flag", "sec-5-4", "later"],
          ],
        },
      },
      {
        name: "Config and secrets",
        at: "sec-6",
        left: {
          title: "Secrets",
          topics: [
            ["Vault", "sec-6-2"],
            ["CI OIDC", "sec-6-2"],
            ["External Secrets", "sec-6-2", "later"],
            ["Sealed Secrets", "sec-6-2", "later"],
          ],
        },
        right: {
          topics: [
            ["ConfigMap", "sec-6-1"],
            ["Config Server", "sec-6-1", "later"],
          ],
        },
      },
      {
        name: "Traffic routing",
        at: "sec-6-3",
        left: {
          topics: [
            ["ClusterIP Service", "sec-6-3"],
            ["API gateway", "sec-6-3"],
          ],
        },
        right: {
          topics: [
            ["Gateway API", "sec-6-3"],
            ["Ingress NGINX", "sec-6-3", "old"],
          ],
        },
      },
    ],
  },
  {
    name: "Release and operate",
    stops: [
      {
        name: "Releases",
        at: "sec-7",
        left: {
          title: "Release waves",
          ordered: true,
          topics: [
            ["Infrastructure", "sec-7"],
            ["Configuration", "sec-7"],
            ["Applications", "sec-7"],
            ["Disaster recovery", "sec-7"],
          ],
        },
        right: {
          topics: [
            ["Expand and contract", "sec-7-2"],
            ["Backfill", "sec-7-2"],
            ["RTO and RPO", "sec-7-1"],
          ],
        },
      },
      {
        name: "Debugging",
        at: "sec-8",
        left: {
          title: "Pod symptoms",
          topics: [
            ["Pending", "sec-8-1"],
            ["ImagePullBackOff", "sec-8-1"],
            ["CrashLoopBackOff", "sec-8-1"],
            ["OOMKilled", "sec-8-1"],
          ],
        },
        right: {
          topics: [
            ["Golden signals", "sec-8-2"],
            ["Runbook", "sec-8-2"],
          ],
        },
      },
      { name: "Go live", at: "sec-10" },
    ],
  },
];
