import type { ReactNode } from "react";
import Demo from "./_components/demo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillforge.app";
const SITE_NAME = "Skillforge";
const DESCRIPTION =
  "Install public skills, share private skills inside your team or keep them personal, and build custom skills for your workflow — no code required.";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-surface text-foreground">
      <JsonLd />
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Pillars />
        <Demo />
        <Builder />
        <PublicLibrary />
        <UseCases />
        <Templates />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon`,
        sameAs: [
          "https://twitter.com/skillforge",
          "https://github.com/skillforge",
          "https://www.linkedin.com/company/skillforge",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE_NAME,
        operatingSystem: "Web",
        applicationCategory: "BusinessApplication",
        description: DESCRIPTION,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "Public AI skill library",
          "Private team-shared skills",
          "Personal private skills",
          "No-code drag-and-drop skill builder",
          "Skill templates",
          "Versioned skills",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[color-mix(in_oklab,var(--surface)_70%,transparent)] border-b border-border-soft">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <LogoMark />
          <span className="text-lg">Skillforge</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-foreground/70 md:flex">
          <a href="#pillars" className="hover:text-foreground">Public · Private · Custom</a>
          <a href="#builder" className="hover:text-foreground">Builder</a>
          <a href="#library" className="hover:text-foreground">Library</a>
          <a href="#templates" className="hover:text-foreground">Templates</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden text-sm font-medium text-foreground/80 hover:text-foreground sm:inline"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-strong"
          >
            Start with a Skill
          </a>
        </div>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <span className="grid h-8 w-8 place-items-center rounded-xl bg-linear-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-white shadow-sm">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l2.5 5 5.5 1-4 4 1 5.5L12 16l-5 2.5 1-5.5-4-4 5.5-1z" />
      </svg>
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 10%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(50% 50% at 90% 30%, rgba(6,182,212,0.15), transparent 60%), radial-gradient(40% 40% at 70% 90%, rgba(236,72,153,0.12), transparent 60%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pt-28 lg:pb-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white/70 px-3 py-1 text-xs font-medium text-brand-strong backdrop-blur dark:bg-white/5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Public · Private · Custom
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Public, private, and your own —{" "}
            <span className="bg-linear-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              every AI skill
            </span>{" "}
            in one place.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-foreground/70">
            Install public skills, share private skills inside your team or
            keep them personal, and build custom skills for your workflow — no
            code required.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#cta"
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:-translate-y-px hover:bg-brand-strong"
            >
              Start with a Skill
            </a>
            <a
              href="#library"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border-soft bg-white/80 px-6 text-base font-medium text-foreground/80 backdrop-blur transition hover:bg-white dark:bg-white/5 dark:hover:bg-white/10"
            >
              Browse skills →
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-foreground/60">
            <Stat label="Public skills" value="500+" />
            <Stat label="Custom skills shipped" value="12k" />
            <Stat label="Avg. build time" value="6 min" />
          </div>
        </div>

        <SkillShowcase />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xl font-semibold text-foreground">{value}</span>
      <span className="text-xs uppercase tracking-wide">{label}</span>
    </div>
  );
}

function SkillShowcase() {
  // Static visual: stacked skill cards, one from each tier, on a soft canvas.
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 translate-y-6 rounded-4xl bg-linear-to-br from-violet-200/60 via-pink-200/40 to-cyan-200/50 blur-2xl" />
      <div className="rounded-[1.75rem] border border-border-soft bg-white/80 p-5 shadow-xl shadow-violet-500/10 backdrop-blur dark:bg-white/5">
        <div className="flex items-center justify-between border-b border-border-soft pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-medium text-foreground/50">
            your skill library
          </span>
        </div>

        <div className="mt-4 flex gap-1.5 text-xs">
          <Tab active>All</Tab>
          <Tab>Public</Tab>
          <Tab>Private</Tab>
          <Tab>Custom</Tab>
        </div>

        <div className="mt-4 space-y-3">
          <SkillRow
            icon={<SearchIcon />}
            tone="violet"
            name="Web research"
            sub="Verified · 24k installs"
            badge="Public"
            badgeTone="violet"
          />
          <SkillRow
            icon={<ChatIcon />}
            tone="cyan"
            name="Customer reply (Acme tone)"
            sub="Shared with your team"
            badge="Private · Team"
            badgeTone="cyan"
          />
          <SkillRow
            icon={<MailIcon />}
            tone="pink"
            name="Inbox triage"
            sub="Only visible to you"
            badge="Private · You"
            badgeTone="pink"
          />
          <SkillRow
            icon={<SparkIcon />}
            tone="amber"
            name="Lead enrichment v2"
            sub="Drafted · last edited 2m ago"
            badge="Custom"
            badgeTone="amber"
          />
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-surface px-3 py-2.5 text-xs">
          <span className="text-foreground/60">+ New skill</span>
          <span className="font-medium text-brand-strong">Open builder →</span>
        </div>
      </div>
    </div>
  );
}

function Tab({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={
        "rounded-full px-3 py-1 font-medium transition " +
        (active
          ? "bg-brand text-white"
          : "bg-surface text-foreground/60")
      }
    >
      {children}
    </span>
  );
}

function SkillRow({
  icon,
  tone,
  name,
  sub,
  badge,
  badgeTone,
}: {
  icon: ReactNode;
  tone: "violet" | "pink" | "amber" | "cyan";
  name: string;
  sub: string;
  badge: string;
  badgeTone: "violet" | "pink" | "amber" | "cyan";
}) {
  const tones: Record<"violet" | "pink" | "amber" | "cyan", string> = {
    violet: "from-violet-500 to-fuchsia-500",
    pink: "from-pink-500 to-rose-500",
    amber: "from-amber-400 to-orange-500",
    cyan: "from-cyan-500 to-sky-500",
  };
  const badges: Record<"violet" | "pink" | "amber" | "cyan", string> = {
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
    pink: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-200",
    amber: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200",
    cyan: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-200",
  };
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border-soft bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-sm dark:bg-white/5">
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-linear-to-br ${tones[tone]} text-white`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold">{name}</div>
        <div className="truncate text-[11px] text-foreground/55">{sub}</div>
      </div>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${badges[badgeTone]}`}>
        {badge}
      </span>
    </div>
  );
}

function Pillars() {
  return (
    <section id="pillars" className="border-t border-border-soft bg-white py-24 dark:bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Three kinds of skills</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            One place for every skill, however you use it.
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Whether it&apos;s a community-vetted skill, something only your team
            should see, or a skill you build for your exact workflow — they all
            live in one library.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <PillarCard
            tone="violet"
            badge="Public"
            icon={<GlobeIcon />}
            title="Public skills"
            blurb="Hundreds of verified and community skills, ready to install in one click."
            chips={["Free", "Verified", "Community"]}
          />
          <PillarCard
            tone="cyan"
            badge="Private"
            icon={<LockIcon />}
            title="Private skills"
            blurb="Keep skills personal, or share them across your team — never visible to anyone else."
            chips={["Personal", "Team-shared"]}
            split
          />
          <PillarCard
            tone="amber"
            badge="Custom"
            icon={<SparkIcon />}
            title="Custom skills"
            blurb="Build your own from scratch. Drag, drop, connect — no engineering team required."
            chips={["No-code", "Reusable", "Versioned"]}
          />
        </div>
      </div>
    </section>
  );
}

function PillarCard({
  tone,
  badge,
  icon,
  title,
  blurb,
  chips,
  split,
}: {
  tone: "violet" | "cyan" | "amber";
  badge: string;
  icon: ReactNode;
  title: string;
  blurb: string;
  chips: string[];
  split?: boolean;
}) {
  const tones: Record<"violet" | "cyan" | "amber", { grad: string; soft: string; ring: string }> = {
    violet: {
      grad: "from-violet-500 to-fuchsia-500",
      soft: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-200",
      ring: "ring-violet-200 dark:ring-violet-500/30",
    },
    cyan: {
      grad: "from-cyan-500 to-sky-500",
      soft: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-200",
      ring: "ring-cyan-200 dark:ring-cyan-500/30",
    },
    amber: {
      grad: "from-amber-400 to-orange-500",
      soft: "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200",
      ring: "ring-amber-200 dark:ring-amber-500/30",
    },
  };
  const t = tones[tone];
  return (
    <article className="relative flex flex-col rounded-2xl border border-border-soft bg-surface p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10">
      <div className="flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br ${t.grad} text-white shadow-sm`}>
          {icon}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${t.soft} ${t.ring}`}>
          {badge}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-foreground/70">{blurb}</p>

      <div className="mt-5">
        {split ? (
          <div className="grid grid-cols-2 gap-2">
            {chips.map((c) => (
              <div
                key={c}
                className={`rounded-xl px-3 py-2 text-center text-xs font-semibold ring-1 ${t.soft} ${t.ring}`}
              >
                {c}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <span
                key={c}
                className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${t.soft} ${t.ring}`}
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function Builder() {
  return (
    <section id="builder" className="border-t border-border-soft bg-surface py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionEyebrow>Drag-and-drop builder</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Build a custom skill in minutes.
          </h2>
          <p className="mt-4 max-w-lg text-lg text-foreground/70">
            Open a canvas, drop in steps, draw a line between them. Your skill
            is reusable, versioned, and ready to share — publicly or just with
            your team.
          </p>
          <ul className="mt-8 space-y-4">
            <FeatureLine title="Visual canvas" body="Compose steps with auto-layout and live previews of each step's output." />
            <FeatureLine title="Test before publish" body="Trigger a single step to inspect its output before anyone else uses it." />
            <FeatureLine title="Publish how you like" body="Keep it private, share with your team, or submit to the public library." />
          </ul>
        </div>

        <BuilderCanvas />
      </div>
    </section>
  );
}

function BuilderCanvas() {
  return (
    <div className="rounded-[1.75rem] border border-border-soft bg-white p-6 shadow-sm dark:bg-white/5">
      <div className="flex items-center justify-between border-b border-border-soft pb-3">
        <span className="text-sm font-semibold">Skill · lead-enricher</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Draft
        </span>
      </div>

      <div className="relative h-85 w-full">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 340"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="line2" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <path d="M70 80 C 150 80, 170 180, 240 180" stroke="url(#line2)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M240 180 C 300 180, 310 280, 350 280" stroke="url(#line2)" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>

        <CanvasNode className="left-2 top-8" tone="violet" icon={<TriggerIcon />} title="Input" sub="Lead email" />
        <CanvasNode className="left-[40%] top-35" tone="pink" icon={<SearchIcon />} title="Enrich" sub="Find company" />
        <CanvasNode className="right-2 top-60" tone="cyan" icon={<DatabaseIcon />} title="Write to CRM" sub="HubSpot" />
      </div>

      <div className="flex items-center justify-between border-t border-border-soft pt-3 text-xs">
        <span className="text-foreground/55">3 steps · 2 connections</span>
        <span className="font-medium text-brand-strong">Test run →</span>
      </div>
    </div>
  );
}

function CanvasNode({
  className,
  tone,
  icon,
  title,
  sub,
}: {
  className?: string;
  tone: "violet" | "pink" | "amber" | "cyan";
  icon: ReactNode;
  title: string;
  sub: string;
}) {
  const tones: Record<"violet" | "pink" | "amber" | "cyan", string> = {
    violet: "from-violet-500 to-fuchsia-500",
    pink: "from-pink-500 to-rose-500",
    amber: "from-amber-400 to-orange-500",
    cyan: "from-cyan-500 to-sky-500",
  };
  return (
    <div
      className={`absolute w-44 rounded-2xl border border-border-soft bg-white p-3 shadow-md shadow-black/4 dark:bg-white/10 ${className ?? ""}`}
    >
      <div className="flex items-center gap-2">
        <span className={`grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br ${tones[tone]} text-white`}>
          {icon}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold leading-tight">{title}</div>
          <div className="truncate text-[11px] text-foreground/60">{sub}</div>
        </div>
      </div>
    </div>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-strong">
      {children}
    </span>
  );
}

function FeatureLine({ title, body }: { title: string; body: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-strong">
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </span>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-foreground/65">{body}</div>
      </div>
    </li>
  );
}

function PublicLibrary() {
  const skills = [
    { title: "Email", body: "Send, draft, parse, and reply across Gmail and Outlook.", icon: <MailIcon />, tone: "cyan" as const },
    { title: "Web scraping", body: "Pull structured data from any site, handle pagination, respect robots.txt.", icon: <SearchIcon />, tone: "pink" as const },
    { title: "Scheduling", body: "Read calendars, propose times, and book meetings on your behalf.", icon: <ClockIcon />, tone: "amber" as const },
    { title: "Analysis", body: "Summarize, classify, and extract from docs, CSVs, and conversations.", icon: <BrainIcon />, tone: "violet" as const },
    { title: "Slack & Teams", body: "Post updates, listen to channels, and respond to mentions.", icon: <ChatIcon />, tone: "emerald" as const },
    { title: "Databases", body: "Query Postgres, Notion, Airtable, and Sheets — no SQL needed.", icon: <DatabaseIcon />, tone: "cyan" as const },
  ];

  return (
    <section id="library" className="border-t border-border-soft bg-white py-24 dark:bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Public skill library</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with what&apos;s already built.
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Install a public skill in one click — or use it as the starting
              point for a private or custom one.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2 text-sm font-medium text-foreground/80 transition hover:bg-white"
          >
            Browse all 500+ skills →
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <SkillCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  title,
  body,
  icon,
  tone,
}: {
  title: string;
  body: string;
  icon: ReactNode;
  tone: "violet" | "pink" | "amber" | "emerald" | "cyan";
}) {
  const tones: Record<"violet" | "pink" | "amber" | "emerald" | "cyan", string> = {
    violet: "from-violet-500 to-fuchsia-500",
    pink: "from-pink-500 to-rose-500",
    amber: "from-amber-400 to-orange-500",
    emerald: "from-emerald-500 to-teal-500",
    cyan: "from-cyan-500 to-sky-500",
  };
  return (
    <div className="group rounded-2xl border border-border-soft bg-surface p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10">
      <div className="flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br ${tones[tone]} text-white shadow-sm`}>
          {icon}
        </span>
        <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">
          Public
        </span>
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-6 text-foreground/65">{body}</p>
    </div>
  );
}

function UseCases() {
  const cases = [
    {
      tag: "Marketing",
      tone: "pink" as const,
      title: "A content calendar that fills itself",
      bullets: [
        "Public: Web search + competitor scraping",
        "Private: Your team's brand voice prompt",
        "Custom: Weekly draft-and-publish loop",
      ],
    },
    {
      tag: "Business ops",
      tone: "cyan" as const,
      title: "Onboard new customers automatically",
      bullets: [
        "Public: CRM watcher + email sender",
        "Private: Your onboarding playbook",
        "Custom: Pipeline tying it together",
      ],
    },
    {
      tag: "Personal",
      tone: "amber" as const,
      title: "An assistant that actually does the work",
      bullets: [
        "Public: Gmail + calendar skills",
        "Private: Your own \"reply in my tone\"",
        "Custom: Morning triage routine",
      ],
    },
  ];

  return (
    <section id="use-cases" className="border-t border-border-soft bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <SectionEyebrow>Real-world use cases</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Skills, mixed to fit the job.
            </h2>
          </div>
          <p className="max-w-md text-foreground/65">
            Most useful workflows combine all three tiers — public building
            blocks, a few private ones with your context, and custom glue.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {cases.map((c) => (
            <UseCaseCard key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseCard({
  tag,
  tone,
  title,
  bullets,
}: {
  tag: string;
  tone: "pink" | "cyan" | "amber";
  title: string;
  bullets: string[];
}) {
  const tones: Record<"pink" | "cyan" | "amber", string> = {
    pink: "bg-pink-50 text-pink-700 ring-pink-200 dark:bg-pink-500/10 dark:text-pink-200 dark:ring-pink-500/30",
    cyan: "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-200 dark:ring-cyan-500/30",
    amber: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/30",
  };
  return (
    <article className="flex flex-col rounded-2xl border border-border-soft bg-white p-6 dark:bg-white/5">
      <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
        {tag}
      </span>
      <h3 className="mt-4 text-xl font-semibold leading-snug">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-sm text-foreground/75">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Templates() {
  const templates = [
    { emoji: "📰", name: "Weekly research digest", time: "5 min setup", tone: "violet" as const },
    { emoji: "📥", name: "Inbox triage assistant", time: "3 min setup", tone: "cyan" as const },
    { emoji: "🛒", name: "Competitor price tracker", time: "7 min setup", tone: "pink" as const },
    { emoji: "📅", name: "Smart meeting scheduler", time: "4 min setup", tone: "amber" as const },
    { emoji: "🧾", name: "Invoice categorizer", time: "6 min setup", tone: "emerald" as const },
    { emoji: "💬", name: "Customer support replies", time: "8 min setup", tone: "violet" as const },
  ];

  return (
    <section id="templates" className="border-t border-border-soft bg-white py-24 dark:bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <SectionEyebrow>Templates</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Skill templates to start from.
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Each template is a ready-made skill — swap in your accounts, tweak
            a few steps, and keep it private or make it your own.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <TemplateCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TemplateCard({
  emoji,
  name,
  time,
  tone,
}: {
  emoji: string;
  name: string;
  time: string;
  tone: "violet" | "pink" | "amber" | "emerald" | "cyan";
}) {
  const bars: Record<"violet" | "pink" | "amber" | "emerald" | "cyan", string> = {
    violet: "bg-linear-to-r from-violet-500 to-fuchsia-500",
    pink: "bg-linear-to-r from-pink-500 to-rose-500",
    amber: "bg-linear-to-r from-amber-400 to-orange-500",
    emerald: "bg-linear-to-r from-emerald-500 to-teal-500",
    cyan: "bg-linear-to-r from-cyan-500 to-sky-500",
  };
  return (
    <a
      href="#"
      className="group flex items-center gap-4 rounded-2xl border border-border-soft bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-violet-500/10"
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-2xl shadow-sm dark:bg-white/10">
        {emoji}
      </span>
      <div className="flex-1">
        <div className="font-semibold leading-tight">{name}</div>
        <div className="mt-2 flex items-center gap-2 text-xs text-foreground/55">
          <span className={`h-1.5 w-8 rounded-full ${bars[tone]}`} />
          {time}
        </div>
      </div>
      <span className="text-foreground/40 transition group-hover:translate-x-0.5 group-hover:text-brand">
        →
      </span>
    </a>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="px-6 py-24">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-4xl bg-linear-to-br from-violet-600 via-fuchsia-500 to-cyan-500 p-10 text-center text-white shadow-xl shadow-violet-500/30 sm:p-14">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Public, private, or your own — pick a skill to start.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85">
          Install one in a click, or open the builder. No credit card, no code,
          no waiting.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-brand-strong shadow transition hover:-translate-y-px"
          >
            Start with a Skill
          </a>
          <a
            href="#library"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-6 text-base font-medium text-white transition hover:bg-white/10"
          >
            Browse public skills
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border-soft bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-foreground/55 sm:flex-row">
        <div className="flex items-center gap-2">
          <LogoMark />
          <span className="font-semibold text-foreground">Skillforge</span>
          <span>· Every AI skill in one place.</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Docs</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- inline icons (stroke-based, no deps) ---------- */

function TriggerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}
function BrainIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 3 3" />
      <path d="M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5 3 3 0 0 1-2 5v1a3 3 0 0 1-3 3" />
      <path d="M12 4v18" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z" />
    </svg>
  );
}
function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
    </svg>
  );
}
function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
    </svg>
  );
}
