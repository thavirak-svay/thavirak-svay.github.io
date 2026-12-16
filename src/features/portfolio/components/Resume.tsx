import type { ReactNode } from "react";
import { Summary } from "./Years";
import {
  profile,
  contact,
  experienceYears,
  experiences,
  education,
  stack,
  shortCompany,
} from "../data/content";

// Print-only A4 layout. Shown instead of the site when printing / saving as PDF.

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display text-[10.5pt] font-semibold text-(--accent) border-b border-(--border) pb-[1mm] mb-[2.2mm]">
    {children}
  </h2>
);

const iconProps = {
  width: 12,
  height: 12,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "w-[3.2mm] h-[3.2mm] shrink-0 text-(--accent)",
};

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg {...iconProps}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const GlobeIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const LinkedInIcon = () => (
  <svg {...iconProps}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg {...iconProps}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Resume = () => {
  const years = experienceYears();
  const links: { label: string; href: string; icon: ReactNode }[] = [
    { label: contact.phone, href: contact.phoneHref, icon: <PhoneIcon /> },
    {
      label: contact.email,
      href: `mailto:${contact.email}`,
      icon: <MailIcon />,
    },
    {
      label: profile.website,
      href: `https://${profile.website}`,
      icon: <GlobeIcon />,
    },
    {
      label: contact.linkedin.replace("https://", ""),
      href: contact.linkedin,
      icon: <LinkedInIcon />,
    },
    {
      label: contact.github.replace("https://", ""),
      href: contact.github,
      icon: <GitHubIcon />,
    },
  ];

  return (
    <article className="resume hidden print:flex print:flex-col text-(--text)">
      <div className="h-[4mm] shrink-0 bg-(--accent)" />
      <div className="grid grid-cols-[68mm_1fr] flex-1 min-h-0">
        <aside className="bg-(--white) border-r border-(--border-dark) px-[6.5mm] py-[8.5mm] space-y-[4.5mm]">
          <div>
            <h1 className="font-display text-[21pt] font-semibold leading-none tracking-tight">
              {profile.name}
            </h1>
            <p className="font-display text-[11.2pt] font-medium text-(--accent) mt-[1.6mm]">
              {profile.title}
            </p>
            <p className="text-[8.8pt] text-(--muted) mt-[0.8mm]">
              {profile.location}
            </p>
          </div>

          <ul className="space-y-[1.2mm] text-[8.8pt]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex items-center gap-[2mm] text-(--text-body) leading-[1.32]"
                >
                  {l.icon}
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <section>
            <Heading>Profile</Heading>
            <p className="text-[8.8pt] leading-[1.42] text-(--text-body)">
              <Summary built={years} />
            </p>
          </section>

          <section>
            <Heading>Skills</Heading>
            <dl className="space-y-[1.6mm]">
              {stack.map((g) => (
                <div key={g.category}>
                  <dt className="font-display text-[8.8pt] font-semibold">
                    {g.category}
                  </dt>
                  <dd className="text-[8.8pt] leading-[1.38] text-(--text-body)">
                    {g.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <Heading>Education</Heading>
            {education.map((ed) => (
              <div key={ed.id} className="text-[8.8pt] leading-[1.38]">
                <p className="font-display font-semibold">{ed.degree}</p>
                <p className="text-(--text-body)">
                  {ed.institution}, {ed.period}
                </p>
              </div>
            ))}
          </section>
        </aside>

        <main className="px-[8.5mm] py-[8.5mm]">
          <Heading>Work experience</Heading>
          <div className="space-y-[5.5mm]">
            {experiences.map((job) => (
              <section key={job.id} className="break-inside-avoid-page">
                <div className="flex items-baseline justify-between gap-[3mm]">
                  <h3 className="font-display text-[11.8pt] font-semibold text-(--accent)">
                    {shortCompany(job.company)}
                  </h3>
                  <p className="text-[9.2pt] text-(--muted) whitespace-nowrap">
                    {job.period}
                  </p>
                </div>
                {job.stages.map((stage) => (
                  <div key={stage.title} className="mt-[3mm]">
                    <div className="flex items-baseline justify-between gap-[3mm]">
                      <h4 className="font-display text-[10.2pt] font-semibold">
                        {stage.title}
                      </h4>
                      {stage.period && job.stages.length > 1 && (
                        <p className="text-[8.6pt] text-(--muted) whitespace-nowrap">
                          {stage.period}
                        </p>
                      )}
                    </div>
                    <ul className="mt-[1mm] space-y-[1.2mm] list-disc pl-[4mm] marker:text-(--accent)">
                      {stage.items.map((item) => (
                        <li
                          key={item}
                          className="text-[9.2pt] leading-[1.42] text-(--text-body)"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </main>
      </div>
    </article>
  );
};
