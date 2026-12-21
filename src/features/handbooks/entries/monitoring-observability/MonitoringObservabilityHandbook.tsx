import { ClockIcon } from "../../components/Icons";
import { HeroGlyphs } from "../../components/HeroGlyphs";
import { TopicOverview } from "../../components/TopicOverview";
import { TopicRoadmap } from "../../components/TopicRoadmap";
import { getHandbookBySlug } from "../../registry";
import {
  BurnRateAlert,
  EbpfObservation,
  LogLifecycle,
  SignalCorrelation,
  TelemetryPipeline,
  ToolTriageFlow,
} from "./diagrams/ObservabilityDiagrams";

export function MonitoringObservabilityHandbook() {
  return (
    <>
      {/* HERO HEADER */}
      <header id="top" className="hero wash">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1>Monitoring &amp; Observability Handbook</h1>
            <p className="hero__lead">
              A reference for engineers who operate services on Kubernetes. It
              connects metrics, logs, traces, and profiles across Grafana,
              Elasticsearch, Coroot, and Headlamp so on-call can move from an
              alert to root cause in minutes.
            </p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />~
                {
                  getHandbookBySlug("monitoring-observability")
                    ?.readingTimeMinutes
                }{" "}
                min read
              </span>
              <span className="hero__meta-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero__meta-item num">9 chapters</span>
            </div>
          </div>

          <HeroGlyphs handbook="monitoring-observability" />

          <div className="hero__card">
            <h3>Contents</h3>
            <ul className="hero__toc">
              <li>
                <a href="#sec-1">
                  <span>01</span> Monitoring, observability &amp; the four
                  signals
                </a>
              </li>
              <li>
                <a href="#sec-2">
                  <span>02</span> OpenTelemetry, metrics &amp; structured
                  logging
                </a>
              </li>
              <li>
                <a href="#sec-3">
                  <span>03</span> Elasticsearch for centralized log search
                </a>
              </li>
              <li>
                <a href="#sec-4">
                  <span>04</span> Grafana for dashboards, PromQL &amp; SLO
                  alerting
                </a>
              </li>
              <li>
                <a href="#sec-5">
                  <span>05</span> Coroot &amp; eBPF zero-instrumentation
                  observability
                </a>
              </li>
              <li>
                <a href="#sec-6">
                  <span>06</span> Headlamp for live Kubernetes visibility
                </a>
              </li>
              <li>
                <a href="#sec-7">
                  <span>07</span> End-to-end incident triage &amp; observability
                  hygiene
                </a>
              </li>
              <li>
                <a href="#sec-8">
                  <span>08</span> Production defaults
                </a>
              </li>
              <li>
                <a href="#sec-9">
                  <span>09</span> Production observability checklist
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <TopicRoadmap
          lead="Topics run from core telemetry concepts to each tool in the stack and live incident triage. Each box links to the section that explains it."
          stages={[
            {
              name: "Foundations",
              stops: [
                {
                  name: "Core frameworks",
                  at: "sec-1-1",
                  left: {
                    title: "What to measure",
                    topics: [
                      ["Four golden signals", "sec-1-1"],
                      ["RED method", "sec-1-1"],
                      ["USE method", "sec-1-1"],
                    ],
                  },
                  right: {
                    title: "Four signals",
                    topics: [
                      ["Metrics", "sec-1-2"],
                      ["Structured logs", "sec-1-2"],
                      ["Distributed traces", "sec-1-2"],
                      ["Continuous profiles", "sec-1-2", "later"],
                    ],
                  },
                },
                {
                  name: "Instrumentation",
                  at: "sec-2",
                  left: {
                    topics: [
                      ["Counters & histograms", "sec-2-1"],
                      ["p95 / p99 percentiles", "sec-2-1"],
                      ["High-cardinality labels", "sec-2-1", "old"],
                      ["Average-only latency", "sec-2-1", "old"],
                    ],
                  },
                  right: {
                    topics: [
                      ["JSON stdout logs", "sec-2-2"],
                      ["W3C traceparent", "sec-2-2"],
                      ["OpenTelemetry OTLP", "sec-2-2"],
                      ["Trace exemplars", "sec-4-1", "later"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Logs & metrics",
              stops: [
                {
                  name: "Elasticsearch",
                  at: "sec-3",
                  left: {
                    title: "Storage & lifecycle",
                    topics: [
                      ["Data streams", "sec-3-1"],
                      ["ILM (hot / warm / delete)", "sec-3-1"],
                      ["Inverted index & doc values", "sec-3-1"],
                    ],
                  },
                  right: {
                    title: "Search & safety",
                    topics: [
                      ["KQL incident queries", "sec-3-2"],
                      ["Shard sizing (10-50 GB)", "sec-3-2"],
                      ["Unbounded dynamic maps", "sec-3-2", "old"],
                    ],
                  },
                },
                {
                  name: "Grafana & PromQL",
                  at: "sec-4",
                  left: {
                    title: "Dashboards",
                    topics: [
                      ["RED-first layout", "sec-4-1"],
                      ["rate() & histogram_quantile", "sec-4-1"],
                      ["Metric-to-log drilldown", "sec-4-1", "later"],
                    ],
                  },
                  right: {
                    title: "Alerting",
                    topics: [
                      ["Symptom-based alerts", "sec-4-2"],
                      ["SLO burn-rate alerts", "sec-4-2", "later"],
                      ["Paging on CPU > 80%", "sec-4-2", "old"],
                    ],
                  },
                },
              ],
            },
            {
              name: "eBPF & cluster UI",
              stops: [
                {
                  name: "Coroot & eBPF",
                  at: "sec-5",
                  left: {
                    topics: [
                      ["coroot-node-agent (eBPF)", "sec-5-1"],
                      ["Live service map", "sec-5-1"],
                      ["Automated RCA & SLOs", "sec-5-1"],
                      ["Continuous flame graphs", "sec-5-1", "later"],
                    ],
                  },
                  right: {
                    topics: [
                      ["eBPF + OpenTelemetry mix", "sec-5-2"],
                      ["Async Kafka trace context", "sec-5-2", "later"],
                    ],
                  },
                },
                {
                  name: "Headlamp",
                  at: "sec-6",
                  left: {
                    topics: [
                      ["Cluster Map topology", "sec-6-1"],
                      ["Live events, logs & YAML", "sec-6-1"],
                      ["Helm release inspection", "sec-6-1"],
                    ],
                  },
                  right: {
                    topics: [
                      ["OIDC login + RBAC", "sec-6-2"],
                      ["Read-only viewer default", "sec-6-2"],
                      ["Shared cluster-admin token", "sec-6-2", "old"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Operations",
              stops: [
                {
                  name: "Incident triage",
                  at: "sec-7",
                  left: {
                    topics: [
                      ["4-tool triage sequence", "sec-7-1"],
                      ["Tail-based trace sampling", "sec-7-2", "later"],
                      ["Cost & PII hygiene", "sec-7-2"],
                    ],
                  },
                  right: {
                    topics: [
                      ["Production defaults", "sec-8"],
                      ["Observability checklist", "sec-9"],
                    ],
                  },
                },
              ],
            },
          ]}
        />

        <div className="container">
          {/* ======================================================================
            01 MONITORING, OBSERVABILITY & THE FOUR SIGNALS
            ====================================================================== */}
          <section id="sec-1" className="section">
            <div className="section__head">
              <div className="section__num">01</div>
              <div>
                <h2>Monitoring, observability &amp; the four signals</h2>
                <p className="section__sub">
                  Monitoring tells you when a known failure happens.
                  Observability lets you ask new questions about unknown
                  failures using the telemetry your system already emits.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">Four signals, four questions</div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Production telemetry{" "}
                    <span>· every signal trades detail for storage cost</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Running service</div>
                    <div className="mm-node-desc">
                      emits correlated telemetry linked by trace_id and pod
                      labels
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Metrics</div>
                      <div className="mm-node-desc">
                        cheap numbers over time: &quot;Is something
                        broken?&quot;
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Logs</div>
                      <div className="mm-node-desc">
                        indexed JSON events: &quot;What exact error
                        happened?&quot;
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Traces</div>
                      <div className="mm-node-desc">
                        request timeline across hops: &quot;Which service was
                        slow?&quot;
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Profiles</div>
                      <div className="mm-node-desc">
                        CPU and memory stacks: &quot;Which function burned
                        resources?&quot;
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Start with cheap aggregates to measure impact, then drill
                      into traces, profiles, and logs to find root cause.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Metrics alert, traces locate, profiles pinpoint,
                      logs explain.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Throughout this handbook, the worked examples follow a
                      service named <code>catalog-api</code> running in
                      namespace <code>prod-app</code>. The same triage flow
                      applies to any HTTP, gRPC, or queue-backed service on
                      Kubernetes.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-1-1" className="card">
                <h3>
                  1.1 Monitoring vs. observability, RED, USE, and golden signals
                </h3>
                <p>
                  <strong>Monitoring</strong> tracks pre-defined health checks
                  and thresholds so you know when a system crosses a known
                  boundary. <strong>Observability</strong> is the property of
                  emitting rich, correlated data so engineers can explain novel
                  failure modes without shipping a debug build first.
                </p>
                <p>
                  Three compact frameworks tell you what to measure first so
                  dashboards stay useful instead of turning into walls of random
                  charts:
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Framework</th>
                        <th>Best for</th>
                        <th>Signals to track</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Four golden signals</strong>
                        </td>
                        <td>User-facing services and APIs</td>
                        <td>
                          <strong>Latency</strong> (separate successful and
                          failed requests), <strong>Traffic</strong>,{" "}
                          <strong>Errors</strong>, and{" "}
                          <strong>Saturation</strong>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>RED method</strong>
                        </td>
                        <td>Request-driven microservices</td>
                        <td>
                          <strong>Rate</strong> (requests per second),{" "}
                          <strong>Errors</strong> (failed requests per second),
                          and <strong>Duration</strong> (latency distribution).
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>USE method</strong>
                        </td>
                        <td>
                          Infrastructure resources (CPU, RAM, disk, network,
                          thread pools)
                        </td>
                        <td>
                          <strong>Utilization</strong> (% busy),{" "}
                          <strong>Saturation</strong> (queue depth or throttling
                          wait), and <strong>Errors</strong> (hardware or
                          connection drops).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="sec-1-2" className="card">
                <h3>1.2 Metrics, logs, traces, and profiles in one pipeline</h3>
                <p>
                  No single tool covers every angle of a Kubernetes outage well.
                  Each of the four tools in this stack owns a distinct part of
                  the picture:
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <TelemetryPipeline />
                </div>
                <div className="diagram-caption">
                  Figure 1.1. Telemetry flows from pods, kernel eBPF probes, and
                  the Kubernetes API into Grafana, Elasticsearch, Coroot, and
                  Headlamp.
                </div>

                <div className="scroll-hint" style={{ marginTop: 14 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Tool</th>
                        <th>Primary role</th>
                        <th>Questions it answers fastest</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Grafana</strong> (with Prometheus)
                        </td>
                        <td>Dashboards, PromQL, SLOs, and alerting</td>
                        <td>
                          How many users see 5xx errors? How fast is our error
                          budget burning?
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Elasticsearch</strong> (with Kibana)
                        </td>
                        <td>Centralized structured log search</td>
                        <td>
                          What exact exception, payload ID, or SQL error did{" "}
                          <code>trace_id</code> emit?
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Coroot</strong>
                        </td>
                        <td>
                          eBPF service maps, automated RCA, and continuous
                          profiling
                        </td>
                        <td>
                          Which downstream DB, DNS lookup, throttled CPU, or hot
                          function caused the slowdown?
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Headlamp</strong>
                        </td>
                        <td>Live Kubernetes cluster web UI</td>
                        <td>
                          Are pods crashing, pending, evicted, or missing
                          endpoints right now?
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            02 OPENTELEMETRY, METRICS & STRUCTURED LOGGING
            ====================================================================== */}
          <section id="sec-2" className="section">
            <div className="section__head">
              <div className="section__num">02</div>
              <div>
                <h2>OpenTelemetry, metrics &amp; structured logging</h2>
                <p className="section__sub">
                  Dashboards and log search are only as good as the telemetry
                  pods emit. Use histograms for latency, keep metric labels
                  bounded, and stamp every JSON log line with a{" "}
                  <code>trace_id</code>.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  One trace_id stitches every tool together
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Correlation{" "}
                    <span>· moving across signals without guessing</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Incoming request</div>
                    <div className="mm-node-desc">
                      assigned a 128-bit trace_id via W3C traceparent header
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Metric exemplar</div>
                      <div className="mm-node-desc">
                        attaches a sample trace_id to a slow histogram bucket
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Span propagation</div>
                      <div className="mm-node-desc">
                        carries traceparent across HTTP, gRPC, and Kafka headers
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">JSON log fields</div>
                      <div className="mm-node-desc">
                        prints trace_id and span_id on every log line
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Keep high-cardinality IDs in logs and traces, and keep
                      low-cardinality dimensions in Prometheus metrics.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Metrics for trends, trace_id for jumping to
                      logs.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Without a shared <code>trace_id</code>, debugging a
                      production error means matching timestamps by eye across
                      four services while traffic shifts every second.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-2-1" className="card">
                <h3>
                  2.1 Counters, histograms, percentiles, and the cardinality
                  trap
                </h3>
                <p>
                  Prometheus scrapes numeric metrics over HTTP (such as{" "}
                  <code>/actuator/prometheus</code> or <code>/metrics</code>)
                  every 15 to 30 seconds. Three metric types cover almost every
                  application need:
                </p>
                <div className="scroll-hint" style={{ marginTop: 10 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Metric type</th>
                        <th>Behavior</th>
                        <th>Use it for</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Counter</strong>
                        </td>
                        <td>Only increases (resets to 0 on pod restart).</td>
                        <td>
                          Total HTTP requests, 5xx errors, messages consumed.
                          Query with <code>rate()</code>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Gauge</strong>
                        </td>
                        <td>Moves up or down to reflect a current value.</td>
                        <td>
                          In-flight requests, active DB connections, JVM heap
                          used, queue depth.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Histogram</strong>
                        </td>
                        <td>
                          Counts observations into latency buckets (
                          <code>le</code>) plus <code>_sum</code> and{" "}
                          <code>_count</code>.
                        </td>
                        <td>
                          Request duration and DB query time. Aggregates cleanly
                          across pods into p50, p95, and p99.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 12 }}>
                  Never judge API latency by the average (mean). If 98% of
                  requests finish in 20 ms and 2% hang for 4 seconds, the
                  average looks calm at 100 ms while hundreds of users hit
                  timeouts. Track <strong>p95</strong> and <strong>p99</strong>{" "}
                  from histograms instead, because histograms can be summed
                  across pods before computing percentiles.
                </p>

                <div
                  className="callout callout--warn"
                  style={{ marginTop: 12 }}
                >
                  <strong>Avoid high-cardinality labels in Prometheus.</strong>{" "}
                  Every unique combination of label values creates a separate
                  time series in memory. Putting <code>user_id</code>,{" "}
                  <code>trace_id</code>, or raw URLs like{" "}
                  <code>/v1/items/98412</code> into a metric label multiplies
                  series into the millions and OOM-kills Prometheus. Always
                  normalize routes to templates (<code>/v1/items/:id</code>) and
                  put unique IDs in logs or traces.
                </div>
              </div>

              <div id="sec-2-2" className="card">
                <h3>
                  2.2 Structured JSON logs and W3C traceparent correlation
                </h3>
                <p>
                  Write one JSON object per line to <code>stdout</code>. Never
                  write log files to local container disks (especially with{" "}
                  <code>readOnlyRootFilesystem: true</code>) and never log
                  multi-line plain text that log shippers have to stitch back
                  together with fragile regexes.
                </p>
                <h4>
                  Worked example: correlated JSON log line from catalog-api
                </h4>
                <pre>
                  <code>{`{
	"timestamp": "2026-12-21T09:14:22.418Z",
	"level": "ERROR",
	"service": "catalog-api",
	"env": "prod",
	"trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
	"span_id": "00f067aa0ba902b7",
	"http_method": "GET",
	"http_route": "/v1/items/:id",
	"http_status": 503,
	"duration_ms": 1842,
	"msg": "postgres connection pool exhausted",
	"error_type": "SQLTransientConnectionException"
}`}</code>
                </pre>

                <p style={{ marginTop: 12 }}>
                  OpenTelemetry (OTel) provides a vendor-neutral SDK and
                  collector protocol (<strong>OTLP</strong>) for traces,
                  metrics, and logs. When an entry service receives a request,
                  the OTel agent reads or creates the W3C{" "}
                  <code>traceparent</code> HTTP header, injects{" "}
                  <code>trace_id</code> and <code>span_id</code> into the
                  logging MDC (Mapped Diagnostic Context), and propagates{" "}
                  <code>traceparent</code> onto outbound HTTP calls and Kafka
                  message headers.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <SignalCorrelation />
                </div>
                <div className="diagram-caption">
                  Figure 2.1. A single <code>trace_id</code> connects a p99
                  spike in Grafana to a slow span, a continuous CPU or lock
                  profile in Coroot, and the exact error log in Elasticsearch.
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            03 ELASTICSEARCH FOR CENTRALIZED LOG SEARCH
            ====================================================================== */}
          <section id="sec-3" className="section">
            <div className="section__head">
              <div className="section__num">03</div>
              <div>
                <h2>Elasticsearch for centralized log search</h2>
                <p className="section__sub">
                  Elasticsearch makes terabytes of JSON logs searchable in
                  seconds. Keep it fast and affordable by using data streams,
                  strict field mappings, and automated Index Lifecycle
                  Management.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Parse once, roll over automatically, expire on schedule
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Log pipeline{" "}
                    <span>· from pod stdout to searchable data stream</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Pod stdout (JSON)</div>
                    <div className="mm-node-desc">
                      picked up from node container runtime logs
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Collector DaemonSet</div>
                      <div className="mm-node-desc">
                        parses JSON, scrubs PII, adds pod and namespace tags
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Data stream &amp; ILM</div>
                      <div className="mm-node-desc">
                        rolls shards at 50 GB, moves Hot to Warm to Delete
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">KQL search</div>
                      <div className="mm-node-desc">
                        filters exact keyword fields first, then full-text msg
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Filter on exact keyword fields such as service, level, and
                      trace_id before running full-text searches.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Keywords filter fast; ILM keeps the disk
                      alive.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Most Elasticsearch outages are self-inflicted: either
                      dynamic JSON fields cause a mapping explosion, or
                      thousands of tiny daily indexes exhaust JVM heap before
                      the disks even fill up.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-3-1" className="card">
                <h3>
                  3.1 Data streams, inverted indexes, and ILM lifecycle tiers
                </h3>
                <p>
                  Elasticsearch stores each field in two complementary
                  structures: an <strong>inverted index</strong> (maps terms to
                  document IDs for fast search) and <strong>doc values</strong>{" "}
                  (columnar on-disk arrays for fast sorting and aggregations).
                  Use <code>keyword</code> mappings for exact-match identifiers
                  such as <code>service</code>, <code>trace_id</code>,{" "}
                  <code>http_status</code>, and <code>pod_name</code>. Reserve{" "}
                  <code>text</code> mappings for free-form human messages like{" "}
                  <code>msg</code> and stack traces.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <LogLifecycle />
                </div>
                <div className="diagram-caption">
                  Figure 3.1. Append-only logs belong in Elasticsearch data
                  streams managed by ILM policies that roll over by size and
                  age.
                </div>

                <p style={{ marginTop: 12 }}>
                  Do not name indexes manually by date (such as{" "}
                  <code>logs-2026-12-21</code>), because quiet services produce
                  hundreds of tiny 5 MB shards while busy services produce
                  oversized 200 GB shards. Write to a{" "}
                  <strong>data stream</strong> (such as{" "}
                  <code>logs-catalog-api-prod</code>) backed by an{" "}
                  <strong>Index Lifecycle Management (ILM)</strong> policy:
                </p>
                <ul>
                  <li>
                    <strong>Hot tier (0 to 7 days):</strong> Fast SSD storage
                    for active writes and incident searches. Roll over backing
                    indexes at <code>max_primary_shard_size: 50gb</code> or{" "}
                    <code>max_age: 7d</code>.
                  </li>
                  <li>
                    <strong>Warm tier (7 to 30 days):</strong> Read-only
                    indexes, shrunk and force-merged into fewer segments on
                    cheaper nodes.
                  </li>
                  <li>
                    <strong>Cold or delete (past 30 days):</strong> Snapshot
                    compliance logs to object storage, and automatically delete
                    operational debug logs once they pass retention.
                  </li>
                </ul>
              </div>

              <div id="sec-3-2" className="card">
                <h3>
                  3.2 Mapping explosions, shard sizing, and fast KQL queries
                </h3>
                <div className="grid-2" style={{ marginBottom: 14 }}>
                  <div className="callout callout--warn">
                    <h4>Prevent mapping explosions</h4>
                    <p>
                      By default, Elasticsearch creates a new index field for
                      every unknown JSON key. If a service logs raw request maps
                      keyed by dynamic UUIDs or header names, the index hits the
                      1,000-field limit, rejects new logs, and bloats cluster
                      state across every node. Map arbitrary payload objects as{" "}
                      <code>flattened</code> or <code>enabled: false</code> in
                      your index template.
                    </p>
                  </div>
                  <div className="callout">
                    <h4>Shard sizing rule of thumb</h4>
                    <p>
                      Aim for <strong>10 GB to 50 GB per primary shard</strong>{" "}
                      and keep total shards per data node under roughly 20 per
                      GB of JVM heap. Too many tiny shards burn heap on metadata
                      and slow searches; shards larger than 50 GB slow recovery
                      when a node restarts.
                    </p>
                  </div>
                </div>

                <h4>
                  Fast KQL (Kibana Query Language) patterns during an incident
                </h4>
                <pre>
                  <code>{`# 1. Exact incident lookup by trace_id (fastest, uses keyword index)
trace_id: "4bf92f3577b34da6a3ce929d0e0e4736"

# 2. All 5xx errors for one service in production over the selected time window
service: "catalog-api" and env: "prod" and http_status >= 500

# 3. Slow calls excluding health probes
service: "catalog-api" and duration_ms > 1000 and not http_route: "/actuator*"

# 4. Connection pool timeouts on a specific Kubernetes pod
kubernetes.namespace: "prod-app" and kubernetes.pod.name: "catalog-api-7d9f*" and error_type: "SQLTransientConnectionException"`}</code>
                </pre>
                <p style={{ marginTop: 12 }}>
                  Avoid leading wildcards such as <code>msg: *timeout*</code> on
                  large time ranges: they force Elasticsearch to scan every
                  unique term in the index. Filter by <code>service</code>,{" "}
                  <code>env</code>, <code>level</code>, and a narrow 15-minute
                  time picker first.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            04 GRAFANA FOR DASHBOARDS, PROMQL & SLO ALERTING
            ====================================================================== */}
          <section id="sec-4" className="section">
            <div className="section__head">
              <div className="section__num">04</div>
              <div>
                <h2>Grafana for dashboards, PromQL &amp; SLO alerting</h2>
                <p className="section__sub">
                  Grafana is the control room: it pulls Prometheus metrics,
                  Elasticsearch logs, and traces into one view, and routes
                  symptom-based alerts to on-call without waking people up for
                  harmless spikes.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Symptoms at the top, causes underneath
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Service dashboard{" "}
                    <span>· read top-to-bottom during an outage</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">
                      Row 1: User-facing RED &amp; SLO
                    </div>
                    <div className="mm-node-desc">
                      request rate, 5xx error ratio, p50/p95/p99 latency, error
                      budget
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Row 2: Dependencies</div>
                      <div className="mm-node-desc">
                        DB query latency, pool wait, Kafka lag, downstream HTTP
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">
                        Row 3: Runtime &amp; USE
                      </div>
                      <div className="mm-node-desc">
                        CPU throttling, JVM heap &amp; GC pauses, pod restarts
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Row 4: Drilldown links</div>
                      <div className="mm-node-desc">
                        exemplar traces, Coroot service view, Elasticsearch logs
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Page only on user-visible symptoms and keep dashboards
                      stored as versioned JSON in Git.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Page on symptoms, diagnose with causes.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      If a dashboard has 40 panels and nobody knows which chart
                      proves users are impacted, on-call wastes the first ten
                      minutes of every incident scrolling.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-4-1" className="card">
                <h3>
                  4.1 Dashboard hierarchy, PromQL essentials, and trace
                  exemplars
                </h3>
                <p>
                  Build one standardized service dashboard template (versioned
                  in Git via Grafana provisioning or Jsonnet) with dropdown
                  variables for <code>$env</code>, <code>$namespace</code>, and{" "}
                  <code>$service</code>. Every service team gets the same layout
                  automatically. Four PromQL queries power the top row of any
                  HTTP service dashboard:
                </p>
                <h4>Essential RED and saturation PromQL queries</h4>
                <pre>
                  <code>{`# 1. Request rate (requests per second by route)
sum by (uri) (
	rate(http_server_requests_seconds_count{job="catalog-api"}[5m])
)

# 2. 5xx error ratio (percentage of failed requests)
sum(rate(http_server_requests_seconds_count{job="catalog-api", status=~"5.."}[5m]))
	/ sum(rate(http_server_requests_seconds_count{job="catalog-api"}[5m]))

# 3. p95 latency across all pods (always aggregate buckets BEFORE histogram_quantile)
histogram_quantile(
	0.95,
	sum by (le) (rate(http_server_requests_seconds_bucket{job="catalog-api"}[5m]))
)

# 4. Container CPU throttling ratio (catches tight CPU limits hurting tail latency)
sum by (pod) (rate(container_cpu_cfs_throttled_periods_total{namespace="prod-app", pod=~"catalog-api.*"}[5m]))
	/ sum by (pod) (rate(container_cpu_cfs_periods_total{namespace="prod-app", pod=~"catalog-api.*"}[5m]))`}</code>
                </pre>

                <p style={{ marginTop: 12 }}>
                  Enable <strong>Prometheus Exemplars</strong> and Grafana data
                  links on latency panels. When an exemplar stores a sample{" "}
                  <code>trace_id</code> inside a slow histogram bucket, Grafana
                  renders clickable dots directly on the p99 graph. One click
                  opens that exact trace or jumps straight to Elasticsearch
                  filtered by <code>trace_id</code>.
                </p>
              </div>

              <div id="sec-4-2" className="card">
                <h3>4.2 Symptom-based alerting and multi-window burn rates</h3>
                <p>
                  An alert should wake a human only when users are experiencing
                  pain (or will soon) and a human can take action. Define a{" "}
                  <strong>Service Level Indicator (SLI)</strong> such as the
                  share of requests returning non-5xx under 500 ms, and set a{" "}
                  <strong>Service Level Objective (SLO)</strong> such as 99.9%
                  over 30 days. The remaining 0.1% (~43 minutes per month) is
                  your <strong>error budget</strong>.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <BurnRateAlert />
                </div>
                <div className="diagram-caption">
                  Figure 4.1. Multi-window burn-rate alerts detect fast outages
                  in minutes and slow degradations in hours while ignoring brief
                  blips and harmless CPU spikes.
                </div>

                <p style={{ marginTop: 12 }}>
                  Pairing a short window with a long window (for example, 5m and
                  1h both exceeding 14.4x burn rate) gives fast detection{" "}
                  <em>and</em> fast alert reset once you roll back. Always
                  attach a <code>runbook_url</code> and a{" "}
                  <code>dashboard_url</code> in alert annotations so the on-call
                  engineer lands on the exact triage page.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================================
            05 COROOT & EBPF ZERO-INSTRUMENTATION OBSERVABILITY
            ====================================================================== */}
          <section id="sec-5" className="section">
            <div className="section__head">
              <div className="section__num">05</div>
              <div>
                <h2>Coroot &amp; eBPF zero-instrumentation observability</h2>
                <p className="section__sub">
                  Manual SDK instrumentation misses unmanaged databases, third
                  party sidecars, DNS hiccups, and kernel throttling. Coroot
                  uses Linux eBPF to map every dependency, profile every
                  container, and pinpoint root causes automatically.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Observe from the kernel without touching app code
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Coroot eBPF{" "}
                    <span>· one DaemonSet watches every pod on the node</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">coroot-node-agent</div>
                    <div className="mm-node-desc">
                      attaches safe kernel probes across all containers on the
                      node
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Service map</div>
                      <div className="mm-node-desc">
                        auto-discovers HTTP, gRPC, SQL, Redis, Kafka, and DNS
                        links
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Automated RCA</div>
                      <div className="mm-node-desc">
                        links SLO drops to deploys, CPU throttling, OOMs, or
                        slow queries
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Continuous profiling</div>
                      <div className="mm-node-desc">
                        always-on CPU and memory flame graphs with ~1% overhead
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Use Coroot for instant cluster-wide visibility and
                      profiling, and layer OpenTelemetry when you need custom
                      business spans across async queues.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;eBPF sees every packet and stack frame, even in
                      legacy pods.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      When an incident hits a service nobody had time to add
                      custom metrics to, Coroot still shows its live upstream
                      callers, downstream SQL latency, DNS errors, and CPU flame
                      graph out of the box.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-5-1" className="card">
                <h3>
                  5.1 How eBPF agents build service maps, SLO checks, and flame
                  graphs
                </h3>
                <p>
                  Extended Berkeley Packet Filter (<strong>eBPF</strong>) runs
                  verified, sandboxed programs inside the Linux kernel. Coroot
                  deploys <code>coroot-node-agent</code> as a{" "}
                  <code>DaemonSet</code> alongside a cluster agent that reads
                  Kubernetes metadata, storing time series in Prometheus and
                  traces, logs, and profiles in ClickHouse.
                </p>

                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <EbpfObservation />
                </div>
                <div className="diagram-caption">
                  Figure 5.1. Because eBPF operates below user space, one node
                  agent observes Java, Go, Python, Node.js, Postgres, and Redis
                  containers uniformly without language-specific SDKs.
                </div>

                <p style={{ marginTop: 12 }}>
                  Four Coroot views cut triage time dramatically during live
                  incidents:
                </p>
                <ul>
                  <li>
                    <strong>Service Map:</strong> Shows live traffic, error
                    rates, and round-trip latency between every service and
                    datastore, making cascading failures visible in seconds.
                  </li>
                  <li>
                    <strong>Built-in SLO &amp; audit inspections:</strong>{" "}
                    Checks availability, latency, CPU throttling, memory leaks,
                    OOM kills, DNS errors, disk I/O saturation, and Postgres or
                    Redis query bottlenecks automatically for every Deployment.
                  </li>
                  <li>
                    <strong>Deployment correlation:</strong> Overlays exact
                    image version changes onto latency and error timelines so
                    you immediately see whether a rollout triggered the issue.
                  </li>
                  <li>
                    <strong>Continuous profiling (flame graphs):</strong>{" "}
                    Samples CPU stacks continuously in production so you can
                    compare a slow release&apos;s flame graph against yesterday
                    and see the exact hot function (such as regex backtracking
                    or JSON serialization).
                  </li>
                </ul>
              </div>

              <div id="sec-5-2" className="card">
                <h3>
                  5.2 Coroot eBPF vs. OpenTelemetry SDKs and how to combine them
                </h3>
                <p>
                  eBPF and OpenTelemetry are complementary, not mutually
                  exclusive. Kernel observation excels at network, OS, and
                  datastore bottlenecks, while in-process instrumentation adds
                  application context that the kernel cannot infer.
                </p>
                <div className="scroll-hint" style={{ marginTop: 12 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Capability</th>
                        <th>Coroot (eBPF)</th>
                        <th>OpenTelemetry SDK / Agent</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Onboarding effort</strong>
                        </td>
                        <td>
                          Install one DaemonSet; covers every pod immediately.
                        </td>
                        <td>
                          Add Java agent or SDK per service and configure OTLP
                          export.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Kernel &amp; network visibility</strong>
                        </td>
                        <td>
                          Sees TCP retransmits, DNS latency, cgroup throttling,
                          and disk I/O.
                        </td>
                        <td>Blind to kernel-level throttling and TCP drops.</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Continuous CPU / memory profiling</strong>
                        </td>
                        <td>Built-in flame graphs per container and pod.</td>
                        <td>
                          Requires separate profiler agent (profiling spec still
                          maturing).
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Async queue trace propagation</strong>
                        </td>
                        <td>
                          Limited across decoupled async Kafka or thread-pool
                          boundaries.
                        </td>
                        <td>
                          Propagates <code>traceparent</code> cleanly across
                          Kafka headers and async executors.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Business attributes &amp; log MDC</strong>
                        </td>
                        <td>Cannot read in-memory domain attributes.</td>
                        <td>
                          Tags spans with domain attributes and injects{" "}
                          <code>trace_id</code> into JSON logs.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div
                  className="callout callout--soft"
                  style={{ marginTop: 14 }}
                >
                  <h4>The practical combination</h4>
                  <p>
                    Run <strong>Coroot</strong> cluster-wide so every service,
                    database, and third-party proxy gets instant service maps,
                    kernel diagnostics, and flame graphs on day one. Add the{" "}
                    <strong>OpenTelemetry agent</strong> to your application
                    services so HTTP and Kafka hops share one{" "}
                    <code>trace_id</code> across traces and Elasticsearch logs.
                    Coroot ingests OTLP traces directly, unifying both views.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            06 HEADLAMP FOR LIVE KUBERNETES VISIBILITY
            ====================================================================== */}
          <section id="sec-6" className="section">
            <div className="section__head">
              <div className="section__num">06</div>
              <div>
                <h2>Headlamp for live Kubernetes visibility</h2>
                <p className="section__sub">
                  Metrics and traces show how your app behaves, while Headlamp
                  shows what Kubernetes is actually doing to your pods, nodes,
                  events, and Helm releases right now.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Safe, visual Kubernetes state for every engineer
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Headlamp{" "}
                    <span>
                      · CNCF Kubernetes web UI backed directly by cluster RBAC
                    </span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">Engineer signs in (OIDC)</div>
                    <div className="mm-node-desc">
                      every API call executes under the user&apos;s own RBAC
                      identity
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">Cluster Map</div>
                      <div className="mm-node-desc">
                        live graph of Deployments, Pods, Services, and Ingress
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Workloads &amp; Events</div>
                      <div className="mm-node-desc">
                        crash reasons, OOMKills, failed probes, and live logs
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">Helm &amp; Config</div>
                      <div className="mm-node-desc">
                        release revisions, HPA status, PDBs, and live YAML
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Never expose Headlamp with a shared cluster-admin token;
                      wire OIDC so Kubernetes RBAC enforces read-only access by
                      default.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Grafana shows trends; Headlamp shows live cluster
                      truth.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Headlamp does not replace <code>kubectl</code> for
                      scripting or emergency fixes, but it lets developers, QA,
                      and on-call inspect pod events, probe failures, and Helm
                      history safely without memorizing twenty CLI flags.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-6-1" className="card">
                <h3>
                  6.1 Cluster Map, pod events, logs, and Helm release inspection
                </h3>
                <p>
                  Headlamp talks directly to the Kubernetes API server (either
                  deployed in-cluster behind an OIDC proxy or run locally as a
                  desktop app reading your <code>kubeconfig</code>). Because it
                  maintains no separate database of cluster state, every screen
                  reflects live API objects:
                </p>
                <ul>
                  <li>
                    <strong>Cluster Map:</strong> Visualizes relationships from
                    Ingress or Gateway down through Services, Deployments,
                    ReplicaSets, and Pods, highlighting unhealthy nodes in red
                    so you spot disconnected selectors or failing pods at a
                    glance.
                  </li>
                  <li>
                    <strong>Events &amp; Pod Detail:</strong> Surfaces{" "}
                    <code>FailedScheduling</code>, <code>ImagePullBackOff</code>
                    , <code>Unhealthy</code> probe warnings, and{" "}
                    <code>OOMKilled</code> termination states alongside previous
                    container logs.
                  </li>
                  <li>
                    <strong>HPA, PDB &amp; Resource Quotas:</strong> Shows
                    current vs. target HPA metrics and whether a namespace hit
                    its CPU or memory quota during scale-up.
                  </li>
                  <li>
                    <strong>Extensible plugins:</strong> Optional Headlamp
                    plugins add Prometheus charts, Flux or Argo CD GitOps sync
                    status, and Helm release history inside the same UI.
                  </li>
                </ul>
              </div>

              <div id="sec-6-2" className="card">
                <h3>
                  6.2 Securing Headlamp with OIDC and least-privilege RBAC
                </h3>
                <p>
                  Because Headlamp proxies requests to the Kubernetes API
                  server, its security depends entirely on how users
                  authenticate and what RBAC roles bind to their identity.
                </p>

                <div className="grid-2" style={{ marginTop: 12 }}>
                  <div className="callout">
                    <h4>Recommended production setup</h4>
                    <ul>
                      <li>
                        <strong>Enable OIDC login</strong> integrated with your
                        central identity provider (such as Keycloak, Okta, or
                        Microsoft Entra ID) with PKCE and short token lifetimes.
                      </li>
                      <li>
                        <strong>Grant read-only by default:</strong> Bind
                        application engineers to a namespace-scoped{" "}
                        <code>Role</code> that allows <code>get</code>,{" "}
                        <code>list</code>, and <code>watch</code> on pods,
                        deployments, services, events, HPAs, and{" "}
                        <code>pods/log</code>.
                      </li>
                      <li>
                        <strong>Exclude Secrets and pod exec:</strong> Omit{" "}
                        <code>secrets</code> and <code>pods/exec</code> from
                        viewer roles so read-only access cannot exfiltrate
                        credentials.
                      </li>
                    </ul>
                  </div>
                  <div className="callout callout--warn">
                    <h4>What never to do</h4>
                    <ul>
                      <li>
                        <strong>No shared ServiceAccount tokens:</strong>{" "}
                        Pasting one long-lived bearer token into Slack destroys
                        audit trails and lets anyone impersonate the service
                        account.
                      </li>
                      <li>
                        <strong>No cluster-admin UI bindings:</strong> Keep
                        mutating deployments in CI/CD or GitOps; do not make
                        Headlamp a manual YAML editor for production.
                      </li>
                      <li>
                        <strong>No public exposure:</strong> Keep Headlamp
                        behind internal VPN or identity-aware proxy with TLS.
                      </li>
                    </ul>
                  </div>
                </div>

                <h4 style={{ marginTop: 14 }}>
                  Worked example: read-only developer Role for Headlamp
                </h4>
                <pre>
                  <code>{`apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
	name: app-observer
	namespace: prod-app
rules:
	- apiGroups: ["", "apps", "autoscaling", "policy", "networking.k8s.io"]
		resources:
			- pods
			- pods/log
			- events
			- deployments
			- replicasets
			- services
			- endpointslices
			- horizontalpodautoscalers
			- poddisruptionbudgets
			- ingresses
		verbs: ["get", "list", "watch"]`}</code>
                </pre>
              </div>
            </div>
          </section>

          {/* ======================================================================
            07 END-TO-END INCIDENT TRIAGE & OBSERVABILITY HYGIENE
            ====================================================================== */}
          <section id="sec-7" className="section">
            <div className="section__head">
              <div className="section__num">07</div>
              <div>
                <h2>End-to-end incident triage &amp; observability hygiene</h2>
                <p className="section__sub">
                  Tools only reduce Mean Time to Recovery (MTTR) when engineers
                  follow a repeatable triage order and keep telemetry volume and
                  cost under control.
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="mental-card">
                <div className="mm-title">
                  Four tools, one repeatable triage sequence
                </div>
                <div className="mm-tree">
                  <div className="mm-tree-head">
                    Incident loop{" "}
                    <span>· shrink the search space at every hop</span>
                  </div>
                  <div className="mm-root">
                    <div className="mm-node-term">SLO page fires</div>
                    <div className="mm-node-desc">
                      alert includes runbook link and service dashboard link
                    </div>
                  </div>
                  <div className="mm-children">
                    <div className="mm-node">
                      <div className="mm-node-term">1. Grafana</div>
                      <div className="mm-node-desc">
                        confirm scope, 5xx %, p99 latency, and start timestamp
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">2. Coroot</div>
                      <div className="mm-node-desc">
                        check deploy marker, service map, SQL latency, and flame
                        graph
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">3. Headlamp</div>
                      <div className="mm-node-desc">
                        verify pod restarts, OOMKills, pending scale-up, or node
                        events
                      </div>
                    </div>
                    <div className="mm-node">
                      <div className="mm-node-term">4. Elasticsearch</div>
                      <div className="mm-node-desc">
                        query exact trace_id for stack trace and failure reason
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mm-rows">
                  <div className="mm-row">
                    <div className="mm-row-label">Shared rule</div>
                    <div className="mm-row-strong">
                      Mitigate user impact first (roll back or scale), then
                      finish deep root-cause analysis from saved telemetry.
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Memory hook</div>
                    <div className="mm-row-strong">
                      &quot;Grafana for impact, Coroot for culprit, Headlamp for
                      cluster, Elastic for proof.&quot;
                    </div>
                  </div>
                  <div className="mm-row">
                    <div className="mm-row-label">Plain talk</div>
                    <div className="mm-row-plain">
                      Jumping straight into Elasticsearch during a major outage
                      is like reading a haystack. Let Grafana and Coroot narrow
                      the problem to one service, one pod, and one{" "}
                      <code>trace_id</code> first.
                    </div>
                  </div>
                </div>
              </div>

              <div id="sec-7-1" className="card">
                <h3>
                  7.1 Tracing a latency incident across Grafana, Coroot,
                  Headlamp, and Elasticsearch
                </h3>
                <div className="scroll-hint">← Swipe to scroll →</div>
                <div className="diagram-wrap" style={{ marginTop: 8 }}>
                  <ToolTriageFlow />
                </div>
                <div className="diagram-caption">
                  Figure 7.1. Follow the four tools in sequence so each step
                  narrows the next one.
                </div>

                <p style={{ marginTop: 12 }}>
                  Walk through a real 6-minute outage on{" "}
                  <code>catalog-api</code>:
                </p>
                <ol style={{ marginTop: 8 }}>
                  <li>
                    <strong>Minute 0 (Alert):</strong> A fast-burn SLO alert
                    fires: <code>catalog-api</code> 5xx errors hit 6% over 5
                    minutes. The alert links directly to the service Grafana
                    dashboard.
                  </li>
                  <li>
                    <strong>Minute 1 (Grafana):</strong> The top RED row shows
                    traffic is normal, <code>GET /v1/items/:id</code> p99 jumped
                    from 90 ms to 2.1 s at 14:10, and errors are HTTP 503. You
                    click an exemplar dot on the p99 chart and copy{" "}
                    <code>trace_id: 4bf92f35...</code>.
                  </li>
                  <li>
                    <strong>Minute 2 (Coroot):</strong> Opening{" "}
                    <code>catalog-api</code> in Coroot shows a deployment marker
                    at 14:08 (<code>v1.1.0</code>). The Service Map turns red on
                    the edge from <code>catalog-api</code> to{" "}
                    <code>postgres</code>. Coroot&apos;s Postgres inspection
                    flags a new unindexed query doing sequential scans, and the
                    CPU flame graph confirms threads blocked waiting on DB
                    connections.
                  </li>
                  <li>
                    <strong>Minute 3 (Headlamp):</strong> In Headlamp, the{" "}
                    <code>prod-app</code> Cluster Map shows all 4{" "}
                    <code>catalog-api</code> pods running, 2 pods flapping on
                    readiness probes (DB health check failing under pool
                    starvation), and HPA scaling toward <code>maxReplicas</code>
                    . No nodes are OOM or cordoned.
                  </li>
                  <li>
                    <strong>Minute 4 (Elasticsearch):</strong> Filtering{" "}
                    <code>trace_id: &quot;4bf92f35...&quot;</code> returns the
                    exact JSON log line:{" "}
                    <code>SQLTransientConnectionException</code> after 1,800 ms
                    waiting on HikariCP.
                  </li>
                  <li>
                    <strong>Minute 5 (Mitigate):</strong> Because{" "}
                    <code>v1.1.0</code> caused the unindexed query and the
                    schema change was backward-compatible, you run{" "}
                    <code>helm rollback</code> to <code>v1.0.0</code>. Within 90
                    seconds, Grafana p99 drops back to 90 ms and Coroot clears
                    the SLO violation.
                  </li>
                </ol>
              </div>

              <div id="sec-7-2" className="card">
                <h3>7.2 Sampling, retention, and controlling telemetry cost</h3>
                <p>
                  Unchecked observability pipelines can cost more than the
                  production workloads they monitor. Four controls keep storage
                  and ingest bills predictable without blinding on-call:
                </p>
                <div className="scroll-hint" style={{ marginTop: 10 }}>
                  ← Swipe to scroll →
                </div>
                <div className="table-wrap" style={{ marginTop: 8 }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Cost driver</th>
                        <th>How it spirals</th>
                        <th>Control to apply</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Verbose INFO / DEBUG logs</strong>
                        </td>
                        <td>
                          Health-check logs and full HTTP body dumps generate
                          terabytes per day in Elasticsearch.
                        </td>
                        <td>
                          Drop <code>/actuator/health</code> logs at the
                          collector, keep prod at <code>INFO</code> or{" "}
                          <code>WARN</code>, and cap hot retention to 7 days.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Trace volume</strong>
                        </td>
                        <td>
                          Storing 100% of fast 200 OK traces floods ClickHouse
                          or Tempo.
                        </td>
                        <td>
                          Use <strong>tail-based sampling</strong> in the OTel
                          Collector: keep 100% of errors and slow traces (p99+),
                          and sample 1% to 5% of healthy traffic.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Metric cardinality</strong>
                        </td>
                        <td>
                          Unbounded labels (user IDs, raw paths, pod IPs) blow
                          up Prometheus RAM.
                        </td>
                        <td>
                          Enforce relabel drop rules and per-service series
                          limits in Prometheus scrape configs.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>PII and secret leaks</strong>
                        </td>
                        <td>
                          Tokens, passwords, or emails accidentally logged into
                          Elasticsearch become a compliance incident.
                        </td>
                        <td>
                          Scrub <code>Authorization</code> headers and PII
                          fields in both the app logger and the log collector
                          pipeline.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================================
            08 PRODUCTION DEFAULTS
            ====================================================================== */}
          <section id="sec-8" className="section">
            <div className="section__head">
              <div className="section__num">08</div>
              <div>
                <h2>Production defaults</h2>
                <p className="section__sub">
                  Baseline settings across Prometheus, Grafana, Elasticsearch,
                  Coroot, and Headlamp. Deviate only when you have a measured
                  reason.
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
                      <strong>Log format</strong>
                    </td>
                    <td>
                      Single-line JSON to <code>stdout</code> with{" "}
                      <code>trace_id</code> and <code>span_id</code>
                    </td>
                    <td>Multi-line plain text or local disk log files</td>
                    <td>
                      Eliminates regex parsing bugs and enables exact trace
                      correlation.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Elasticsearch storage</strong>
                    </td>
                    <td>
                      Data streams + ILM rollover (50 GB / 7d hot, 30d warm,
                      auto-delete)
                    </td>
                    <td>Manual daily indexes per service with no expiry</td>
                    <td>
                      Keeps shard sizes in the 10 to 50 GB sweet spot and stops
                      heap exhaustion.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Elasticsearch mappings</strong>
                    </td>
                    <td>
                      <code>keyword</code> for IDs/enums, <code>flattened</code>{" "}
                      for arbitrary maps
                    </td>
                    <td>Unbounded dynamic mapping on raw payloads</td>
                    <td>
                      Prevents mapping explosions that reject logs and stall
                      cluster state.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Prometheus labels</strong>
                    </td>
                    <td>
                      Low-cardinality labels: <code>service</code>,{" "}
                      <code>env</code>, normalized route template
                    </td>
                    <td>
                      <code>user_id</code>, <code>trace_id</code>, or raw URLs
                      with IDs
                    </td>
                    <td>
                      Protects Prometheus memory and query speed from series
                      explosions.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Latency measurement</strong>
                    </td>
                    <td>
                      Histograms aggregated across pods with{" "}
                      <code>histogram_quantile(0.95 / 0.99)</code>
                    </td>
                    <td>Average latency or pre-computed per-pod summaries</td>
                    <td>
                      Averages hide tail latency; per-pod summaries cannot be
                      aggregated.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Paging alerts</strong>
                    </td>
                    <td>
                      Multi-window SLO burn-rate or 5xx/latency symptom alerts
                      with <code>runbook_url</code>
                    </td>
                    <td>Paging on CPU &gt; 80% or single-minute spikes</td>
                    <td>
                      Pages on-call only when users feel impact, preventing
                      alert fatigue.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Coroot &amp; OpenTelemetry</strong>
                    </td>
                    <td>
                      Coroot eBPF DaemonSet cluster-wide + OTel agent on app
                      services
                    </td>
                    <td>
                      Relying on manual instrumentation alone for third-party
                      pods
                    </td>
                    <td>
                      Gives automatic service maps and flame graphs plus async
                      trace propagation.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Trace sampling</strong>
                    </td>
                    <td>
                      Tail-based sampling: 100% errors &amp; slow traces, 1% to
                      5% healthy traffic
                    </td>
                    <td>100% tracing of all 200 OK traffic at high RPS</td>
                    <td>
                      Captures every failure while cutting trace storage costs
                      by 90%+.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Headlamp access</strong>
                    </td>
                    <td>
                      In-cluster with OIDC login and read-only RBAC excluding
                      Secrets and exec
                    </td>
                    <td>Shared cluster-admin ServiceAccount token</td>
                    <td>
                      Preserves per-user audit trails and prevents accidental
                      live edits.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ======================================================================
            09 PRODUCTION OBSERVABILITY CHECKLIST
            ====================================================================== */}
          <section id="sec-9" className="section">
            <div className="section__head">
              <div className="section__num">09</div>
              <div>
                <h2>Production observability checklist</h2>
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
                    1. JSON logs carry trace_id, span_id, and zero PII
                  </strong>
                  Confirm pods emit single-line JSON to <code>stdout</code>,
                  strip tokens and secrets before shipping, and drop noisy
                  health-probe access logs.
                </li>
                <li>
                  <strong>
                    2. Elasticsearch data stream has ILM and mapping guards
                  </strong>
                  Verify rollover policies (50 GB or 7 days hot), explicit
                  retention expiry, and <code>flattened</code> or disabled
                  dynamic mapping on free-form JSON objects.
                </li>
                <li>
                  <strong>
                    3. Prometheus metrics use bounded labels and histograms
                  </strong>
                  Confirm route templates replace raw IDs, histograms cover key
                  SLO latency buckets, and scrape endpoints report cleanly
                  without high-cardinality warnings.
                </li>
                <li>
                  <strong>
                    4. Grafana RED dashboard provisioned in Git with drilldowns
                  </strong>
                  Verify the service appears in the standardized RED dashboard
                  with exemplars or data links wired to traces and
                  Elasticsearch.
                </li>
                <li>
                  <strong>
                    5. Paging alerts fire on user symptoms and link to a runbook
                  </strong>
                  Confirm every paging rule uses SLO burn rates or sustained
                  5xx/latency windows (<code>for:</code> duration) and includes{" "}
                  <code>runbook_url</code>.
                </li>
                <li>
                  <strong>
                    6. Coroot eBPF agent discovers the service and its
                    dependencies
                  </strong>
                  Verify the service appears on the Coroot Service Map with
                  downstream DB/cache edges, SLO checks, and continuous CPU
                  flame graphs active.
                </li>
                <li>
                  <strong>
                    7. Headlamp enforces OIDC login and read-only RBAC
                  </strong>
                  Confirm engineers can inspect pods, events, logs, and HPAs in
                  their namespace without access to Kubernetes Secrets or{" "}
                  <code>pods/exec</code>.
                </li>
                <li>
                  <strong>8. Full 4-tool triage path tested in staging</strong>
                  Trigger a synthetic error in staging and verify you can jump
                  from Grafana to Coroot, Headlamp, and the exact Elasticsearch
                  log line in under two minutes.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* SUMMARY */}
        <TopicOverview
          lead="Good observability turns 2 AM guesswork into a four-step loop: measure user impact in Grafana, isolate the culprit in Coroot, check live cluster state in Headlamp, and confirm the exact error in Elasticsearch."
          basics={{
            goalsTitle: "What observability gives you",
            goals: [
              [
                "Detection",
                "Know when users feel errors or slowness before support tickets arrive.",
              ],
              [
                "Localization",
                "Narrow a multi-service outage to one failing dependency, pod, or query in minutes.",
              ],
              [
                "Explanation",
                "Read the exact stack trace, kernel stall, or hot function behind a novel bug.",
              ],
              [
                "Verification",
                "Confirm that a deploy or rollback actually restored latency and error budgets.",
              ],
            ],
            ideasTitle: "The ideas behind it",
            ideas: [
              {
                icon: "gauge",
                name: "Metrics",
                text: "Cheap numeric counters and histograms in Prometheus and Grafana show when something breaks and how many users feel it.",
                but: "aggregates cannot tell you why one specific request failed.",
              },
              {
                icon: "logs",
                name: "Structured logs",
                text: "Indexed JSON events in Elasticsearch capture exact error messages, query details, and stack traces.",
                but: "searching gigabytes of logs across ten services is slow without knowing which hop stalled.",
              },
              {
                icon: "trace",
                name: "Traces & eBPF",
                text: "OpenTelemetry traces and Coroot eBPF maps follow requests across services, databases, and CPU flame graphs.",
                but: "seeing a slow pod still does not show whether Kubernetes evicted it or blocked its rollout.",
              },
              {
                icon: "radar",
                name: "Live cluster state",
                text: "Headlamp surfaces real-time pod events, probe failures, HPAs, and Helm revisions under user RBAC.",
                but: "four dashboards only help if alerts page on symptoms and link straight to the right view.",
              },
            ],
          }}
          topicsTitle="How the four tools work together"
          topics={[
            {
              title: "Telemetry foundations (RED & USE)",
              summary:
                "Measure user symptoms with RED and infrastructure health with USE, connected by trace_id.",
              points: [
                "Use histograms and p95/p99 percentiles instead of averages, and keep Prometheus labels low-cardinality.",
                "Stamp every JSON stdout log line with trace_id and span_id via W3C traceparent propagation.",
              ],
            },
            {
              title: "Elasticsearch log search",
              summary:
                "Pair data streams and ILM tiers with keyword fields and strict mapping guards.",
              points: [
                "Roll backing indexes at 50 GB or 7 days across Hot, Warm, and Delete tiers to keep shards 10 to 50 GB.",
                "Map free-form JSON objects as flattened to prevent mapping explosions, and filter KQL by keyword fields first.",
              ],
            },
            {
              title: "Grafana dashboards & SLO alerting",
              summary:
                "Put user-facing RED panels on row one and page on multi-window error-budget burn rates.",
              points: [
                "Always sum histogram buckets before calling histogram_quantile, and wire exemplars to jump straight to traces.",
                "Replace noisy CPU thresholds with fast-burn paging alerts and slow-burn ticket alerts linked to runbooks.",
              ],
            },
            {
              title: "Coroot & Linux eBPF",
              summary:
                "Observe every container from the kernel with zero app code changes.",
              points: [
                "coroot-node-agent builds live service maps, detects SQL/DNS/throttling issues, and captures continuous CPU flame graphs.",
                "Combine Coroot eBPF with OpenTelemetry agents to preserve trace context across async Kafka queues.",
              ],
            },
            {
              title: "Headlamp Kubernetes UI",
              summary:
                "Give teams safe, real-time visibility into workloads, events, logs, and Cluster Map topology.",
              points: [
                "Inspect pending pods, OOMKills, failing readiness probes, HPAs, and Helm releases without raw CLI friction.",
                "Enforce OIDC authentication and read-only RBAC excluding Secrets and pods/exec in production.",
              ],
            },
            {
              title: "Incident triage & cost hygiene",
              summary:
                "Follow a fixed four-tool order during outages and cap telemetry growth proactively.",
              points: [
                "Move from Grafana (impact) to Coroot (bottleneck) to Headlamp (cluster events) to Elasticsearch (exact log).",
                "Control spend with tail-based trace sampling, health-check log drops, PII scrubbing, and cardinality limits.",
              ],
            },
          ]}
          changes={[
            {
              job: "Alerting strategy",
              before: "Page on static CPU > 80% or disk alerts",
              now: "Multi-window SLO error-budget burn rates",
              why: "Wakes on-call only when users feel sustained impact.",
            },
            {
              job: "Latency tracking",
              before: "Average response time per minute",
              now: "Histogram p95 and p99 with trace exemplars",
              why: "Exposes tail latency spikes that averages completely hide.",
            },
            {
              job: "Log format & storage",
              before: "Plain-text files with manual daily indexes",
              now: "JSON stdout + Elasticsearch data streams + ILM",
              why: "Parses cleanly, correlates by trace_id, and prevents shard sprawl.",
            },
            {
              job: "Service dependency mapping",
              before: "Stale wiki diagrams and manual SDKs",
              now: "Coroot eBPF live maps + continuous flame graphs",
              why: "Auto-discovers every service, DB, and hot function in real time.",
            },
            {
              job: "Trace retention",
              before: "Random head sampling or storing 100% of traces",
              now: "Tail-based sampling (100% errors/slow, 1-5% normal)",
              why: "Never drops an outage trace while slashing storage spend.",
            },
            {
              job: "Cluster web access",
              before: "Shared cluster-admin token in legacy dashboards",
              now: "Headlamp with OIDC login and read-only RBAC",
              why: "Enforces least privilege and per-user Kubernetes audit trails.",
            },
          ]}
          compare={{
            title: "Which tool to open during an incident",
            head: [
              "Tool",
              "Primary signal",
              "Needs app SDK",
              "Shows live K8s events",
              "Shows stack / SQL root cause",
              "Best moment to open",
            ],
            rows: [
              [
                "Grafana",
                "Prometheus metrics & SLOs",
                "Partly (/metrics)",
                "No",
                "No (links out)",
                "First: gauge impact & timing",
              ],
              [
                "Coroot",
                "eBPF maps, profiles & OTel",
                "No",
                "Partly (restarts/OOM)",
                "Yes (flame graph & SQL)",
                "Second: isolate bottleneck",
              ],
              [
                "Headlamp",
                "Live Kubernetes API state",
                "No",
                "Yes",
                "No (shows pod logs)",
                "Third: check pods, nodes & YAML",
              ],
              [
                "Elasticsearch",
                "Indexed JSON logs",
                "No (JSON stdout)",
                "Only if shipped",
                "Yes (exact error & stack)",
                "Fourth: read logs by trace_id",
              ],
            ],
          }}
          lists={[
            {
              title: "Triage a latency spike, in order",
              ordered: true,
              rows: [
                [
                  "Grafana",
                  "Check RED row, confirm p99 jump, grab exemplar trace_id.",
                ],
                [
                  "Coroot",
                  "Check deploy marker, red service-map edge, and flame graph.",
                ],
                [
                  "Headlamp",
                  "Inspect Cluster Map, pod events, OOMKills, and HPA state.",
                ],
                [
                  "Elasticsearch",
                  "Query exact trace_id in KQL to confirm the stack trace.",
                ],
                [
                  "Mitigate",
                  "Roll back or scale first; write post-incident fixes after.",
                ],
              ],
            },
            {
              title: "Easy to mix up",
              rows: [
                [
                  "Monitoring vs. observability",
                  "Monitoring tracks known thresholds; observability explains unknown failures.",
                ],
                [
                  "RED vs. USE",
                  "RED measures request-driven services; USE measures hardware and pools.",
                ],
                [
                  "Keyword vs. text",
                  "Keyword matches exact IDs fast; text tokenizes prose for full-text search.",
                ],
                [
                  "Head vs. tail sampling",
                  "Head decides at request start; tail keeps all errors and slow traces at the end.",
                ],
              ],
            },
            {
              title: "Words you will meet",
              rows: [
                [
                  "SLI / SLO",
                  "Measured reliability indicator / target percentage over a rolling window.",
                ],
                [
                  "ILM",
                  "Elasticsearch Index Lifecycle Management across Hot, Warm, Cold, and Delete.",
                ],
                [
                  "eBPF",
                  "Sandboxed Linux kernel programs that observe sockets, syscalls, and CPU stacks.",
                ],
                [
                  "Exemplar",
                  "A sample trace_id attached to a Prometheus histogram bucket for drilldown.",
                ],
              ],
            },
          ]}
          never={[
            "Put unbounded IDs like user_id or raw URL paths into Prometheus metric labels",
            "Page on-call on high CPU alone when error rate and latency are healthy",
            "Ship raw unmapped JSON objects or PII into Elasticsearch without mapping and scrubbing rules",
            "Expose Headlamp in production using a shared cluster-admin ServiceAccount token",
          ]}
          takeaway="Observability works best as a connected system, not four isolated dashboards. Keep metrics low-cardinality for fast SLO alerts in Grafana, let Coroot eBPF expose live dependencies and CPU hotspots automatically, inspect cluster truth safely in Headlamp, and use trace_id to land on the exact JSON error log in Elasticsearch."
        />
      </main>
    </>
  );
}
