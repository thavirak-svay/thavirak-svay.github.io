/** "core": learn it first. "later": learn it when a job needs it. "old": recognise it, don't use it. */
export type RoadmapKind = "core" | "later" | "old";

/** A box on the roadmap and the section of the handbook that explains it. */
export type RoadmapTopic = [
  label: string,
  sectionId: string,
  kind?: RoadmapKind,
];

/** With a title, the topics sit in one framed group; without, each gets its own line. */
export interface RoadmapBranch {
  title?: string;
  ordered?: boolean;
  topics: RoadmapTopic[];
}

export interface RoadmapStop {
  name: string;
  at: string;
  left?: RoadmapBranch;
  right?: RoadmapBranch;
}

export interface TopicRoadmapProps {
  lead: string;
  stages: { name: string; stops: RoadmapStop[] }[];
}

const KINDS: [RoadmapKind, string][] = [
  ["core", "Learn first"],
  ["later", "Learn when you need it"],
  ["old", "Recognize it, don't use it"],
];

function Topic({ topic: [label, at, kind = "core"] }: { topic: RoadmapTopic }) {
  return (
    <li>
      <a href={`#${at}`} className={`roadmap__topic roadmap__topic--${kind}`}>
        {label}
        {kind !== "core" && (
          <span className="sr-only">
            {" "}
            ({KINDS.find(([k]) => k === kind)?.[1]})
          </span>
        )}
      </a>
    </li>
  );
}

function Branch({
  side,
  branch,
}: {
  side: "left" | "right";
  branch: RoadmapBranch;
}) {
  const lines = branch.title ? 1 : branch.topics.length;
  return (
    <div className={`roadmap__branch roadmap__branch--${side}`}>
      {/* one dotted curve from the stop to each line of topics */}
      <svg
        viewBox={`0 0 100 ${lines * 10}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: lines }, (_, i) => {
          const y = i * 10 + 5;
          const mid = lines * 5;
          return <path key={y} d={`M0 ${mid} C50 ${mid} 50 ${y} 100 ${y}`} />;
        })}
      </svg>
      {branch.title ? (
        <div className="roadmap__group">
          <h4>{branch.title}</h4>
          {branch.ordered ? (
            <ol>
              {branch.topics.map((topic) => (
                <Topic key={topic[0]} topic={topic} />
              ))}
            </ol>
          ) : (
            <ul>
              {branch.topics.map((topic) => (
                <Topic key={topic[0]} topic={topic} />
              ))}
            </ul>
          )}
        </div>
      ) : (
        <ul className="roadmap__fan">
          {branch.topics.map((topic) => (
            <Topic key={topic[0]} topic={topic} />
          ))}
        </ul>
      )}
    </div>
  );
}

export function TopicRoadmap({ lead, stages }: TopicRoadmapProps) {
  return (
    <section id="sec-roadmap" className="overview container">
      <div className="sheet roadmap">
        <div className="sheet__head">
          <h2>
            <mark>Roadmap</mark>
          </h2>
          <p>{lead}</p>
          <ul className="roadmap__legend">
            {KINDS.map(([kind, label]) => (
              <li key={kind} className={`roadmap__topic--${kind}`}>
                <i aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ol className="roadmap__map">
          {stages.map((stage) => (
            <li key={stage.name} className="roadmap__stage">
              <h3>{stage.name}</h3>
              <ol>
                {stage.stops.map((stop) => (
                  <li key={stop.name} className="roadmap__stop">
                    <a href={`#${stop.at}`} className="roadmap__name">
                      {stop.name}
                    </a>
                    {stop.left && <Branch side="left" branch={stop.left} />}
                    {stop.right && <Branch side="right" branch={stop.right} />}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
