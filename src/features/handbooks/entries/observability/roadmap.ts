import type { TopicRoadmapProps } from "../../components/TopicRoadmap";

export const MONITORING_OBSERVABILITY_ROADMAP: TopicRoadmapProps["stages"] = [
  {
    name: "Core ideas",
    stops: [
      {
        name: "Four signals",
        at: "sec-1",
        left: {
          title: "Telemetry",
          topics: [
            ["Metrics", "sec-1"],
            ["Logs", "sec-1"],
            ["Traces", "sec-1"],
            ["Profiles", "sec-1"],
          ],
        },
        right: {
          title: "What to measure",
          topics: [
            ["Golden signals", "sec-1-1"],
            ["RED method", "sec-1-1"],
            ["USE method", "sec-1-1"],
          ],
        },
      },
    ],
  },
  {
    name: "Telemetry",
    stops: [
      {
        name: "Metrics",
        at: "sec-2-1",
        left: {
          title: "Metric types",
          topics: [
            ["Counter", "sec-2-1"],
            ["Gauge", "sec-2-1"],
            ["Histogram", "sec-2-1"],
            ["Summary", "sec-2-1", "old"],
          ],
        },
        right: {
          topics: [
            ["p95 and p99", "sec-2-1"],
            ["Cardinality", "sec-2-2"],
            ["sample_limit", "sec-2-2"],
          ],
        },
      },
      {
        name: "OpenTelemetry",
        at: "sec-2-4",
        left: {
          topics: [
            ["Structured JSON logs", "sec-2-3"],
            ["trace_id", "sec-2-4"],
          ],
        },
        right: {
          topics: [
            ["Context propagation", "sec-2-4"],
            ["W3C traceparent", "sec-2-4"],
            ["Exemplars", "sec-2-4", "later"],
          ],
        },
      },
      {
        name: "Elasticsearch",
        at: "sec-3",
        left: {
          topics: [
            ["Data streams", "sec-3-1"],
            ["ILM", "sec-3-1"],
            ["Inverted index", "sec-3-1"],
            ["Daily indexes", "sec-3-1", "old"],
          ],
        },
        right: {
          topics: [
            ["Mapping explosion", "sec-3-2"],
            ["Shard sizing", "sec-3-2"],
            ["KQL", "sec-3-3"],
          ],
        },
      },
    ],
  },
  {
    name: "Dashboards and alerts",
    stops: [
      {
        name: "Grafana",
        at: "sec-4",
        left: {
          topics: [
            ["RED dashboard", "sec-4-1"],
            ["PromQL", "sec-4-1"],
          ],
        },
        right: {
          topics: [
            ["Symptom-based alerts", "sec-4-2"],
            ["Missing data", "sec-4-3"],
          ],
        },
      },
      {
        name: "SLO alerting",
        at: "sec-4-2",
        left: {
          title: "Terms",
          ordered: true,
          topics: [
            ["SLI", "sec-4-2"],
            ["SLO", "sec-4-2"],
            ["Error budget", "sec-4-2"],
            ["Burn rate", "sec-4-2"],
          ],
        },
        right: { topics: [["Multi-window alerts", "sec-4-2"]] },
      },
    ],
  },
  {
    name: "Kernel and cluster",
    stops: [
      {
        name: "Coroot and eBPF",
        at: "sec-5",
        left: {
          topics: [
            ["Service map", "sec-5"],
            ["Flame graphs", "sec-5-1"],
          ],
        },
        right: { topics: [["eBPF vs. OpenTelemetry", "sec-5-2"]] },
      },
      {
        name: "Headlamp",
        at: "sec-6",
        left: {
          topics: [
            ["Cluster map", "sec-6-1"],
            ["Pod events", "sec-6-1"],
          ],
        },
        right: {
          topics: [
            ["OIDC login", "sec-6-2"],
            ["RBAC view role", "sec-6-2"],
            ["Shared token", "sec-6-2", "old"],
          ],
        },
      },
    ],
  },
  {
    name: "Operate",
    stops: [
      {
        name: "Incident triage",
        at: "sec-7",
        left: {
          title: "Triage order",
          ordered: true,
          topics: [
            ["Grafana", "sec-7"],
            ["Coroot", "sec-7"],
            ["Headlamp", "sec-7"],
            ["Elasticsearch", "sec-7"],
          ],
        },
        right: {
          topics: [
            ["Mitigation", "sec-7-1"],
            ["Runbook", "sec-7-2"],
          ],
        },
      },
      {
        name: "Telemetry cost",
        at: "sec-7-4",
        left: {
          topics: [
            ["Tail-based sampling", "sec-7-3", "later"],
            ["Head sampling", "sec-7-3", "later"],
          ],
        },
        right: { topics: [["Retention by purpose", "sec-7-4"]] },
      },
      { name: "Go live", at: "sec-9" },
    ],
  },
];
