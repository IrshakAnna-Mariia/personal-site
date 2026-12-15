import type { ReactNode } from "react";
import {
  certifications,
  education,
  experience,
  highlights,
  languages,
  profile,
  skills,
} from "@/data/profile";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/icons";
import ChatWidget from "@/components/ChatWidget";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Cherkasy", addressCountry: "UA" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["TypeScript", "React", "Node.js", "Next.js", "Express.js", "MongoDB"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <EducationSection />
        <Contact />
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={profile.cv}
          download
          className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm transition-colors hover:border-accent/40 hover:text-accent"
        >
          <DownloadIcon width={16} height={16} />
          Résumé
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pb-20 pt-20 sm:pt-28">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <MapPinIcon width={15} height={15} />
          {profile.location}
        </span>
        <span aria-hidden className="text-line">
          |
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden />
          {profile.availability}
        </span>
      </p>

      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-xl font-medium text-accent sm:text-2xl">
        {profile.title}
        <span className="font-normal text-subtle"> — {profile.focus}</span>
      </p>
      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-ink"
        >
          <MailIcon width={16} height={16} />
          Get in touch
        </a>
        <a
          href={profile.cv}
          download
          className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-sm transition-colors hover:border-accent/40 hover:text-accent"
        >
          <DownloadIcon width={16} height={16} />
          Download CV
        </a>
        <div className="ml-1 flex items-center gap-1">
          <IconLink href={profile.linkedin} label="LinkedIn">
            <LinkedInIcon />
          </IconLink>
          <IconLink href={profile.github} label="GitHub">
            <GitHubIcon />
          </IconLink>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-4">
        {highlights.map((h, i) => (
          <div
            key={h.label}
            className={`flex flex-col-reverse justify-end gap-1 p-5 sm:p-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
              i >= 2 ? "border-t border-line sm:border-t-0" : ""
            } ${i === 2 ? "sm:border-l" : ""}`}
          >
            <dt className="text-[13px] leading-snug text-muted">{h.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight text-ink">{h.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-accent"
    >
      {children}
    </a>
  );
}

function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid gap-6 border-t border-line py-16 sm:py-20 md:grid-cols-[180px_1fr] md:gap-12"
    >
      <h2
        id={`${id}-heading`}
        className="text-xs font-semibold uppercase tracking-[0.16em] text-accent md:pt-1.5"
      >
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" label="About">
      <div className="max-w-2xl space-y-5 text-[17px] leading-relaxed text-ink/85">
        {profile.summary.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div className="space-y-16">
        {experience.map((company) => (
          <article key={company.name}>
            <h3 className="text-2xl font-semibold tracking-tight text-ink">{company.name}</h3>
            {company.context && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{company.context}</p>
            )}

            <ol className="mt-8 space-y-12 border-l border-line">
              {company.roles.map((role) => (
                <li key={role.title + role.period} className="relative pl-7">
                  <span
                    aria-hidden
                    className="absolute -left-1.25 top-2 h-2.25 w-2.25 rounded-full border-2 border-accent bg-paper"
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h4 className="text-lg font-semibold text-ink">{role.title}</h4>
                    <p className="shrink-0 font-mono text-[13px] text-subtle">{role.period}</p>
                  </div>
                  {role.note && <p className="mt-1 text-sm italic text-muted">{role.note}</p>}

                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/80">
                    {role.points.map((point) => (
                      <li key={point.slice(0, 32)} className="relative pl-5">
                        <span
                          aria-hidden
                          className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-1.5">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" label="Skills">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="text-sm font-semibold text-ink">{s.group}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-muted">{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function EducationSection() {
  return (
    <Section id="education" label="Education">
      <div className="space-y-14">
        <ul className="space-y-7">
          {education.map((e) => (
            <li key={e.degree}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-base font-semibold text-ink">{e.degree}</h3>
                <p className="shrink-0 font-mono text-[13px] text-subtle">{e.period}</p>
              </div>
              <p className="mt-1 text-[15px] text-muted">
                {e.school}
                {e.note && <span className="text-accent"> · {e.note}</span>}
              </p>
            </li>
          ))}
        </ul>

        <div>
          <h3 className="text-sm font-semibold text-ink">Certifications</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.issuer} className="rounded-lg border border-line bg-white px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wider text-subtle">{c.issuer}</p>
                <p className="mt-1 text-[15px] text-ink">{c.names.join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Languages</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {languages.map((l) => (
              <div key={l.name}>
                <dt className="text-[15px] font-medium text-ink">{l.name}</dt>
                <dd className="mt-0.5 text-sm text-muted">{l.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, icon: <MailIcon /> },
    {
      href: profile.linkedin,
      label: "LinkedIn",
      value: "in/anna-mariia-irshak",
      icon: <LinkedInIcon />,
      external: true,
    },
    {
      href: profile.github,
      label: "GitHub",
      value: "IrshakAnna-Mariia",
      icon: <GitHubIcon />,
      external: true,
    },
  ];

  return (
    <Section id="contact" label="Contact">
      <h3 className="max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Let&apos;s build something reliable together.
      </h3>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
        I&apos;m open to Full-Stack and Frontend roles, remote or with relocation. The fastest way to
        reach me is by email.
      </p>
      <ul className="mt-10 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-accent-soft/60"
            >
              <span className="text-muted group-hover:text-accent">{l.icon}</span>
              <span className="w-20 text-sm text-subtle">{l.label}</span>
              <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">{l.value}</span>
              <ArrowUpRightIcon
                width={16}
                height={16}
                className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

async function Footer() {
  const year = await getYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <p>Built with Next.js and Tailwind CSS</p>
      </div>
    </footer>
  );
}
