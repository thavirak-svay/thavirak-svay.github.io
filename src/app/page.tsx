import {
  LogoField,
  PrintButton,
  Resume,
  SectionNav,
  Years,
  contact,
  education,
  experienceYears,
  experiences,
  profile,
  projects,
  shortCompany,
  stack,
} from "@/features/portfolio";
import {
  siApachekafka,
  siGo,
  siNestjs,
  siSpringboot,
  siTypescript,
} from "simple-icons";

// Java's own marks are too fine to read as ASCII, so a bold 24x24 coffee cup stands in
const JAVA = {
  title: "Java",
  path: "M2 8.5h14v1.4h1.6a4.7 4.7 0 0 1 0 9.4h-2.4a5 5 0 0 1-4.2 2.2H7a5 5 0 0 1-5-5zM16 12.4v4.4h1.5a2.2 2.2 0 0 0 0-4.4zM5 6.8c-1.8-2.4 1.4-3.2 0-5.8h2.5c1.7 2.8-1.6 3.6 0 5.8zM10.2 6.8c-1.8-2.4 1.4-3.2 0-5.8h2.5c1.7 2.8-1.6 3.6 0 5.8z",
};

const logos = [
  JAVA,
  ...[siSpringboot, siNestjs, siGo, siTypescript, siApachekafka].map(
    ({ title, path }) => ({ title, path })
  ),
];

const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

// "October 2022 – Present" -> "Oct 2022 – Present"
const shortPeriod = (period: string) =>
  period.replace(/([A-Z][a-z]{2})[a-z]* (\d{4})/g, "$1 $2");

const SectionHead = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-[1.5rem] sm:text-[1.72rem] font-medium leading-[1.18] tracking-[-0.025em] text-(--text) mb-5 sm:mb-6">
    {children}
  </h2>
);

// Every section shares this rail, so all body text starts on one left edge.
const row =
  "grid sm:grid-cols-[10.5rem_minmax(0,1fr)] gap-x-8 border-t border-(--border)";

export default function Home() {
  const years = experienceYears();

  return (
    <>
      <Resume />
      <div className="relative print:hidden">
        <a
          href="#experience"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 key px-4 text-sm"
        >
          Skip to content
        </a>

        <div className="max-w-[88rem] mx-auto lg:grid lg:grid-cols-[min(33rem,42vw)_minmax(0,1fr)]">
          <header className="lg:p-4 lg:pr-0 lg:self-start pin:sticky pin:top-0 pin:flex pin:min-h-dvh">
            <div className="wash wash--side w-full flex flex-col px-5 pt-9 pb-7 sm:px-8 lg:py-8 short:pt-6 short:pb-5">
              <div>
                <h1 className="font-display text-[clamp(2.3rem,4vw,3.1rem)] short:text-[2.4rem] font-medium leading-[1.08] tracking-[-0.03em] text-(--text)">
                  Thavirak Svay
                </h1>
                <p className="font-display text-[1.15rem] font-medium tracking-[-0.015em] text-(--accent) mt-1.5 short:mt-0.5">
                  {profile.title}
                </p>
                <p className="text-[0.95rem] short:text-[0.88rem] text-(--text-body) leading-[1.65] short:leading-[1.5] mt-4 short:mt-2.5 max-w-[60ch] text-pretty">
                  {profile.summary()}
                </p>
              </div>

              {/* full-width band: the logo animation, beside the nav on desktop */}
              <div className="glyph-band relative -mx-5 sm:-mx-8 px-5 sm:px-8 my-5 short:my-3.5 h-72 sm:h-56 lg:h-auto lg:flex-1 lg:flex lg:items-center lg:py-4 short:py-2">
                <LogoField logos={logos} />
                <SectionNav sections={sections} />
              </div>

              <div>
                <dl className="grid grid-cols-2 gap-x-5 gap-y-2.5 short:gap-y-1.5">
                  {[
                    {
                      label: "Experience",
                      value: (
                        <>
                          <Years built={years} />+ years
                        </>
                      ),
                    },
                    { label: "Based in", value: profile.location },
                    {
                      label: "Tech stack",
                      value: "Java, Spring Boot, Kafka, WSO2, NestJS",
                    },
                    {
                      label: "Domains",
                      value: "Banking, E-commerce, Healthcare",
                    },
                  ].map((f) => (
                    <div key={f.label}>
                      <dt className="text-[0.78rem] text-(--muted)">
                        {f.label}
                      </dt>
                      <dd className="text-[0.9rem] short:text-[0.84rem] font-medium text-(--text) tabular-nums leading-snug">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="grid grid-cols-2 gap-2.5 mt-5 short:mt-3.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="key key-primary text-[0.86rem]"
                  >
                    Get in touch
                  </a>
                  <PrintButton className="key text-[0.86rem]" />
                </div>

                {/* Plain anchor avoids RSC flight chunk mismatches on static export / GitHub Pages */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/handbooks/" className="handbook-bar mt-2.5">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="handbook-bar__icon shrink-0"
                    >
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                    </svg>
                    <span className="text-[0.84rem] font-medium truncate">
                      Explore my handbooks
                    </span>
                  </span>
                  <span aria-hidden="true" className="handbook-bar__arrow">
                    ↗
                  </span>
                </a>

                <ul className="grid grid-cols-2 xl:flex xl:justify-between gap-x-4 gap-y-1.5 mt-4 short:mt-3 text-[0.84rem]">
                  {[
                    { label: contact.email, href: `mailto:${contact.email}` },
                    { label: contact.phone, href: contact.phoneHref },
                    {
                      label: "LinkedIn",
                      href: contact.linkedin,
                      external: true,
                    },
                    { label: "GitHub", href: contact.github, external: true },
                  ].map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...(l.external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="text-(--text-body) underline decoration-(--border-dark) underline-offset-4 hover:text-(--accent) hover:decoration-(--accent) transition-colors duration-(--dur-micro)"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </header>

          <main className="px-5 sm:px-8 xl:pl-16 xl:pr-12 pt-8 pb-20 lg:pt-11 max-w-[54rem] space-y-14 sm:space-y-18">
            <section id="experience">
              <SectionHead>Experience</SectionHead>
              <ol>
                {experiences.map((job) => (
                  <li key={job.id} className={`${row} gap-y-5 py-7 last:pb-0`}>
                    <div className="sm:sticky sm:top-8 sm:self-start">
                      <h3 className="font-display text-[1.15rem] font-medium tracking-[-0.015em] text-(--text)">
                        {shortCompany(job.company)}
                      </h3>
                      <p className="text-[0.8rem] text-(--muted) tabular-nums mt-1">
                        {shortPeriod(job.period)}
                      </p>
                      <ul
                        className="flex flex-wrap items-start gap-1.5 mt-3.5"
                        aria-label="Stack"
                      >
                        {job.stack.map((s) => (
                          <li key={s} className="tech-tag">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-7">
                      {job.stages.map((stage) => (
                        <div key={stage.title}>
                          <h4 className="font-display text-[1rem] font-medium text-(--text)">
                            {stage.title}
                          </h4>
                          {job.stages.length > 1 && stage.period && (
                            <p className="text-[0.78rem] text-(--muted) tabular-nums mt-0.5">
                              {shortPeriod(stage.period)}
                            </p>
                          )}
                          <ul className="mt-2.5 space-y-2 list-disc pl-5 marker:text-(--accent)">
                            {stage.items.map((r) => (
                              <li
                                key={r}
                                className="text-[0.9rem] text-(--text-body) leading-[1.66]"
                              >
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="projects">
              <SectionHead>Projects</SectionHead>

              <ul>
                {projects.map((p) => (
                  <li key={p.title} className={`${row} gap-y-1 py-6 last:pb-0`}>
                    <p className="text-[0.84rem] text-(--muted) sm:pt-0.5">
                      {p.company}
                    </p>
                    <div>
                      <h3 className="font-display text-[1.08rem] font-medium tracking-[-0.015em] text-(--text)">
                        {p.href ? (
                          <a
                            href={p.href}
                            className="underline decoration-(--border-dark) underline-offset-4 hover:text-(--accent) hover:decoration-(--accent) transition-colors duration-(--dur-micro)"
                          >
                            {p.title} ↗
                          </a>
                        ) : (
                          p.title
                        )}
                      </h3>
                      <p className="text-[0.9rem] text-(--text-body) leading-[1.66] mt-1.5">
                        {p.summary}
                      </p>
                      <ul className="flex flex-wrap items-start gap-1.5 mt-3">
                        {p.tags.map((tag) => (
                          <li key={tag} className="tech-tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section id="skills">
              <SectionHead>Skills</SectionHead>
              <dl>
                {stack.map((g) => (
                  <div
                    key={g.category}
                    className={`${row} items-center gap-y-2 py-3.5 last:pb-0`}
                  >
                    <dt className="text-[0.92rem] font-medium text-(--text)">
                      {g.category}
                    </dt>
                    <dd className="flex flex-wrap items-start content-start gap-1.5">
                      {g.items.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="education">
              <SectionHead>Education</SectionHead>
              <div>
                {education.map((ed) => (
                  <div
                    key={ed.id}
                    className={`${row} items-baseline gap-y-2 py-5 last:pb-0`}
                  >
                    <div>
                      <h3 className="font-display text-[1.1rem] font-medium tracking-[-0.015em] text-(--text)">
                        {ed.institution}
                      </h3>
                      <p className="text-[0.8rem] text-(--muted) tabular-nums mt-1">
                        {ed.period}
                      </p>
                    </div>
                    <p className="text-[0.92rem] text-(--text-body) leading-relaxed">
                      {ed.degree}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <footer className="pt-6 border-t border-(--border) text-[0.82rem] text-(--muted)">
              © {new Date().getFullYear()} Thavirak Svay
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
