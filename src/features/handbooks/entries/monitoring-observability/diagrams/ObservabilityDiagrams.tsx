const ACCENT = "#006b99";
const INK = "#0f2133";
const MUTED = "#586c7d";
const DARK = "#101b24";
const PAPER = "#fbfaf6";
const WHITE = "#fffefc";
const SOFT = "#e1f2f8";
const LINE = "#d9e0e5";
const WARN_BG = "#fdf2ef";
const WARN_BORDER = "#dfa294";
const WARN_INK = "#8f2d1b";

function Arrow({ id, fill = ACCENT }: { id: string; fill?: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill={fill} />
    </marker>
  );
}

/** Figure 1.1: how cluster telemetry flows into Grafana, Elasticsearch, Coroot, and Headlamp. */
export function TelemetryPipeline() {
  return (
    <svg
      viewBox="0 0 880 286"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Observability data pipeline. Kubernetes pods emit metrics, JSON logs, and OpenTelemetry traces, while a node eBPF agent collects kernel metrics and profiles, and the Kubernetes API exposes live cluster state. Prometheus feeds Grafana, log collectors ship to Elasticsearch, Coroot combines eBPF and Prometheus for service maps and profiling, and Headlamp reads the Kubernetes API."
    >
      <defs>
        <Arrow id="obs-arr" />
      </defs>

      {/* Column headers */}
      <text
        x="110"
        y="20"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        SOURCES IN CLUSTER
      </text>
      <text
        x="430"
        y="20"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        COLLECTORS &amp; STORAGE
      </text>
      <text
        x="756"
        y="20"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        OPERATOR UI
      </text>

      {/* Sources */}
      {[
        { y: 36, name: "App pods (metrics & traces)", sub: "/metrics + OTLP" },
        { y: 100, name: "Container stdout (JSON)", sub: "structured app logs" },
        {
          y: 164,
          name: "Linux kernel (eBPF agent)",
          sub: "TCP, DNS, CPU stacks",
        },
        { y: 228, name: "Kubernetes API server", sub: "pods, events, RBAC" },
      ].map((s) => (
        <g key={s.name}>
          <rect
            x="10"
            y={s.y}
            width="216"
            height="48"
            rx="10"
            fill={WHITE}
            stroke={LINE}
          />
          <text
            x="118"
            y={s.y + 21}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="12.5"
            fill={INK}
          >
            {s.name}
          </text>
          <text
            x="118"
            y={s.y + 37}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill={MUTED}
          >
            {s.sub}
          </text>
        </g>
      ))}

      {/* Storage / Collectors */}
      {[
        { y: 36, name: "Prometheus", sub: "time-series metrics + alerts" },
        {
          y: 100,
          name: "Log collector -> Elasticsearch",
          sub: "data streams + ILM",
        },
        {
          y: 164,
          name: "Coroot agents + ClickHouse",
          sub: "traces, profiles, eBPF",
        },
        {
          y: 228,
          name: "OIDC + Kubernetes RBAC",
          sub: "user-scoped API access",
        },
      ].map((m) => (
        <g key={m.name}>
          <rect
            x="306"
            y={m.y}
            width="248"
            height="48"
            rx="10"
            fill={SOFT}
            stroke={ACCENT}
          />
          <text
            x="430"
            y={m.y + 21}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="12.5"
            fill={ACCENT}
          >
            {m.name}
          </text>
          <text
            x="430"
            y={m.y + 37}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill={INK}
          >
            {m.sub}
          </text>
        </g>
      ))}

      {/* Operator UIs */}
      {[
        { y: 36, name: "Grafana", sub: "dashboards, SLOs, alerts" },
        { y: 100, name: "Kibana / Discover", sub: "KQL search & log context" },
        { y: 164, name: "Coroot", sub: "service map, RCA, flame graphs" },
        { y: 228, name: "Headlamp", sub: "live workloads, events, YAML" },
      ].map((u) => (
        <g key={u.name}>
          <rect
            x="642"
            y={u.y}
            width="228"
            height="48"
            rx="10"
            fill={DARK}
            stroke={DARK}
          />
          <text
            x="756"
            y={u.y + 21}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="13.5"
            fill={PAPER}
          >
            {u.name}
          </text>
          <text
            x="756"
            y={u.y + 37}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill="#cfdbe3"
          >
            {u.sub}
          </text>
        </g>
      ))}

      {/* Horizontal arrows */}
      {[60, 124, 188, 252].map((y) => (
        <g key={y}>
          <line
            x1="226"
            y1={y}
            x2="298"
            y2={y}
            stroke={ACCENT}
            strokeWidth="1.5"
            markerEnd="url(#obs-arr)"
          />
          <line
            x1="554"
            y1={y}
            x2="634"
            y2={y}
            stroke={ACCENT}
            strokeWidth="1.5"
            markerEnd="url(#obs-arr)"
          />
        </g>
      ))}

      {/* Cross-link: Elasticsearch also queried in Grafana */}
      <path
        d="M554 114 C594 114 594 70 634 70"
        fill="none"
        stroke={MUTED}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#obs-arr)"
      />
      {/* Cross-link: Prometheus also feeds Coroot */}
      <path
        d="M554 70 C594 70 594 178 634 178"
        fill="none"
        stroke={MUTED}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#obs-arr)"
      />
    </svg>
  );
}

/** Figure 2.1: correlating a latency spike across metrics, traces, profiles, and logs via trace_id. */
export function SignalCorrelation() {
  const steps = [
    {
      tag: "1. METRIC (Grafana)",
      title: "p99 latency spikes",
      detail: "catalog-api 1.8s at 14:12",
      link: "exemplar -> trace_id",
      dark: false,
    },
    {
      tag: "2. TRACE (OTel / Coroot)",
      title: "Slow span isolated",
      detail: "SQL query took 1.6s of 1.8s",
      link: "span -> host + pod + pid",
      dark: false,
    },
    {
      tag: "3. PROFILE (Coroot eBPF)",
      title: "Hot stack or lock",
      detail: "JSON parser or DB pool wait",
      link: "pod -> trace_id filter",
      dark: false,
    },
    {
      tag: "4. LOG (Elasticsearch)",
      title: "Exact error context",
      detail: "query plan & timeout reason",
      link: "root cause verified",
      dark: true,
    },
  ];
  return (
    <svg
      viewBox="0 0 880 176"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Signal correlation across four stages. A p99 latency spike in Grafana links through an exemplar trace ID to a slow span in a distributed trace, then to a continuous profile in Coroot, and finally to the exact JSON error log in Elasticsearch."
    >
      <defs>
        <Arrow id="corr-arr" />
      </defs>
      {steps.map((s, i) => {
        const x = 8 + i * 222;
        return (
          <g key={s.tag}>
            {i > 0 && (
              <line
                x1={x - 24}
                y1="82"
                x2={x - 6}
                y2="82"
                stroke={ACCENT}
                strokeWidth="1.5"
                markerEnd="url(#corr-arr)"
              />
            )}
            <rect
              x={x}
              y="14"
              width="198"
              height="148"
              rx="12"
              fill={s.dark ? DARK : WHITE}
              stroke={s.dark ? DARK : ACCENT}
            />
            <rect
              x={x + 12}
              y="26"
              width="174"
              height="24"
              rx="6"
              fill={s.dark ? "rgba(255,255,255,0.12)" : SOFT}
            />
            <text
              x={x + 99}
              y="42"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill={s.dark ? PAPER : ACCENT}
            >
              {s.tag}
            </text>
            <text
              x={x + 99}
              y="76"
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontSize="13"
              fill={s.dark ? PAPER : INK}
            >
              {s.title}
            </text>
            <text
              x={x + 99}
              y="100"
              textAnchor="middle"
              fontFamily="var(--font-body)"
              fontSize="11"
              fill={s.dark ? "#cfdbe3" : MUTED}
            >
              {s.detail}
            </text>
            <line
              x1={x + 16}
              y1="120"
              x2={x + 182}
              y2="120"
              stroke={s.dark ? "rgba(255,255,255,0.18)" : LINE}
            />
            <text
              x={x + 99}
              y="142"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill={s.dark ? "#a6ddfa" : ACCENT}
            >
              {s.link}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 3.1: Elasticsearch log pipeline and ILM tier progression. */
export function LogLifecycle() {
  const tiers = [
    {
      name: "Hot tier",
      sub: "NVMe SSD · read/write",
      window: "0 to 7 days (rollover 50 GB)",
      fill: SOFT,
      stroke: ACCENT,
      ink: ACCENT,
    },
    {
      name: "Warm tier",
      sub: "read-only · force-merged",
      window: "7 to 30 days",
      fill: WHITE,
      stroke: ACCENT,
      ink: INK,
    },
    {
      name: "Cold / Frozen",
      sub: "object storage snapshots",
      window: "30 to 90+ days",
      fill: WHITE,
      stroke: LINE,
      ink: MUTED,
    },
    {
      name: "Delete",
      sub: "automatic ILM expiry",
      window: "past retention window",
      fill: DARK,
      stroke: DARK,
      ink: PAPER,
    },
  ];
  return (
    <svg
      viewBox="0 0 880 198"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Elasticsearch log lifecycle. Pods write JSON to stdout, a DaemonSet collector parses and enriches with Kubernetes metadata, and Elasticsearch writes to a data stream that rolls over through Hot, Warm, Cold, and Delete ILM tiers."
    >
      <defs>
        <Arrow id="ilm-arr" />
      </defs>

      {/* Top ingestion strip */}
      <rect
        x="10"
        y="12"
        width="254"
        height="48"
        rx="10"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="137"
        y="33"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fill={INK}
      >
        App writes JSON to stdout
      </text>
      <text
        x="137"
        y="49"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={MUTED}
      >
        level, service, trace_id, msg
      </text>

      <line
        x1="264"
        y1="36"
        x2="306"
        y2="36"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#ilm-arr)"
      />

      <rect
        x="312"
        y="12"
        width="268"
        height="48"
        rx="10"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="446"
        y="33"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fill={ACCENT}
      >
        DaemonSet collector
      </text>
      <text
        x="446"
        y="49"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={INK}
      >
        adds pod, namespace, node labels
      </text>

      <line
        x1="580"
        y1="36"
        x2="622"
        y2="36"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#ilm-arr)"
      />

      <rect
        x="628"
        y="12"
        width="242"
        height="48"
        rx="10"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="749"
        y="33"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fill={PAPER}
      >
        Data stream ingest
      </text>
      <text
        x="749"
        y="49"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="#a6ddfa"
      >
        logs-catalog-api-prod
      </text>

      {/* Connector down to ILM */}
      <path
        d="M749 60 V84 H110 V102"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#ilm-arr)"
      />

      {/* Bottom ILM tier strip */}
      <text
        x="126"
        y="98"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        INDEX LIFECYCLE MANAGEMENT (ILM)
      </text>
      {tiers.map((t, i) => {
        const x = 10 + i * 222;
        return (
          <g key={t.name}>
            {i > 0 && (
              <line
                x1={x - 24}
                y1="146"
                x2={x - 6}
                y2="146"
                stroke={ACCENT}
                strokeWidth="1.5"
                markerEnd="url(#ilm-arr)"
              />
            )}
            <rect
              x={x}
              y="108"
              width="196"
              height="76"
              rx="10"
              fill={t.fill}
              stroke={t.stroke}
            />
            <text
              x={x + 98}
              y="132"
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontSize="13.5"
              fill={t.ink}
            >
              {t.name}
            </text>
            <text
              x={x + 98}
              y="151"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill={t.fill === DARK ? "#cfdbe3" : MUTED}
            >
              {t.sub}
            </text>
            <text
              x={x + 98}
              y="170"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="9.8"
              fill={t.fill === DARK ? "#a6ddfa" : ACCENT}
            >
              {t.window}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 4.1: multi-window SLO burn-rate alerting versus noisy cause-based thresholds. */
export function BurnRateAlert() {
  return (
    <svg
      viewBox="0 0 880 218"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Alerting comparison. A 99.9 percent 30-day SLO allows 43 minutes of downtime per month. Fast-burn alerts page immediately when 2 percent of the monthly error budget burns in one hour. Slow-burn alerts open a ticket when 5 percent burns in six hours. Static CPU thresholds fire false alarms even when users see zero errors."
    >
      <defs>
        <Arrow id="burn-arr" />
      </defs>

      {/* Left box: SLO budget */}
      <rect
        x="10"
        y="52"
        width="210"
        height="112"
        rx="12"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="115"
        y="84"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill="#a6ddfa"
      >
        30-DAY SLO TARGET
      </text>
      <text
        x="115"
        y="112"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="20"
        fill={PAPER}
      >
        99.9% success
      </text>
      <text
        x="115"
        y="138"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill="#cfdbe3"
      >
        error budget = 0.1% (~43m/mo)
      </text>

      {/* Three alert routes */}
      <path
        d="M220 82 H260 V42 H296"
        fill="none"
        stroke={WARN_INK}
        strokeWidth="1.5"
        markerEnd="url(#burn-arr)"
      />
      <path
        d="M220 108 H296"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#burn-arr)"
      />
      <path
        d="M220 134 H260 V174 H296"
        fill="none"
        stroke={MUTED}
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />

      {/* Row 1: Fast burn */}
      <rect
        x="304"
        y="16"
        width="368"
        height="52"
        rx="10"
        fill={WARN_BG}
        stroke={WARN_BORDER}
      />
      <text
        x="320"
        y="38"
        fontFamily="var(--font-display)"
        fontSize="13.5"
        fill={WARN_INK}
      >
        Fast burn: 14.4x rate (5m &amp; 1h windows)
      </text>
      <text
        x="320"
        y="56"
        fontFamily="var(--font-mono)"
        fontSize="10.2"
        fill={INK}
      >
        burns 2% of monthly budget in 1 hour
      </text>
      <rect x="690" y="24" width="180" height="36" rx="18" fill={WARN_INK} />
      <text
        x="780"
        y="46"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={PAPER}
      >
        PAGE ON-CALL NOW
      </text>

      {/* Row 2: Slow burn */}
      <rect
        x="304"
        y="82"
        width="368"
        height="52"
        rx="10"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="320"
        y="104"
        fontFamily="var(--font-display)"
        fontSize="13.5"
        fill={ACCENT}
      >
        Slow burn: 6x rate (30m &amp; 6h windows)
      </text>
      <text
        x="320"
        y="122"
        fontFamily="var(--font-mono)"
        fontSize="10.2"
        fill={INK}
      >
        burns 5% of monthly budget in 6 hours
      </text>
      <rect x="690" y="90" width="180" height="36" rx="18" fill={ACCENT} />
      <text
        x="780"
        y="112"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={PAPER}
      >
        CREATE TICKET / SLACK
      </text>

      {/* Row 3: Anti-pattern */}
      <rect
        x="304"
        y="148"
        width="368"
        height="52"
        rx="10"
        fill={WHITE}
        stroke={LINE}
        strokeDasharray="4 3"
      />
      <text
        x="320"
        y="170"
        fontFamily="var(--font-display)"
        fontSize="13.5"
        fill={MUTED}
      >
        Cause-only rule: CPU &gt; 80% for 5m
      </text>
      <text
        x="320"
        y="188"
        fontFamily="var(--font-mono)"
        fontSize="10.2"
        fill={MUTED}
      >
        ignores whether users see any error or delay
      </text>
      <rect
        x="690"
        y="156"
        width="180"
        height="36"
        rx="18"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="780"
        y="178"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={MUTED}
      >
        AVOID PAGING
      </text>
    </svg>
  );
}

/** Figure 5.1: how Coroot's eBPF node agent observes containers from the Linux kernel. */
export function EbpfObservation() {
  return (
    <svg
      viewBox="0 0 880 236"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Coroot eBPF architecture. On each Kubernetes node, unmodified application containers run in user space while coroot-node-agent attaches eBPF probes in the Linux kernel to capture TCP and HTTP calls, database queries, DNS latency, and CPU stack samples, then exports service maps, SLO checks, and continuous flame graphs to Coroot."
    >
      <defs>
        <Arrow id="ebpf-arr" />
      </defs>

      {/* Node frame */}
      <rect
        x="10"
        y="10"
        width="550"
        height="214"
        rx="14"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="26"
        y="32"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        KUBERNETES WORKER NODE (zero app code changes)
      </text>

      {/* User space containers */}
      {[
        { x: 26, name: "catalog-api", sub: "Java / Go / Node" },
        { x: 204, name: "postgres", sub: "database pod" },
        { x: 382, name: "redis", sub: "cache pod" },
      ].map((p) => (
        <g key={p.name}>
          <rect
            x={p.x}
            y="46"
            width="162"
            height="54"
            rx="10"
            fill={SOFT}
            stroke={ACCENT}
          />
          <text
            x={p.x + 81}
            y="70"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="13.5"
            fill={ACCENT}
          >
            {p.name}
          </text>
          <text
            x={p.x + 81}
            y="87"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill={INK}
          >
            {p.sub}
          </text>
        </g>
      ))}

      {/* Kernel boundary */}
      <line
        x1="26"
        y1="118"
        x2="544"
        y2="118"
        stroke={ACCENT}
        strokeDasharray="5 4"
      />
      <text
        x="285"
        y="113"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="9.8"
        fill={ACCENT}
      >
        user space / Linux kernel boundary
      </text>

      {/* Kernel eBPF agent */}
      <rect
        x="26"
        y="130"
        width="518"
        height="78"
        rx="10"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="285"
        y="154"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="14"
        fill={PAPER}
      >
        coroot-node-agent (DaemonSet · Linux eBPF)
      </text>
      <text
        x="285"
        y="175"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill="#a6ddfa"
      >
        sockets &amp; TLS · HTTP / gRPC / SQL / Redis · DNS · cgroup CPU &amp;
        OOM
      </text>
      <text
        x="285"
        y="194"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="#cfdbe3"
      >
        continuous CPU &amp; memory stack profiling (~1% overhead)
      </text>

      {/* Arrow to Coroot UI */}
      <line
        x1="560"
        y1="168"
        x2="612"
        y2="168"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#ebpf-arr)"
      />

      {/* Right panel: Coroot outputs */}
      <rect
        x="620"
        y="10"
        width="250"
        height="214"
        rx="14"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="745"
        y="36"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="15"
        fill={ACCENT}
      >
        Coroot server
      </text>
      {[
        { y: 52, title: "Live service map", sub: "upstream & downstream RTT" },
        { y: 108, title: "Automated RCA", sub: "SLO checks & anomaly hints" },
        { y: 164, title: "Flame graphs", sub: "exact hot functions per pod" },
      ].map((b) => (
        <g key={b.title}>
          <rect
            x="636"
            y={b.y}
            width="218"
            height="46"
            rx="8"
            fill={WHITE}
            stroke={LINE}
          />
          <text
            x="745"
            y={b.y + 20}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="12.5"
            fill={INK}
          >
            {b.title}
          </text>
          <text
            x="745"
            y={b.y + 36}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill={MUTED}
          >
            {b.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Figure 6.1: which tool answers which question during a live incident. */
export function ToolTriageFlow() {
  const stops = [
    {
      step: "1. Grafana",
      question: "How bad is it?",
      check: "SLO burn, 5xx rate, p99",
      dark: false,
    },
    {
      step: "2. Coroot",
      question: "Where is the bottleneck?",
      check: "service map, SQL, CPU flame",
      dark: false,
    },
    {
      step: "3. Headlamp",
      question: "Is the cluster healthy?",
      check: "events, OOMKill, restarts",
      dark: false,
    },
    {
      step: "4. Elasticsearch",
      question: "What did the app log?",
      check: "KQL by trace_id & stack",
      dark: true,
    },
  ];
  return (
    <svg
      viewBox="0 0 880 148"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Four-tool incident triage sequence. First open Grafana to gauge user impact and SLO burn. Second open Coroot to isolate the bottleneck on the service map or flame graph. Third open Headlamp to inspect Kubernetes pod events and rollout state. Fourth open Elasticsearch to read the exact error log by trace ID."
    >
      <defs>
        <Arrow id="tri-arr" />
      </defs>
      {stops.map((s, i) => {
        const x = 8 + i * 222;
        return (
          <g key={s.step}>
            {i > 0 && (
              <line
                x1={x - 24}
                y1="74"
                x2={x - 6}
                y2="74"
                stroke={ACCENT}
                strokeWidth="1.5"
                markerEnd="url(#tri-arr)"
              />
            )}
            <rect
              x={x}
              y="14"
              width="198"
              height="120"
              rx="12"
              fill={s.dark ? DARK : SOFT}
              stroke={s.dark ? DARK : ACCENT}
            />
            <text
              x={x + 99}
              y="42"
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontSize="14.5"
              fill={s.dark ? PAPER : ACCENT}
            >
              {s.step}
            </text>
            <text
              x={x + 99}
              y="72"
              textAnchor="middle"
              fontFamily="var(--font-body)"
              fontSize="12"
              fontWeight="600"
              fill={s.dark ? "#a6ddfa" : INK}
            >
              {s.question}
            </text>
            <text
              x={x + 99}
              y="102"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill={s.dark ? "#cfdbe3" : MUTED}
            >
              {s.check}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
