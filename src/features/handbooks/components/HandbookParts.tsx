import type { ReactNode } from "react";
import { getHandbookBySlug } from "../registry";
import { ClockIcon } from "./Icons";
import { HeroGlyphs } from "./HeroGlyphs";

type HandbookSlug = Parameters<typeof HeroGlyphs>[0]["handbook"];

export function handbookParts(slug: HandbookSlug) {
  const book = getHandbookBySlug(slug)!;
  const topics = book.toc.filter((item) => item.number);
  const entry = (id: string) => {
    const item = book.toc.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`${slug} has no contents entry for ${id}`);
    return item;
  };

  function Hero({ children }: { children: ReactNode }) {
    return (
      <header id="top" className="hero wash">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1>{book.title}</h1>
            <p className="hero__lead">{children}</p>
            <div className="hero__meta" aria-label="Handbook overview">
              <span className="hero__meta-time num">
                <ClockIcon size={13} aria-hidden="true" />~
                {book.readingTimeMinutes} min read
              </span>
              <span className="hero__meta-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero__meta-item num">
                {topics.length} chapters
              </span>
            </div>
          </div>

          <HeroGlyphs handbook={slug} />

          <div className="hero__card">
            <h3>Contents</h3>
            <ul className="hero__toc">
              {topics.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span>{item.number}</span> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    );
  }

  function Section({
    id,
    lead,
    children,
  }: {
    id: string;
    lead: ReactNode;
    children: ReactNode;
  }) {
    const item = entry(id);
    return (
      <section id={id} className="section">
        <div className="section__head">
          <div className="section__num">{item.number}</div>
          <div>
            <h2>{item.label}</h2>
            <p className="section__sub">{lead}</p>
          </div>
        </div>
        <div className="stack">{children}</div>
      </section>
    );
  }

  function Card({ id, children }: { id: string; children: ReactNode }) {
    return (
      <div id={id} className="card">
        <h3>{entry(id).label}</h3>
        {children}
      </div>
    );
  }

  return { Hero, Section, Card };
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {head.map((name) => (
              <th key={name}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], row) => (
            <tr key={row}>
              <td>
                <strong>{name}</strong>
              </td>
              {cells.map((cell, i) => (
                <td key={head[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Figure({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="figure">
      <div className="scroll-hint">← Swipe to scroll →</div>
      <div className="diagram-wrap">{children}</div>
      <figcaption className="diagram-caption">{caption}</figcaption>
    </figure>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre>
      <code>{children}</code>
    </pre>
  );
}

export function Warning({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="callout callout--warn">
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}

type Term = [name: string, meaning: string];

export function MentalModel({
  title,
  topic,
  note,
  root,
  parts,
  rule,
  hook,
  plain,
}: {
  title: string;
  topic: string;
  note: string;
  root: Term;
  parts: Term[];
  rule: string;
  hook: ReactNode;
  plain: string;
}) {
  return (
    <div className="mental-card">
      <div className="mm-title">{title}</div>
      <div className="mm-tree">
        <div className="mm-tree-head">
          {topic} <span>· {note}</span>
        </div>
        <div className="mm-root">
          <div className="mm-node-term">{root[0]}</div>
          <div className="mm-node-desc">{root[1]}</div>
        </div>
        <div className="mm-children">
          {parts.map(([name, meaning]) => (
            <div key={name} className="mm-node">
              <div className="mm-node-term">{name}</div>
              <div className="mm-node-desc">{meaning}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mm-rows">
        <div className="mm-row">
          <div className="mm-row-label">Shared rule</div>
          <div className="mm-row-strong">{rule}</div>
        </div>
        <div className="mm-row">
          <div className="mm-row-label">Memory hook</div>
          <div className="mm-row-strong">&quot;{hook}&quot;</div>
        </div>
        <div className="mm-row">
          <div className="mm-row-label">In practice</div>
          <div className="mm-row-plain">{plain}</div>
        </div>
      </div>
    </div>
  );
}

export function Checklist({
  items,
}: {
  items: [title: string, check: ReactNode][];
}) {
  return (
    <div className="checklist-panel">
      <h3>What to check</h3>
      <ul className="checklist-panel__grid">
        {items.map(([title, check], i) => (
          <li key={title}>
            <strong>
              {i + 1}. {title}
            </strong>
            {check}
          </li>
        ))}
      </ul>
    </div>
  );
}
