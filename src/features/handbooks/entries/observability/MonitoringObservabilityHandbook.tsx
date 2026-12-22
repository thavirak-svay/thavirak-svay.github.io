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
import { MONITORING_OBSERVABILITY_ROADMAP } from "./roadmap";
import {
  BurnRateAlert,
  EbpfObservation,
  LogLifecycle,
  SignalCorrelation,
  TelemetryPipeline,
  ToolTriageFlow,
} from "./diagrams/ObservabilityDiagrams";

const { Hero, Section, Card } = handbookParts("observability");

export function MonitoringObservabilityHandbook() {
  return (
    <>
      <Hero>
        A guide for engineers who run services on Kubernetes. It covers metrics,
        logs, traces, profiles, SLO alerting, incident triage, and telemetry
        cost. The examples use OpenTelemetry, Prometheus, Grafana,
        Elasticsearch, Coroot, and Headlamp.
      </Hero>

      <main>
        <TopicRoadmap
          lead="Follow the line from the four signals to incident response. Each box opens the section that explains it."
          stages={MONITORING_OBSERVABILITY_ROADMAP}
        />
        <div className="container">
          <Section
            id="sec-1"
            lead="Monitoring tells you when a known failure happens. Observability lets you ask new questions about a failure you did not predict."
          >
            <MentalModel
              title={"Four signals, four questions"}
              topic={"Production telemetry"}
              note={"more detail costs more to store"}
              root={[
                "Running service",
                "emits telemetry linked by trace_id and pod labels",
              ]}
              parts={[
                ["Metrics", "cheap numbers over time: is something broken?"],
                ["Logs", "events in JSON: what exactly happened?"],
                [
                  "Traces",
                  "one request across services: where did the time go?",
                ],
                ["Profiles", "CPU use by function: which code used it?"],
              ]}
              rule={
                "Start with metrics to measure the impact, then use traces, profiles, and logs to find the cause."
              }
              hook={
                "Metrics alert, traces locate, profiles pinpoint, logs explain."
              }
              plain={
                "You move from cheap and broad to expensive and exact. Each step cuts down what the next one has to search."
              }
            />
            <Card id="sec-1-1">
              <p>
                <strong>Monitoring</strong> compares known signals with
                thresholds. <strong>Observability</strong> is how well you can
                explain the state of a system from the data it already emits.
                Three frameworks tell you what to measure first:
              </p>
              <Table
                head={["Framework", "Best for", "Signals"]}
                rows={[
                  [
                    "Four golden signals",
                    "User-facing services",
                    "Latency, traffic, errors, and saturation",
                  ],
                  [
                    "RED method",
                    "Services that answer requests",
                    "Rate, errors, and duration",
                  ],
                  [
                    "USE method",
                    "Resources, such as a CPU, disk, or connection pool",
                    "Utilization, saturation, and errors",
                  ],
                ]}
              />
              <p>
                <strong>Saturation</strong> means work that has to wait, such as
                a queue or a full connection pool. It often rises before users
                notice anything.
              </p>
            </Card>
            <Card id="sec-1-2">
              <p>
                Four tools each cover one part of the picture. The examples
                follow one service, <code>catalog-api</code>, in the namespace{" "}
                <code>prod-app</code>. You can swap a tool, as long as something
                still answers its question.
              </p>
              <Figure caption="Figure 1.1. Pods, the Linux kernel, and the Kubernetes API each feed a different tool.">
                <TelemetryPipeline />
              </Figure>
              <Table
                head={[
                  "Tool",
                  "Role",
                  "Question it answers",
                  "What it cannot tell you",
                ]}
                rows={[
                  [
                    "Grafana with Prometheus",
                    "Dashboards, PromQL, SLOs, and alerts",
                    "Are users affected, how many, and since when?",
                    "Why one specific request failed.",
                  ],
                  [
                    "Coroot",
                    "eBPF service map and continuous profiling",
                    "Which service, query, or function is slow?",
                    "What the request meant to the business.",
                  ],
                  [
                    "Headlamp",
                    "Web UI for the live Kubernetes cluster",
                    "What is Kubernetes doing to the pods right now?",
                    "What happened last week. Events expire.",
                  ],
                  [
                    "Elasticsearch with Kibana",
                    "Central search for structured logs",
                    "What exactly did the application report?",
                    "Anything the application did not log.",
                  ],
                ]}
              />
            </Card>
          </Section>
          <Section
            id="sec-2"
            lead="Dashboards and log search are only as good as the telemetry that pods emit. Use histograms, keep labels bounded, and put a trace_id on every log line."
          >
            <MentalModel
              title={"One trace_id connects every tool"}
              topic={"Correlation"}
              note={"move across signals without guessing"}
              root={[
                "Incoming request",
                "gets a 128-bit trace_id in the W3C traceparent header",
              ]}
              parts={[
                [
                  "Metric exemplar",
                  "attaches a sample trace_id to a histogram bucket",
                ],
                [
                  "Span propagation",
                  "passes traceparent on through HTTP, gRPC, and Kafka headers",
                ],
                ["JSON log fields", "carry trace_id and span_id on every line"],
              ]}
              rule={
                "High-cardinality IDs belong in logs and traces. Only low-cardinality labels belong in metrics."
              }
              hook={"Metrics for trends, trace_id for the jump to logs."}
              plain={
                "Without a shared trace_id, you match timestamps by eye across several services."
              }
            />
            <Card id="sec-2-1">
              <p>
                Prometheus scrapes numeric metrics over HTTP, for example from{" "}
                <code>/actuator/prometheus</code>. Three metric types cover
                almost every need:
              </p>
              <Table
                head={["Metric type", "Use it for", "Common mistake"]}
                rows={[
                  [
                    "Counter",
                    "Things that only add up, such as requests and errors.",
                    <>
                      Graphing the raw value. It resets to zero on every
                      restart, so wrap it in <code>rate()</code>.
                    </>,
                  ],
                  [
                    "Gauge",
                    "Values that rise and fall, such as queue depth and connections in use.",
                    "Trusting it for short spikes. Anything between two scrapes is invisible.",
                  ],
                  [
                    "Histogram",
                    "Durations and sizes that you need as percentiles.",
                    "Using a summary instead. You cannot combine its percentiles across pods.",
                  ],
                ]}
              />
              <h4>Percentiles, not averages</h4>
              <p>
                An average hides slow requests. If 98% of requests take 20 ms
                and 2% take 4 seconds, the average is about 100 ms and looks
                healthy. Track p95 and p99 from a{" "}
                <a href="https://prometheus.io/docs/practices/histograms/">
                  histogram
                </a>
                , which you can add up across pods.
              </p>
              <p>
                Percentiles are estimated inside a bucket, so the bucket edges
                decide how accurate they are. Put one edge exactly on your
                latency target. In Spring Boot, histogram buckets are off until
                you ask for them:
              </p>
              <Code>{`management:
  metrics:
    distribution:
      percentiles-histogram:
        "[http.server.requests]": true
      slo:
        "[http.server.requests]": 100ms, 500ms, 1s`}</Code>
              <h4>How to check it</h4>
              <p>
                Open <code>/actuator/prometheus</code> and look for{" "}
                <code>http_server_requests_seconds_bucket</code>. If only{" "}
                <code>_count</code> and <code>_sum</code> are there, every
                percentile panel stays empty.
              </p>
            </Card>
            <Card id="sec-2-2">
              <p>
                <strong>Cardinality</strong> is the number of different label
                values. Every combination is its own time series, and Prometheus
                keeps active series in memory. A label with a user ID or a raw
                URL can create millions of them and bring the server down. Use
                the route template, <code>/v1/items/:id</code>, and put the ID
                in the log line.
              </p>
              <p>
                Set <code>sample_limit</code> on scrape jobs as a safety net.
                Know how it fails, though. When a target goes over the limit,
                Prometheus{" "}
                <a href="https://prometheus.io/docs/prometheus/latest/configuration/configuration/">
                  drops the whole scrape
                </a>
                , not only the extra series. Alert on <code>up == 0</code> so
                that you notice.
              </p>
              <h4>How to check it</h4>
              <p>
                List the metrics with the most series. Run it on a quiet server,
                because it reads all of them:
              </p>
              <Code>{`topk(10, count by (__name__) ({__name__=~".+"}))`}</Code>
            </Card>
            <Card id="sec-2-3">
              <p>
                Write each log event as one line of JSON to <code>stdout</code>.
                The container runtime stores it and a collector on each node
                ships it. Files inside the container are lost when the pod goes
                away, and stack traces split over many lines arrive as many
                separate events.
              </p>
              <Code>{`{
	"timestamp": "2026-12-21T09:14:22.418Z",
	"level": "ERROR",
	"service": "catalog-api",
	"env": "prod",
	"trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
	"span_id": "00f067aa0ba902b7",
	"http_route": "/v1/items/:id",
	"http_status": 503,
	"duration_ms": 1842,
	"msg": "postgres connection pool exhausted",
	"error_type": "SQLTransientConnectionException"
}`}</Code>
              <p>
                Fix the name, type, and unit of each shared field. Suppose one
                service sends <code>duration_ms</code> as <code>1842</code> and
                another sends <code>&quot;1.8s&quot;</code> to the same index.
                The first value sets the type, and Elasticsearch rejects events
                that do not fit it. Those errors are missing exactly when you
                search for them.
              </p>
              <p>
                Never log passwords, tokens, or personal data. Remove them in
                the application, where the code knows what each value is. Use
                the collector as a second filter, not the only one.
              </p>
              <h4>How to check it</h4>
              <p>
                Pick one line from each service in Kibana. The{" "}
                <code>service</code>, <code>level</code>, and{" "}
                <code>trace_id</code> fields should be filled in and spelled the
                same way everywhere. Then check the collector&apos;s own logs
                for rejected documents.
              </p>
            </Card>
            <Card id="sec-2-4">
              <p>
                A <strong>trace</strong> is one request, and each step in it is
                a <strong>span</strong>. A trace works only if every service
                passes the ID along, which is called{" "}
                <strong>context propagation</strong>. OpenTelemetry (OTel) does
                this with the W3C <code>traceparent</code> header. It can also
                add the same <code>trace_id</code> to your logs. You can then
                move from a slow request to its log lines with one search.
              </p>
              <Figure caption="Figure 2.1. One trace_id links a latency graph, a slow span, and the matching log line.">
                <SignalCorrelation />
              </Figure>
              <p>
                Traces usually break where work changes hands. Look first at
                message queues, custom thread pools, and proxies that remove
                unknown headers. The sign is a trace that stops halfway, next to
                a second trace that starts without a parent.
              </p>
              <h4>Exemplars: from a graph to a trace</h4>
              <p>
                An <strong>exemplar</strong> attaches a sample{" "}
                <code>trace_id</code> to a histogram bucket, so a point on the
                graph opens a real request. Prometheus stores exemplars only
                with{" "}
                <a href="https://prometheus.io/docs/prometheus/latest/feature_flags/">
                  <code>--enable-feature=exemplar-storage</code>
                </a>
                . Without the flag, the graph shows no points.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-3"
            lead="Elasticsearch makes a large volume of JSON logs searchable. Keep it fast with data streams, strict mappings, and index lifecycle management."
          >
            <MentalModel
              title={"Parse once, roll over, expire on schedule"}
              topic={"Log pipeline"}
              note={"from stdout to a searchable data stream"}
              root={[
                "Pod stdout (JSON)",
                "stored on the node by the container runtime",
              ]}
              parts={[
                [
                  "Collector DaemonSet",
                  "parses the JSON, removes personal data, and adds pod labels",
                ],
                [
                  "Data stream and ILM",
                  "rolls indexes over, moves them from hot to warm, then deletes them",
                ],
                [
                  "KQL search",
                  "filters on keyword fields first, then searches the message text",
                ],
              ]}
              rule={
                "Filter on exact keyword fields such as service, level, and trace_id before you search free text."
              }
              hook={"Filter on keywords first. Let ILM delete old logs."}
              plain={
                "Most trouble comes from two sources: too many fields, or too many tiny shards."
              }
            />
            <Card id="sec-3-1">
              <p>
                Elasticsearch stores a field in two ways. An{" "}
                <strong>inverted index</strong> maps each term to the documents
                that contain it, for search. <strong>Doc values</strong> store
                the values by column, for sorting and aggregations.
              </p>
              <p>
                Write logs to a{" "}
                <a href="https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management/index-lifecycle">
                  data stream with an index lifecycle management (ILM) policy
                </a>
                , not to an index named by date. Daily indexes give a quiet
                service hundreds of tiny shards and a busy one shards that are
                too large to move.
              </p>
              <Figure caption="Figure 3.1. ILM rolls indexes over by size or age, moves them from the hot tier to the warm tier, and deletes them. The cold tier is optional.">
                <LogLifecycle />
              </Figure>
              <Code>{`PUT _ilm/policy/app-logs
{
	"policy": {
		"phases": {
			"hot": {
				"actions": {
					"rollover": { "max_primary_shard_size": "50gb", "max_age": "7d" }
				}
			},
			"warm": {
				"actions": { "forcemerge": { "max_num_segments": 1 } }
			},
			"delete": {
				"min_age": "30d",
				"actions": { "delete": {} }
			}
		}
	}
}`}</Code>
              <Warning title="Retention counts from rollover, not from the log line">
                This policy keeps some lines for 37 days, not 30. An index can
                take writes for 7 days, and its 30 days start only after that.
                If a rule says 30 days at most, set <code>min_age</code> to{" "}
                <code>23d</code>.
              </Warning>
              <h4>How to check it</h4>
              <p>
                Run <code>GET logs-*/_ilm/explain?only_errors=true</code>. A
                policy that is stuck on an error deletes nothing, and the first
                visible symptom is often a full disk.
              </p>
            </Card>
            <Card id="sec-3-2">
              <p>
                Elasticsearch creates a field for every new JSON key it sees. A
                service that logs a map keyed by user ID adds a field per user.
                This is a <strong>mapping explosion</strong>. An index allows{" "}
                <a href="https://www.elastic.co/docs/reference/elasticsearch/index-settings/mapping-limit">
                  1,000 fields by default
                </a>
                . Past that, it rejects events with new keys unless{" "}
                <code>ignore_dynamic_beyond_limit</code> is on.
              </p>
              <ul>
                <li>
                  <strong>Identifiers.</strong> Map <code>service</code>,{" "}
                  <code>trace_id</code>, and pod names as <code>keyword</code>.
                </li>
                <li>
                  <strong>Messages.</strong> Map <code>msg</code> and stack
                  traces as <code>text</code> so you can search the words in
                  them.
                </li>
                <li>
                  <strong>Free-form objects.</strong> Map headers and payloads
                  as <code>flattened</code>, which counts as one field.
                </li>
              </ul>
              <p>
                Aim for{" "}
                <a href="https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/size-shards">
                  shards between 10 GB and 50 GB
                </a>
                , with fewer than 200 million documents each. Older guides limit
                you to 20 shards per GB of heap. Elastic{" "}
                <a href="https://www.elastic.co/blog/how-many-shards-should-i-have-in-my-elasticsearch-cluster">
                  dropped that rule in version 8.3
                </a>
                .
              </p>
              <h4>How to check it</h4>
              <p>
                Run <code>GET _cat/shards?v=true&amp;s=store:desc</code> and
                look at both ends of the list. Very large shards need an earlier
                rollover. A long tail of tiny ones means too many data streams.
              </p>
            </Card>
            <Card id="sec-3-3">
              <p>
                Narrow the time range first, then filter on <code>keyword</code>{" "}
                fields, and search free text last. These four queries in Kibana
                Query Language (KQL) cover most incidents:
              </p>
              <Code>{`# One request across every service
trace_id: "4bf92f3577b34da6a3ce929d0e0e4736"

# Server errors from one service
service: "catalog-api" and env: "prod" and http_status >= 500

# Slow requests, without health checks
service: "catalog-api" and duration_ms > 1000 and not http_route: /actuator*

# One error type on the pods of one ReplicaSet
kubernetes.pod.name: catalog-api-7d9f* and error_type: "SQLTransientConnectionException"`}</Code>
              <p>
                Leave quotation marks off a wildcard. Inside quotes,{" "}
                <a href="https://www.elastic.co/docs/reference/query-languages/kql">
                  KQL treats the asterisk as a plain character
                </a>
                , so <code>&quot;catalog-api-7d9f*&quot;</code> finds nothing
                and shows no error. Avoid a leading wildcard such as{" "}
                <code>*timeout</code>, which has to check every term in the
                field.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-4"
            lead="Grafana shows metrics, logs, and traces in one place. Its alerts should page someone only when users are affected and a person can act."
          >
            <MentalModel
              title={"Symptoms at the top, causes below"}
              topic={"Service dashboard"}
              note={"read from top to bottom"}
              root={[
                "Row 1: users (RED and SLO)",
                "request rate, error ratio, p95 and p99, error budget left",
              ]}
              parts={[
                [
                  "Row 2: dependencies",
                  "query time, connection pool wait, Kafka lag, downstream calls",
                ],
                [
                  "Row 3: runtime (USE)",
                  "CPU throttling, heap, garbage collection, restarts",
                ],
                ["Row 4: links", "traces, Coroot, logs, and the runbook"],
              ]}
              rule={
                "Page only on symptoms that users feel, and keep dashboards as code in Git."
              }
              hook={"Page on symptoms, diagnose with causes."}
              plain={
                "If an alert needs no action, people start to ignore alerts."
              }
            />
            <Card id="sec-4-1">
              <p>
                Give every service the same dashboard, kept in Git and filtered
                by variables. On-call engineers then know where to look, even
                for a service they have never opened.
              </p>
              <p>
                Put user impact at the top and causes below. These PromQL
                queries fill the first and third rows:
              </p>
              <Code>{`# Requests per second, by route
sum by (uri) (rate(http_server_requests_seconds_count{job="catalog-api"}[5m]))

# Share of requests that fail
sum(rate(http_server_requests_seconds_count{job="catalog-api", status=~"5.."}[5m]))
	/ sum(rate(http_server_requests_seconds_count{job="catalog-api"}[5m]))

# p95 latency: add the buckets first, then take the percentile
histogram_quantile(
	0.95,
	sum by (le) (rate(http_server_requests_seconds_bucket{job="catalog-api"}[5m]))
)

# Share of CPU periods in which the container was throttled
sum by (pod) (rate(container_cpu_cfs_throttled_periods_total{namespace="prod-app", pod=~"catalog-api.*"}[5m]))
	/ sum by (pod) (rate(container_cpu_cfs_periods_total{namespace="prod-app", pod=~"catalog-api.*"}[5m]))`}</Code>
              <p>
                Mark each deploy on every panel. &quot;Did something
                change?&quot; is the first question in most incidents, and a
                vertical line answers it.
              </p>
            </Card>
            <Card id="sec-4-2">
              <h4>Symptoms vs. causes</h4>
              <p>
                High CPU is not a problem if requests are still fast and
                successful. Page on what users feel: errors, slowness, and
                missing traffic. Keep CPU, memory, and restarts on the dashboard
                as clues.
              </p>
              <p>
                Some causes do deserve a page, because users will feel them soon
                and the fix takes time. A disk that fills up tonight and a
                certificate that expires tomorrow are both good examples.
              </p>
              <p>
                Before you add an alert, write down what the person should do
                when it fires. If the answer is &quot;watch it&quot;, make it a
                dashboard panel. Link every paging alert to a runbook.
              </p>
              <h4>SLI, SLO, and error budget</h4>
              <p>
                A <strong>service level indicator (SLI)</strong> is what you
                measure, such as the share of requests that succeed. A{" "}
                <strong>service level objective (SLO)</strong> is the target,
                such as 99.9% over 30 days. The other 0.1% is the{" "}
                <strong>error budget</strong>, about 43 minutes of full outage.
                The <strong>burn rate</strong> says how fast you use it up. At
                1x, it lasts exactly 30 days.
              </p>
              <Figure caption="Figure 4.1. Multi-window burn-rate alerts. Fast burns page someone. A slow leak becomes a ticket.">
                <BurnRateAlert />
              </Figure>
              <p>
                These are the{" "}
                <a href="https://sre.google/workbook/alerting-on-slos/">
                  windows Google recommends for a 99.9% target
                </a>
                . Each <strong>multi-window</strong> alert needs both windows to
                be over the limit. The long one ignores short blips, and the
                short one clears the alert soon after the errors stop.
              </p>
              <Code>{`groups:
  - name: catalog-api-slo
    rules:
      - record: catalog_api:error_ratio:rate5m
        expr: |
          sum(rate(http_server_requests_seconds_count{job="catalog-api", status=~"5.."}[5m]))
            / sum(rate(http_server_requests_seconds_count{job="catalog-api"}[5m]))
      - record: catalog_api:error_ratio:rate1h
        expr: |
          sum(rate(http_server_requests_seconds_count{job="catalog-api", status=~"5.."}[1h]))
            / sum(rate(http_server_requests_seconds_count{job="catalog-api"}[1h]))
      - alert: CatalogApiFastBurn
        expr: |
          catalog_api:error_ratio:rate1h > (14.4 * 0.001)
            and catalog_api:error_ratio:rate5m > (14.4 * 0.001)
        labels:
          severity: page
        annotations:
          summary: catalog-api is using its monthly error budget 14 times too fast
          runbook_url: https://runbooks.example.internal/catalog-api`}</Code>
              <p>
                Add the 6x alert the same way, with the 30-minute and 6-hour
                windows. The 1x ticket uses 6 hours and 3 days.
              </p>
              <p>
                If a service gets little traffic, one failed request can trigger
                a page. Require a minimum request count, or send synthetic
                requests so that the ratio means something.
              </p>
            </Card>
            <Card id="sec-4-3">
              <p>
                An error ratio needs requests. If the service is down or its
                route is broken, there are none, the expression returns nothing,
                and the alert above stays quiet. Add a second alert for silence:
              </p>
              <Code>{`- alert: CatalogApiMissing
  expr: absent(up{job="catalog-api"} == 1)
  for: 5m
  labels:
    severity: page
  annotations:
    summary: Prometheus cannot reach any catalog-api pod
    runbook_url: https://runbooks.example.internal/catalog-api`}</Code>
              <p>
                This covers dead pods. It does not cover a broken gateway or DNS
                record, so also probe the public address from outside the
                cluster.
              </p>
              <h4>How to check it</h4>
              <p>
                Run <code>promtool check rules</code> and{" "}
                <code>promtool test rules</code> in the pipeline. Then break the
                service in staging and confirm that the page arrives on a real
                phone. Routing mistakes only show up in that last step.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-5"
            lead="Some workloads cannot be instrumented, such as databases and third-party containers. Coroot uses eBPF to watch them from the kernel."
          >
            <MentalModel
              title={"Observe from the kernel, without code changes"}
              topic={"Coroot and eBPF"}
              note={"one agent watches every pod on its node"}
              root={[
                "coroot-node-agent (DaemonSet)",
                "attaches checked probes in the Linux kernel",
              ]}
              parts={[
                [
                  "Service map",
                  "finds HTTP, SQL, Redis, Kafka, and DNS connections on its own",
                ],
                [
                  "Inspections",
                  "link an SLO drop to a deploy, CPU throttling, or a slow query",
                ],
                [
                  "Continuous profiling",
                  "always-on CPU flame graphs for every container",
                ],
              ]}
              rule={
                "Use eBPF for coverage of every pod. Add OpenTelemetry for business context and asynchronous work."
              }
              hook={
                "eBPF sees every connection. Only your code knows why it was made."
              }
              plain={
                "When a service that nobody instrumented fails, you still have its callers, its queries, and its CPU profile."
              }
            />
            <Card id="sec-5-1">
              <p>
                <strong>eBPF</strong> (extended Berkeley Packet Filter) runs
                small, verified programs inside the Linux kernel. One agent per
                node sees the network calls of every container, including
                databases and services you cannot change.
              </p>
              <Figure caption="Figure 5.1. The node agent watches every container from the kernel, without changes to the applications.">
                <EbpfObservation />
              </Figure>
              <h4>How to read a flame graph</h4>
              <p>
                Each bar is a function, and its width is its share of CPU time.
                Compare a slow release with the one before it, and look for a
                bar that got wider.
              </p>
              <h4>What to know before you rely on profiles</h4>
              <ul>
                <li>
                  The eBPF profiler covers{" "}
                  <a href="https://docs.coroot.com/profiling/ebpf-based-profiling">
                    CPU time and disk I/O
                  </a>
                  . For Java memory and lock profiles, turn on its
                  async-profiler support.
                </li>
                <li>
                  Threads that wait use no CPU, so a slow query leaves the CPU
                  profile almost empty. Look at the trace instead.
                </li>
                <li>
                  The agent needs{" "}
                  <a href="https://docs.coroot.com/installation/requirements">
                    a recent enough kernel
                  </a>
                  . Check your node images, especially on managed node pools.
                </li>
              </ul>
            </Card>
            <Card id="sec-5-2">
              <p>
                The two work together. eBPF sees the network, the operating
                system, and the database calls. OpenTelemetry runs inside your
                code and knows what the request was for.
              </p>
              <Table
                head={["You need", "Use", "Because"]}
                rows={[
                  [
                    "A map of what calls what",
                    "eBPF",
                    "It covers every pod on the first day, with no code changes.",
                  ],
                  [
                    "DNS, TCP, and CPU throttling problems",
                    "eBPF",
                    "The application only sees that a call was slow.",
                  ],
                  [
                    "One request followed through Kafka",
                    "OpenTelemetry",
                    "The kernel cannot link a message to the request that sent it.",
                  ],
                  [
                    "Order type, tenant, or plan on a span",
                    "OpenTelemetry",
                    "Only the application knows these values.",
                  ],
                ]}
              />
              <p>
                Most teams need both. Install eBPF first for coverage, then add
                the OpenTelemetry agent to the services you own. Coroot accepts
                OpenTelemetry traces (OTLP), so both show up in one place.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-6"
            lead="Metrics show how your application behaves. Headlamp shows what Kubernetes is doing to its pods, nodes, and events right now."
          >
            <MentalModel
              title={"Live cluster state for every engineer"}
              topic={"Headlamp"}
              note={"a Kubernetes web UI that uses cluster RBAC"}
              root={[
                "Engineer signs in with OIDC",
                "every API call runs with their own permissions",
              ]}
              parts={[
                [
                  "view, in one namespace",
                  "pods, logs, events, and Deployments, but no Secrets and no nodes",
                ],
                [
                  "Nodes, cluster-wide",
                  "node health and capacity, which need a separate ClusterRole",
                ],
                [
                  "Secrets",
                  "Helm history, and every password in the namespace",
                ],
              ]}
              rule={
                "Never put a shared admin token behind Headlamp. Connect OIDC and let Kubernetes RBAC decide."
              }
              hook={"Grafana shows trends. Headlamp shows the live cluster."}
              plain={
                "It does not replace kubectl for scripts or emergencies. It lets people look without the risk of a change."
              }
            />
            <Card id="sec-6-1">
              <p>
                Headlamp reads the Kubernetes API directly and keeps no copy of
                its own. These views help most:
              </p>
              <ul>
                <li>
                  <strong>Map.</strong> The path from a Service to its
                  Deployment and pods, with failing ones marked.
                </li>
                <li>
                  <strong>Events.</strong> <code>FailedScheduling</code>,{" "}
                  <code>ImagePullBackOff</code>, <code>Unhealthy</code>, and
                  other reasons for a failure.
                </li>
                <li>
                  <strong>Pod detail.</strong> Restart count, last exit reason
                  such as <code>OOMKilled</code>, and logs.
                </li>
                <li>
                  <strong>Autoscaling.</strong> Current and target values of the
                  HPA, and the limits of a PodDisruptionBudget.
                </li>
              </ul>
              <p>
                Metrics tell you that a pod restarted. Kubernetes events tell
                you why: a failed probe, a missing image, no room on any node.
                Headlamp shows events, logs, and rollout state in the browser,
                read live from the Kubernetes API.
              </p>
              <p>
                Live also means short-lived. The API server{" "}
                <a href="https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/">
                  keeps events for one hour by default
                </a>
                . If you look at a night-time failure in the morning, they are
                gone. Ship events to Elasticsearch with the rest of your logs.
              </p>
            </Card>
            <Card id="sec-6-2">
              <p>
                <strong>RBAC</strong> (role-based access control) decides what
                each user or group may do in the cluster.
              </p>
              <p>
                Headlamp passes the user&apos;s token to the Kubernetes API,
                which then decides what they can see. Connect it to your
                identity provider and grant access to groups. A shared token
                hides who did what and is hard to take back.
              </p>
              <p>
                Start from the built-in <code>view</code> role instead of
                writing your own. It{" "}
                <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/#user-facing-roles">
                  leaves out Secrets on purpose
                </a>
                , because a Secret can hold a token that grants more access.
              </p>
              <Code>{`apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: catalog-team-view
  namespace: prod-app
subjects:
  - kind: Group
    name: catalog-team
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: view
  apiGroup: rbac.authorization.k8s.io
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: node-viewer
rules:
  - apiGroups: [""]
    resources: ["nodes"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: catalog-team-nodes
subjects:
  - kind: Group
    name: catalog-team
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: node-viewer
  apiGroup: rbac.authorization.k8s.io`}</Code>
              <Warning title="Helm history needs access to Secrets">
                Helm{" "}
                <a href="https://helm.sh/docs/topics/advanced/#storage-backends">
                  stores each release in a Secret
                </a>
                , so read-only users cannot see release history. Do not open up
                Secrets to fix that. Put the version in a pod label and mark
                deploys in Grafana.
              </Warning>
              <h4>How to check it</h4>
              <p>
                Ask the API server as a member of the group. The answers should
                be yes, yes, and no:
              </p>
              <Code>{`kubectl auth can-i get pods --subresource=log -n prod-app --as=test --as-group=catalog-team
kubectl auth can-i list nodes --as=test --as-group=catalog-team
kubectl auth can-i get secrets -n prod-app --as=test --as-group=catalog-team`}</Code>
              <p>
                If login works but Headlamp says the cluster rejected your
                token,{" "}
                <a href="https://headlamp.dev/docs/latest/installation/in-cluster/oidc/">
                  the API server does not trust the same identity provider
                </a>
                . Fix that on the API server, not in Headlamp.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-7"
            lead="Tools reduce the mean time to recovery (MTTR) only when people follow the same triage order. Keep the volume of telemetry under control too."
          >
            <MentalModel
              title={"Four tools, one triage sequence"}
              topic={"Incident loop"}
              note={"from the alert to the exact error"}
              root={[
                "An SLO alert fires",
                "it links to the runbook and the service dashboard",
              ]}
              parts={[
                [
                  "1. Grafana",
                  "confirm the scope, the error ratio, and the start time",
                ],
                [
                  "2. Coroot",
                  "check the last deploy, the service map, and slow queries",
                ],
                [
                  "3. Headlamp",
                  "check restarts, OOMKilled pods, and node events",
                ],
                ["4. Elasticsearch", "search the trace_id for the exact error"],
              ]}
              rule={
                "Mitigate first. Roll back or scale, then look for the root cause in the saved telemetry."
              }
              hook={
                "Grafana: impact. Coroot: cause. Headlamp: cluster state. Elasticsearch: exact error."
              }
              plain={
                "Logs come last because a log search is fast only when you know the service, the time, and one trace_id."
              }
            />
            <Card id="sec-7-1">
              <p>
                Go from the widest view to the narrowest. Each tool cuts down
                what you need to look at in the next one. Leave the sequence as
                soon as you know a safe action.
              </p>
              <Figure caption="Figure 7.1. A default order for unclear incidents. Act as soon as one step points to a safe fix.">
                <ToolTriageFlow />
              </Figure>
              <h4>Mitigation: the safe first action</h4>
              <Table
                head={["What you see", "Do this now", "Check first"]}
                rows={[
                  [
                    "Errors started right after a deploy",
                    "Roll back.",
                    "The previous version still works with the current database schema.",
                  ],
                  [
                    "One pod fails and the others are fine",
                    "Take it out of traffic, then replace it.",
                    "You saved its logs and events.",
                  ],
                  [
                    "Traffic is far above normal",
                    "Add pods or limit the rate.",
                    "The database can take more connections. If not, more pods make it worse.",
                  ],
                  [
                    "A dependency is slow",
                    "Turn off the feature or fail fast.",
                    "Retries are not adding to the load.",
                  ],
                  [
                    "Every pod fails its readiness probe",
                    "Look at the shared dependency.",
                    "Restarting will not help if they all wait for the same thing.",
                  ],
                ]}
              />
            </Card>
            <Card id="sec-7-2">
              <p>
                Write the runbook for someone who was just paged. Keep it in the
                service&apos;s repository, with commands they can copy:
              </p>
              <ul>
                <li>What the service does and who notices when it stops.</li>
                <li>
                  What normal looks like: request rate, error ratio, and p95.
                </li>
                <li>How to roll back, and when it is not safe.</li>
                <li>Each paging alert, with its first action.</li>
                <li>Who to call next.</li>
              </ul>
              <p>
                After a fix, watch the same graph that showed the problem. A
                finished rollback is not proof. Error ratio and p95 back at
                normal levels are.
              </p>
              <h4>How to check it</h4>
              <p>
                Break something in staging and give the runbook to someone who
                did not write it. Add the answer to every question they ask.
              </p>
            </Card>
            <Card id="sec-7-3">
              <p>
                Keeping every trace is expensive, and most of them show normal
                requests. <strong>Head sampling</strong> decides at the start of
                a request, before anyone knows if it will fail.{" "}
                <strong>Tail-based sampling</strong> waits until the trace is
                complete. It keeps the errors and slow requests, plus a small
                share of the rest.
              </p>
              <Code>{`processors:
  tail_sampling:
    decision_wait: 30s
    policies:
      - name: keep-errors
        type: status_code
        status_code: { status_codes: [ERROR] }
      - name: keep-slow
        type: latency
        latency: { threshold_ms: 1000 }
      - name: keep-some-of-the-rest
        type: probabilistic
        probabilistic: { sampling_percentage: 5 }`}</Code>
              <ul>
                <li>
                  <strong>One collector per trace.</strong>{" "}
                  <a href="https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor">
                    All spans of a trace must reach the same collector
                  </a>
                  . With more than one replica, put a layer in front that uses
                  the load-balancing exporter.
                </li>
                <li>
                  <strong>Memory.</strong> The collector holds every open trace
                  while it waits. A longer <code>decision_wait</code> or more
                  traffic needs more memory.
                </li>
                <li>
                  <strong>Dead links.</strong> An exemplar can point to a trace
                  that sampling threw away. Expect some links to open nothing.
                </li>
              </ul>
              <h4>How to check it</h4>
              <p>
                Send one failing request through the whole system, wait past{" "}
                <code>decision_wait</code>, and open its trace. It should
                contain every service. Repeat after you add collector replicas.
              </p>
            </Card>
            <Card id="sec-7-4">
              <Table
                head={["Signal", "What makes it grow", "First thing to cut"]}
                rows={[
                  [
                    "Logs",
                    "Health checks, debug level left on, and full request bodies.",
                    "Drop health check lines in the collector. Log bodies only when something fails.",
                  ],
                  [
                    "Metrics",
                    "Labels with too many values.",
                    "Drop the label at scrape time, then fix it in the code.",
                  ],
                  [
                    "Traces",
                    "Healthy requests that nobody opens.",
                    "Lower the share of healthy traces. Keep errors and slow ones.",
                  ],
                  [
                    "Profiles",
                    "Long retention across many pods.",
                    "Keep enough to compare this release with the last one.",
                  ],
                ]}
              />
              <p>
                Start with the largest service, not with a rule for everyone. In
                most clusters a few services produce most of the volume. Publish
                the numbers per team, because the owner is the one who can fix
                it.
              </p>
              <h4>Retention by purpose</h4>
              <p>
                Debug logs, audit records, and metrics have different jobs, so
                one retention period does not fit them all. Write audit records
                to their own data stream. If they share one with debug logs, you
                either keep the debug logs for years or delete the audit trail
                too early.
              </p>
              <p>Some secrets will reach the logs anyway. Do these in order:</p>
              <ol>
                <li>Replace the leaked password or token.</li>
                <li>Stop the code that logs it.</li>
                <li>Delete the affected events.</li>
                <li>Check who could read them, including snapshots.</li>
              </ol>
              <p>
                Replacing comes first because deleting is slow and may miss a
                copy.
              </p>
            </Card>
          </Section>
          <Section
            id="sec-8"
            lead="Baseline settings for Prometheus, Grafana, Elasticsearch, Coroot, and Headlamp. Adjust them to your own load."
          >
            <Table
              head={["Area", "Default", "Avoid", "Why"]}
              rows={[
                [
                  "Log format",
                  <>
                    One JSON line per event, with <code>trace_id</code>
                  </>,
                  "Plain text over many lines",
                  "No fragile parsing, and one search finds a request.",
                ],
                [
                  "Log storage",
                  "Data stream with ILM: roll over at 50 GB or 7 days",
                  "One index per day and service",
                  "Shards stay between 10 GB and 50 GB.",
                ],
                [
                  "Mappings",
                  <>
                    <code>keyword</code> for IDs, <code>flattened</code> for
                    free-form objects
                  </>,
                  "Dynamic mapping of raw payloads",
                  "It prevents a mapping explosion.",
                ],
                [
                  "Metric labels",
                  "Route templates and other bounded values",
                  "User IDs, trace IDs, raw URLs",
                  "Every new value is another series in memory.",
                ],
                [
                  "Latency",
                  "Histogram, p95 and p99",
                  "Averages, or summaries per pod",
                  "Averages hide slow requests. Summaries cannot be combined.",
                ],
                [
                  "Paging",
                  "Burn rate at 14.4x and 6x, plus an alert for missing data",
                  "CPU over 80%",
                  "A page then means that users are affected.",
                ],
                [
                  "Tracing",
                  "eBPF everywhere, OpenTelemetry in your services",
                  "Manual instrumentation alone",
                  "Third-party pods are covered, and queues stay connected.",
                ],
                [
                  "Sampling",
                  "All errors and slow traces, 5% of the rest",
                  "Every trace, or a random share only",
                  "Failures are kept at a fraction of the cost.",
                ],
                [
                  "Cluster access",
                  <>
                    OIDC login with the <code>view</code> role
                  </>,
                  "A shared cluster-admin token",
                  "The audit trail shows who did what.",
                ],
              ]}
            />
          </Section>
          <Section
            id="sec-9"
            lead="Verify these items before a service takes live traffic."
          >
            <Checklist
              items={[
                [
                  "Logs share fields and trace_id",
                  <>
                    One <code>trace_id</code> finds lines from every service
                    that the request touched.
                  </>,
                ],
                [
                  "Logs hold no secrets",
                  "A test request with a password and a token leaves neither in Kibana.",
                ],
                [
                  "Lifecycle policies run",
                  <>
                    <code>_ilm/explain?only_errors=true</code> returns nothing.
                  </>,
                ],
                [
                  "Histograms are on",
                  <>
                    <code>_bucket</code> series exist, with an edge on the
                    latency target.
                  </>,
                ],
                [
                  "Labels are bounded",
                  "The series count stays flat when traffic doubles.",
                ],
                [
                  "Paging works from end to end",
                  "Stop the service in staging. The page arrives, with a runbook link.",
                ],
                [
                  "Traces are complete",
                  "One trace crosses every queue without a gap.",
                ],
                [
                  "Failures are always sampled",
                  <>
                    A failed test request still has a trace after{" "}
                    <code>decision_wait</code>.
                  </>,
                ],
                [
                  "Access is read-only",
                  <>
                    <code>kubectl auth can-i get secrets</code> answers no for a
                    developer.
                  </>,
                ],
                [
                  "The runbook works for someone else",
                  "A person who did not write it can finish a staging drill.",
                ],
              ]}
            />
          </Section>
        </div>
      </main>
    </>
  );
}
