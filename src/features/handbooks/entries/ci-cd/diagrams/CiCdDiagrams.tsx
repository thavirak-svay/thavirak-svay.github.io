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

/** Figure 1.1: sequential stage waiting versus DAG execution with needs. */
export function PipelineDag() {
  return (
    <svg
      viewBox="0 0 880 250"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pipeline execution comparison. Stage-by-stage execution waits for the slowest job in a stage before starting the next stage. Using needs lets fast jobs such as container build and helm template run in parallel as soon as their own prerequisites finish."
    >
      <defs>
        <Arrow id="dag-arr" />
        <Arrow id="dag-arr-muted" fill={MUTED} />
      </defs>

      {/* Top lane: stage barrier */}
      <text
        x="10"
        y="22"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={MUTED}
      >
        WITHOUT needs: stage barriers wait for the slowest job
      </text>
      <rect
        x="10"
        y="34"
        width="136"
        height="34"
        rx="8"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="78"
        y="55"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        compile (40s)
      </text>
      <rect
        x="10"
        y="74"
        width="246"
        height="34"
        rx="8"
        fill={WARN_BG}
        stroke={WARN_BORDER}
      />
      <text
        x="133"
        y="95"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={WARN_INK}
      >
        integration-tests (3m 20s)
      </text>
      <line
        x1="274"
        y1="30"
        x2="274"
        y2="112"
        stroke={WARN_BORDER}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x="284"
        y="46"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={WARN_INK}
      >
        stage barrier blocks
      </text>
      <line
        x1="274"
        y1="72"
        x2="314"
        y2="72"
        stroke={MUTED}
        strokeWidth="1.5"
        markerEnd="url(#dag-arr-muted)"
      />
      <rect
        x="320"
        y="55"
        width="156"
        height="34"
        rx="8"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="398"
        y="76"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        build-image (50s)
      </text>
      <line
        x1="476"
        y1="72"
        x2="516"
        y2="72"
        stroke={MUTED}
        strokeWidth="1.5"
        markerEnd="url(#dag-arr-muted)"
      />
      <rect
        x="522"
        y="55"
        width="160"
        height="34"
        rx="8"
        fill={WHITE}
        stroke={LINE}
      />
      <text
        x="602"
        y="76"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        container-scan (40s)
      </text>
      <text
        x="870"
        y="76"
        textAnchor="end"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fill={WARN_INK}
      >
        total ~4m 50s
      </text>

      {/* Divider */}
      <line x1="10" y1="126" x2="870" y2="126" stroke={LINE} />

      {/* Bottom lane: DAG with needs */}
      <text
        x="10"
        y="148"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={ACCENT}
      >
        WITH needs: jobs start as soon as their own dependency finishes
      </text>
      <rect
        x="10"
        y="160"
        width="136"
        height="34"
        rx="8"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="78"
        y="181"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={ACCENT}
      >
        compile (40s)
      </text>
      <line
        x1="146"
        y1="177"
        x2="180"
        y2="177"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#dag-arr)"
      />
      <rect
        x="186"
        y="160"
        width="156"
        height="34"
        rx="8"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="264"
        y="181"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={ACCENT}
      >
        build-image (50s)
      </text>
      <line
        x1="342"
        y1="177"
        x2="376"
        y2="177"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#dag-arr)"
      />
      <rect
        x="382"
        y="160"
        width="160"
        height="34"
        rx="8"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="462"
        y="181"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={ACCENT}
      >
        container-scan (40s)
      </text>

      <rect
        x="10"
        y="202"
        width="246"
        height="34"
        rx="8"
        fill={WHITE}
        stroke={ACCENT}
      />
      <text
        x="133"
        y="223"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        integration-tests (3m 20s)
      </text>

      <rect
        x="274"
        y="202"
        width="176"
        height="34"
        rx="8"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="362"
        y="223"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={PAPER}
      >
        helm-lint · needs: []
      </text>

      <text
        x="870"
        y="198"
        textAnchor="end"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fill={ACCENT}
      >
        total ~3m 20s
      </text>
    </svg>
  );
}

/** Figure 3.1: branch-to-environment promotion across non-prod and release registries. */
export function BranchFlow() {
  const col = (i: number) => 200 + i * 176;
  const row = (r: number) => 56 + r * 62;
  type Env = { c: number; name: string; how: string };
  const rows: { branch: string; envs: Env[]; skip?: boolean }[] = [
    { branch: "feature/*", envs: [{ c: 0, name: "dev", how: "manual" }] },
    {
      branch: "develop",
      envs: [{ c: 0, name: "qa", how: "on merge" }],
    },
    {
      branch: "release/1.0.0",
      envs: [
        { c: 1, name: "stage / stage2", how: "on push" },
        { c: 2, name: "prod", how: "manual + approval" },
      ],
    },
    {
      branch: "hotfix/*",
      skip: true,
      envs: [
        { c: 2, name: "prod", how: "manual + approval" },
        { c: 3, name: "dr", how: "after prod" },
      ],
    },
  ];
  return (
    <svg
      viewBox="0 0 886 314"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Branch promotion flow. Feature branches build into the non-production registry and deploy manually to dev. The develop branch deploys to qa. A release branch builds once into the release registry and deploys the same image to stage or stage2, then prod after manual approval, and dr. A hotfix branch skips staging and deploys directly to prod, then dr."
    >
      <defs>
        <Arrow id="flow-arr" />
      </defs>
      <text
        x="78"
        y="24"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        branch build
      </text>
      <text
        x={col(0) + 74}
        y="24"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        non-prod registry
      </text>
      <text
        x={col(2) + 74}
        y="24"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={INK}
      >
        release registry (shared by stage, prod, and dr)
      </text>
      <line
        x1={col(1) - 16}
        y1="10"
        x2={col(1) - 16}
        y2="298"
        stroke={ACCENT}
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {rows.map((r, ri) => {
        const y = row(ri);
        const first = r.envs[0];
        const isRelease = r.branch === "release/1.0.0";
        const envList = isRelease
          ? [...r.envs, { c: 3, name: "dr", how: "after prod" }]
          : r.envs;
        return (
          <g key={r.branch}>
            <rect
              x="8"
              y={y}
              width="140"
              height="44"
              rx="22"
              fill={WHITE}
              stroke={LINE}
            />
            <text
              x="78"
              y={y + 27}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="12.5"
              fill={INK}
            >
              {r.branch}
            </text>
            <line
              x1="150"
              y1={y + 22}
              x2={col(first.c) - 6}
              y2={y + 22}
              stroke={ACCENT}
              strokeWidth="1.5"
              strokeDasharray={r.skip ? "5 4" : undefined}
              markerEnd="url(#flow-arr)"
            />
            {envList.map((e, i) => {
              const x = col(e.c);
              const prod = e.name === "prod" || e.name === "dr";
              return (
                <g key={e.name}>
                  {i > 0 && (
                    <line
                      x1={x - 28}
                      y1={y + 22}
                      x2={x - 6}
                      y2={y + 22}
                      stroke={ACCENT}
                      strokeWidth="1.5"
                      markerEnd="url(#flow-arr)"
                    />
                  )}
                  <rect
                    x={x}
                    y={y}
                    width="148"
                    height="44"
                    rx="10"
                    fill={prod ? DARK : SOFT}
                    stroke={prod ? DARK : ACCENT}
                  />
                  <text
                    x={x + 74}
                    y={y + 19}
                    textAnchor="middle"
                    fontFamily="var(--font-display)"
                    fontSize="14"
                    fill={prod ? PAPER : ACCENT}
                  >
                    {e.name}
                  </text>
                  <text
                    x={x + 74}
                    y={y + 35}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fill={prod ? PAPER : INK}
                  >
                    {e.how}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 4.1: the chain of components that turns a deploy into a pod taking traffic. */
export function DeployChain() {
  const rows = [
    [
      ["helm upgrade", "sends manifests"],
      ["API server", "writes to etcd"],
      ["Deployment controller", "creates ReplicaSet"],
      ["ReplicaSet controller", "creates pods"],
    ],
    [
      ["Scheduler", "picks a node"],
      ["kubelet", "pulls digest, starts app"],
      ["Readiness probe", "returns 200 OK"],
      ["EndpointSlice", "adds pod to Service"],
    ],
  ];
  return (
    <svg
      viewBox="0 0 890 224"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Deploy chain: helm upgrade sends manifests to the API server, which writes them to etcd. The Deployment controller creates a ReplicaSet, the ReplicaSet controller creates pods, the scheduler picks a node, the kubelet pulls the image and starts the container, the readiness probe passes, and the EndpointSlice adds the pod IP to the Service."
    >
      <defs>
        <Arrow id="chain-arr" />
      </defs>
      {rows.map((row, r) =>
        row.map(([name, what], i) => {
          const x = 8 + i * 226;
          const y = 16 + r * 124;
          const first = r === 0 && i === 0;
          const end = r === 1 && i === 3;
          return (
            <g key={name}>
              {i > 0 && (
                <line
                  x1={x - 26}
                  y1={y + 32}
                  x2={x - 6}
                  y2={y + 32}
                  stroke={ACCENT}
                  strokeWidth="1.5"
                  markerEnd="url(#chain-arr)"
                />
              )}
              <rect
                x={x}
                y={y}
                width="196"
                height="64"
                rx="10"
                fill={end ? DARK : first ? WHITE : SOFT}
                stroke={end ? DARK : first ? LINE : ACCENT}
              />
              <text
                x={x + 98}
                y={y + 28}
                textAnchor="middle"
                fontFamily={first ? "var(--font-mono)" : "var(--font-display)"}
                fontSize="14"
                fill={end ? PAPER : first ? INK : ACCENT}
              >
                {name}
              </text>
              <text
                x={x + 98}
                y={y + 47}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fill={end ? PAPER : INK}
              >
                {what}
              </text>
            </g>
          );
        })
      )}
      <path
        d="M784 80 V110 H106 V132"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#chain-arr)"
      />
    </svg>
  );
}

/** Figure 5.1: a rolling update of 2 replicas with maxSurge 1 and maxUnavailable 0. */
export function RollingUpdate() {
  type Pill = "old" | "new" | "starting";
  const steps: [string, Pill[]][] = [
    ["start", ["old", "old"]],
    ["add one", ["old", "old", "starting"]],
    ["swap", ["old", "new"]],
    ["add one", ["old", "new", "starting"]],
    ["done", ["new", "new"]],
  ];
  return (
    <svg
      viewBox="0 0 820 160"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Rolling update of two replicas: start with two v1.0.0 pods, add one v1.1.0 pod, terminate one old pod after the new pod passes readiness, add a second v1.1.0 pod, and finish with two v1.1.0 pods."
    >
      {steps.map(([title, pills], i) => {
        const x = 20 + i * 160;
        return (
          <g key={`${title}-${i}`}>
            <text
              x={x + 60}
              y="18"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="11"
              fill={INK}
            >
              {`${i + 1}. ${title}`}
            </text>
            {pills.map((pill, j) => (
              <g key={j}>
                <rect
                  x={x}
                  y={32 + j * 38}
                  width="120"
                  height="28"
                  rx="14"
                  fill={pill === "new" ? SOFT : pill === "old" ? WHITE : "none"}
                  stroke={pill === "old" ? LINE : ACCENT}
                  strokeDasharray={pill === "starting" ? "4 3" : undefined}
                />
                <text
                  x={x + 60}
                  y={50 + j * 38}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="11"
                  fill={pill === "old" ? INK : ACCENT}
                >
                  {pill === "old"
                    ? "v1.0.0"
                    : pill === "new"
                      ? "v1.1.0"
                      : "v1.1.0 starting"}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 5.2: why preStop prevents dropped requests during pod termination. */
export function GracefulShutdown() {
  return (
    <svg
      viewBox="0 0 880 216"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Graceful shutdown timeline. When Kubernetes terminates a pod, two tracks run in parallel. On the network track, EndpointSlice removes the pod IP and kube-proxy updates node rules over a few seconds. On the pod track, a preStop sleep of 10 seconds keeps the app accepting late packets until routing updates finish, then SIGTERM drains in-flight requests before terminationGracePeriodSeconds expires."
    >
      <defs>
        <Arrow id="shut-arr" />
      </defs>

      {/* Start event */}
      <rect
        x="10"
        y="76"
        width="132"
        height="52"
        rx="10"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="76"
        y="99"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13.5"
        fill={PAPER}
      >
        Pod terminating
      </text>
      <text
        x="76"
        y="116"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={PAPER}
      >
        t = 0s
      </text>

      {/* Branch paths */}
      <path
        d="M142 94 H174 V48 H198"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#shut-arr)"
      />
      <path
        d="M142 110 H174 V156 H198"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#shut-arr)"
      />

      {/* Top track: Network */}
      <text
        x="206"
        y="20"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        NETWORK TRACK (runs in parallel)
      </text>
      <rect
        x="206"
        y="28"
        width="206"
        height="42"
        rx="8"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="309"
        y="47"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fill={ACCENT}
      >
        EndpointSlice updated
      </text>
      <text
        x="309"
        y="62"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={INK}
      >
        pod IP marked terminating
      </text>

      <line
        x1="412"
        y1="49"
        x2="444"
        y2="49"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#shut-arr)"
      />
      <rect
        x="450"
        y="28"
        width="210"
        height="42"
        rx="8"
        fill={SOFT}
        stroke={ACCENT}
      />
      <text
        x="555"
        y="47"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fill={ACCENT}
      >
        kube-proxy / gateway sync
      </text>
      <text
        x="555"
        y="62"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={INK}
      >
        stops sending new traffic (~2-5s)
      </text>

      {/* Bottom track: Pod lifecycle */}
      <text
        x="206"
        y="128"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fill={MUTED}
      >
        POD TRACK (terminationGracePeriodSeconds: 45)
      </text>
      <rect
        x="206"
        y="136"
        width="206"
        height="44"
        rx="8"
        fill={WARN_BG}
        stroke={WARN_BORDER}
      />
      <text
        x="309"
        y="155"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fill={WARN_INK}
      >
        preStop: sleep 10
      </text>
      <text
        x="309"
        y="170"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={INK}
      >
        handles straggler packets safely
      </text>

      <line
        x1="412"
        y1="158"
        x2="444"
        y2="158"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#shut-arr)"
      />
      <rect
        x="450"
        y="136"
        width="210"
        height="44"
        rx="8"
        fill={WHITE}
        stroke={ACCENT}
      />
      <text
        x="555"
        y="155"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fill={ACCENT}
      >
        SIGTERM -&gt; app drains
      </text>
      <text
        x="555"
        y="170"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={INK}
      >
        finishes in-flight requests (~30s)
      </text>

      <line
        x1="660"
        y1="158"
        x2="692"
        y2="158"
        stroke={ACCENT}
        strokeWidth="1.5"
        markerEnd="url(#shut-arr)"
      />
      <rect
        x="698"
        y="136"
        width="172"
        height="44"
        rx="8"
        fill={DARK}
        stroke={DARK}
      />
      <text
        x="784"
        y="155"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13.5"
        fill={PAPER}
      >
        Clean exit 0
      </text>
      <text
        x="784"
        y="170"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={PAPER}
      >
        before SIGKILL at 45s
      </text>

      {/* Safe overlap callout line */}
      <line
        x1="412"
        y1="78"
        x2="412"
        y2="128"
        stroke={LINE}
        strokeDasharray="3 3"
      />
      <text
        x="422"
        y="107"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill={ACCENT}
      >
        routing clears before SIGTERM arrives
      </text>
    </svg>
  );
}

/** Figure 6.1: how a pod authenticates to Vault with a projected ServiceAccount token. */
export function VaultLogin() {
  const lanes = [
    { x: 110, name: "ledger-api pod" },
    { x: 380, name: "Vault" },
    { x: 650, name: "Kubernetes API" },
  ];
  const msgs: [number, number, string][] = [
    [650, 110, "1. projected token (audience: Vault, 1h TTL)"],
    [110, 380, "2. login with token and role ledger-api"],
    [380, 650, "3. TokenReview: is this token valid?"],
    [650, 380, "4. yes: SA ledger-api in prod-core"],
    [380, 110, "5. scoped Vault token for this app's paths"],
  ];
  return (
    <svg
      viewBox="0 0 760 330"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vault login sequence. Kubernetes projects a short-lived token scoped to Vault into the pod. The pod sends that token to Vault. Vault calls Kubernetes TokenReview to verify the service account and namespace, then returns a short-lived Vault token scoped to this app's paths."
    >
      <defs>
        <Arrow id="vault-arr" />
      </defs>
      {lanes.map((l) => (
        <g key={l.name}>
          <rect
            x={l.x - 90}
            y="8"
            width="180"
            height="40"
            rx="10"
            fill={l.name === "Vault" ? DARK : SOFT}
            stroke={l.name === "Vault" ? DARK : ACCENT}
          />
          <text
            x={l.x}
            y="33"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="14"
            fill={l.name === "Vault" ? PAPER : ACCENT}
          >
            {l.name}
          </text>
          <line
            x1={l.x}
            y1="48"
            x2={l.x}
            y2="320"
            stroke={LINE}
            strokeDasharray="4 4"
          />
        </g>
      ))}
      {msgs.map(([from, to, label], i) => {
        const y = 92 + i * 52;
        const dir = to > from ? -6 : 6;
        return (
          <g key={label}>
            <text
              x={(from + to) / 2}
              y={y - 8}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="11"
              fill={INK}
            >
              {label}
            </text>
            <line
              x1={from}
              y1={y}
              x2={to + dir}
              y2={y}
              stroke={ACCENT}
              strokeWidth="1.5"
              markerEnd="url(#vault-arr)"
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 6.2: the two ways a request reaches a pod. */
export function RequestPath() {
  const lanes = [
    {
      label: "STAGE, PROD, AND DR: API gateway is the only external path",
      boxes: [
        ["Client app", "sends access token"],
        ["API gateway", "checks token and rate plan"],
        ["Service", "ledger-api.prod-core"],
        ["Ready pods", "readiness controls membership"],
      ],
    },
    {
      label: "DEV AND QA: direct internal route skips the API gateway",
      boxes: [
        ["Tester", "calls /ledger-api/..."],
        ["Internal route", "strips /ledger-api prefix"],
        ["Service", "ledger-api.qa-core"],
        ["Ready pods", "readiness controls membership"],
      ],
    },
  ];
  return (
    <svg
      viewBox="0 0 880 212"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Request paths. In staging, production, and dr, a client app calls the API gateway, which checks the access token, subscription, and rate plan before forwarding to the Kubernetes Service and ready pods. In dev and qa, a tester calls an internal route that strips the service path prefix and forwards to the Service."
    >
      <defs>
        <Arrow id="req-arr" />
      </defs>
      {lanes.map((lane, li) => {
        const y = 28 + li * 100;
        return (
          <g key={lane.label}>
            <text
              x="8"
              y={y - 9}
              fontFamily="var(--font-mono)"
              fontSize="10.5"
              fill={MUTED}
            >
              {lane.label}
            </text>
            {lane.boxes.map(([name, what], i) => {
              const x = 8 + i * 220;
              const gw = name === "API gateway";
              return (
                <g key={name}>
                  {i > 0 && (
                    <line
                      x1={x - 26}
                      y1={y + 30}
                      x2={x - 6}
                      y2={y + 30}
                      stroke={ACCENT}
                      strokeWidth="1.5"
                      markerEnd="url(#req-arr)"
                    />
                  )}
                  <rect
                    x={x}
                    y={y}
                    width="190"
                    height="60"
                    rx="10"
                    fill={gw ? DARK : i === 0 ? WHITE : SOFT}
                    stroke={gw ? DARK : i === 0 ? LINE : ACCENT}
                  />
                  <text
                    x={x + 95}
                    y={y + 26}
                    textAnchor="middle"
                    fontFamily="var(--font-display)"
                    fontSize="14"
                    fill={gw ? PAPER : i === 0 ? INK : ACCENT}
                  >
                    {name}
                  </text>
                  <text
                    x={x + 95}
                    y={y + 44}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fill={gw ? PAPER : INK}
                  >
                    {what}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 7.1: expand-and-contract schema migration keeps rollback safe across releases. */
export function ExpandContract() {
  const phases = [
    {
      step: "Phase 1 · Expand",
      schema: "Add nullable entry_ref",
      app: "v1.0.0 ignores new column",
      rollback: "Safe: schema only adds",
      dark: false,
    },
    {
      step: "Phase 2 · Dual-write",
      schema: "Old + new columns coexist",
      app: "v1.1.0 writes both, backfill runs",
      rollback: "Safe: v1.0.0 still works",
      dark: false,
    },
    {
      step: "Phase 3 · Switch reads",
      schema: "Data verified in entry_ref",
      app: "v1.2.0 reads entry_ref",
      rollback: "Safe: old column still filled",
      dark: false,
    },
    {
      step: "Phase 4 · Contract",
      schema: "Drop old column + add NOT NULL",
      app: "v1.3.0 uses only entry_ref",
      rollback: "Old version retired",
      dark: true,
    },
  ];
  return (
    <svg
      viewBox="0 0 880 176"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Expand-and-contract migration in four phases. Phase 1 adds the nullable column while v1.0.0 ignores it. Phase 2 deploys v1.1.0 writing both shapes and backfills old rows, so rolling back to v1.0.0 stays safe. Phase 3 switches reads to the new column. Phase 4 drops the obsolete column in a later release."
    >
      <defs>
        <Arrow id="ec-arr" />
      </defs>
      {phases.map((p, i) => {
        const x = 8 + i * 222;
        return (
          <g key={p.step}>
            {i > 0 && (
              <line
                x1={x - 24}
                y1="82"
                x2={x - 6}
                y2="82"
                stroke={ACCENT}
                strokeWidth="1.5"
                markerEnd="url(#ec-arr)"
              />
            )}
            <rect
              x={x}
              y="14"
              width="198"
              height="148"
              rx="12"
              fill={p.dark ? DARK : WHITE}
              stroke={p.dark ? DARK : ACCENT}
            />
            <rect
              x={x + 12}
              y="26"
              width="174"
              height="24"
              rx="6"
              fill={p.dark ? "rgba(255,255,255,0.12)" : SOFT}
            />
            <text
              x={x + 99}
              y="42"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10.5"
              fill={p.dark ? PAPER : ACCENT}
            >
              {p.step}
            </text>
            <text
              x={x + 99}
              y="76"
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontSize="12.5"
              fill={p.dark ? PAPER : INK}
            >
              {p.schema}
            </text>
            <text
              x={x + 99}
              y="102"
              textAnchor="middle"
              fontFamily="var(--font-body)"
              fontSize="11"
              fill={p.dark ? "#cfdbe3" : MUTED}
            >
              {p.app}
            </text>
            <line
              x1={x + 16}
              y1="122"
              x2={x + 182}
              y2="122"
              stroke={p.dark ? "rgba(255,255,255,0.18)" : LINE}
            />
            <text
              x={x + 99}
              y="144"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill={p.dark ? "#a6ddfa" : ACCENT}
            >
              {p.rollback}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
