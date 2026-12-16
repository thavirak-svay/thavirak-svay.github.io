import { OverviewIcon, type OverviewIconName } from "./OverviewIcon";

export interface OverviewNote {
  /** What to do, or what people get wrong. */
  idea: string;
  why: string;
  /** The setting, code or name to look for. */
  names: string;
}

export interface OverviewPart {
  name: string;
  text: string;
  from: [icon: OverviewIconName, label: string];
  to: [icon: OverviewIconName, label: string];
  /** Which way the message goes; "none" when nothing is sent. */
  way: "to" | "back" | "both" | "none";
  sent: [icon: OverviewIconName, label: string];
  practice: OverviewNote;
  pitfall: OverviewNote;
  /** This part as it really looks, with the meaning beside every line. */
  real: {
    title: string;
    lines: {
      code: [name: string, value: string];
      means: string;
    }[];
  };
}

export interface TopicOverviewProps {
  topic: string;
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
  parts: OverviewPart[];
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

function Party({ icon, label }: { icon: OverviewIconName; label: string }) {
  return (
    <span className="part__party">
      <OverviewIcon name={icon} />
      {label}
    </span>
  );
}

function Note({ idea, why, names }: OverviewNote) {
  return (
    <dd>
      <b>{idea}</b>
      <p>{why}</p>
      <small>{names}</small>
    </dd>
  );
}

function answer(cell: string) {
  if (cell.startsWith("Yes")) return "yes";
  return cell === "No" ? "no" : "partly";
}

export function TopicOverview({
  topic,
  lead,
  basics,
  parts,
  changes,
  compare,
  lists,
  never,
  takeaway,
}: TopicOverviewProps) {
  return (
    <section id="sec-overview" className="overview container">
      <div className="sheet">
        <div className="sheet__head">
          <h2>
            <mark>{topic}</mark> overview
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

        <h3 className="sheet__title">How they work together</h3>
        <ol className="parts">
          {parts.map((part, i) => (
            <li key={part.name} className={`part tone-${i}`}>
              <h3>{part.name}</h3>
              <div className="part__story">
                <div className="part__scene">
                  <Party icon={part.from[0]} label={part.from[1]} />
                  <span className={`part__wire part__wire--${part.way}`}>
                    <OverviewIcon name={part.sent[0]} />
                    <span>{part.sent[1]}</span>
                  </span>
                  <Party icon={part.to[0]} label={part.to[1]} />
                </div>
                <p>{part.text}</p>
              </div>
              <dl className="part__notes">
                <dt>Best Practice</dt>
                <Note {...part.practice} />
                <dt>Common Pitfall</dt>
                <Note {...part.pitfall} />
              </dl>
              <div className="part__real">
                <h4>{part.real.title}</h4>
                <ul>
                  {part.real.lines.map(({ code: [name, value], means }) => (
                    <li key={name + value}>
                      <code>
                        {name}
                        <mark>{value}</mark>
                      </code>
                      <span>{means}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="sheet__section">
          <h3>Old and new</h3>
          <div className="sheet__scroll">
            <table className="changes">
              <thead>
                <tr>
                  <th scope="col">Job</th>
                  <th scope="col">Old</th>
                  <th scope="col">New</th>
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

        <div className="sheet__more">
          <div className="sheet__wide">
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
