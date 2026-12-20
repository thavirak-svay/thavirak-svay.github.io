import { OverviewIcon, type OverviewIconName } from "./OverviewIcon";

export interface TopicOverviewProps {
  lead: string;
  /** What the topic is about, before any product or protocol name. */
  basics: {
    goalsTitle: string;
    goals: [term: string, meaning: string][];
    ideasTitle: string;
    /** "but" is what the idea leaves unsolved, which the next idea answers. */
    ideas: {
      icon: OverviewIconName;
      name: string;
      text: string;
      but: string;
    }[];
  };
  /** Standalone summary grouped by topic area, independent of handbook chapters. */
  topicsTitle: string;
  topics: {
    title: string;
    summary: string;
    points: string[];
  }[];
  changes: { job: string; before: string; now: string; why: string }[];
  /** In a column with a "No", every answer is marked yes, no or partly. */
  compare: { title: string; head: string[]; rows: string[][] };
  lists: {
    title: string;
    ordered?: boolean;
    rows: [term: string, meaning: string][];
  }[];
  never: string[];
  takeaway: string;
}

function answer(cell: string) {
  if (cell.startsWith("Yes")) return "yes";
  return cell === "No" ? "no" : "partly";
}

export function TopicOverview({
  lead,
  basics,
  topicsTitle,
  topics,
  changes,
  compare,
  lists,
  never,
  takeaway,
}: TopicOverviewProps) {
  return (
    <section id="sec-summary" className="overview container">
      <div className="sheet">
        <div className="sheet__head">
          <h2>
            <mark>Summary</mark>
          </h2>
          <p>{lead}</p>
        </div>

        <div className="sheet__section">
          <h3>The fundamentals</h3>
          <h4>{basics.goalsTitle}</h4>
          <dl className="goals">
            {basics.goals.map(([term, meaning]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
          <h4>{basics.ideasTitle}</h4>
          <ul className="ideas">
            {basics.ideas.map((idea) => (
              <li key={idea.name}>
                <OverviewIcon name={idea.icon} />
                <b>{idea.name}</b>
                <p>{idea.text}</p>
                <p className="ideas__but">
                  <b>But</b> {idea.but}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="sheet__section">
          <h3>{topicsTitle}</h3>
          <ul className="topic-grid">
            {topics.map(({ title, summary, points }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p className="topic-grid__summary">{summary}</p>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="sheet__section">
          <h3>Legacy and modern</h3>
          <div className="sheet__scroll">
            <table className="changes">
              <thead>
                <tr>
                  <th scope="col">Job</th>
                  <th scope="col">Legacy</th>
                  <th scope="col">Modern</th>
                  <th scope="col">Why it changed</th>
                </tr>
              </thead>
              <tbody>
                {changes.map((change) => (
                  <tr key={change.job}>
                    <th scope="row">{change.job}</th>
                    <td>{change.before}</td>
                    <td>{change.now}</td>
                    <td>{change.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="sheet__section">
          <h3>{compare.title}</h3>
          <div className="sheet__scroll">
            <table>
              <thead>
                <tr>
                  {compare.head.map((name) => (
                    <th key={name} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map(([name, ...cells]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {cells.map((cell, i) => (
                      <td
                        key={compare.head[i + 1]}
                        data-answer={
                          compare.rows.some((row) => row[i + 1] === "No")
                            ? answer(cell)
                            : undefined
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="sheet__more">
          {lists.map((list) => {
            const List = list.ordered ? "ol" : "ul";
            return (
              <div key={list.title}>
                <h3>{list.title}</h3>
                <List className="sheet__rows">
                  {list.rows.map(([term, meaning]) => (
                    <li key={term}>
                      <b>{term}</b>
                      <span>{meaning}</span>
                    </li>
                  ))}
                </List>
              </div>
            );
          })}

          <div className="sheet__never">
            <h3>Never</h3>
            <ul>
              {never.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="sheet__takeaway">
            <h3>Takeaway</h3>
            <p>{takeaway}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
