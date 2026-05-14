"use client";

import { useEffect, useState, type ReactNode } from "react";

const CHAPTER_DURATION_MS = 4000;
const TICK_MS = 50;

function formatTime(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

type TrackKey = "use" | "build";

type Chapter = {
  t: string;
  title: string;
  body: string;
  poster: ReactNode;
};

const tracks: Record<TrackKey, { label: string; tagline: string; chapters: Chapter[] }> = {
  use: {
    label: "Use a skill",
    tagline: "Install a public skill and run it in seconds.",
    chapters: [
      {
        t: "0:00",
        title: "Pick a skill",
        body: "Open the public library and find one that fits.",
        poster: <BrowsePoster />,
      },
      {
        t: "0:18",
        title: "Install in one click",
        body: "It lands in your private library, ready to invoke.",
        poster: <InstallPoster />,
      },
      {
        t: "0:42",
        title: "Run it",
        body: "Trigger from chat, a hotkey, or a schedule.",
        poster: <RunPoster />,
      },
      {
        t: "1:05",
        title: "See the result",
        body: "Outputs stream back in real time — copy, share, or chain.",
        poster: <ResultPoster />,
      },
    ],
  },
  build: {
    label: "Build a skill",
    tagline: "Pick a category, answer a few questions — we generate the skill.",
    chapters: [
      {
        t: "0:00",
        title: "Pick a category",
        body: "Engineer, Research, Study, Marketing, Personal — choose where it fits.",
        poster: <CategoryPoster />,
      },
      {
        t: "0:22",
        title: "Answer a few questions",
        body: "What should it do? Who's it for? What's the output? Just a few prompts.",
        poster: <QuestionsPoster />,
      },
      {
        t: "0:48",
        title: "We generate it",
        body: "The skill writes itself — instructions, tools, examples, ready to review.",
        poster: <GeneratePoster />,
      },
      {
        t: "1:12",
        title: "Save or share",
        body: "Use it right away, keep it private, or share it with your team.",
        poster: <ReadyPoster />,
      },
    ],
  },
};

export default function Demo() {
  const [track, setTrack] = useState<TrackKey>("use");
  const [chapter, setChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tick, setTick] = useState(0);

  const current = tracks[track];
  const totalChapters = current.chapters.length;
  const active = current.chapters[chapter];

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setTick((prev) => {
        const next = prev + TICK_MS;
        if (next >= CHAPTER_DURATION_MS) {
          setChapter((c) => (c + 1) % totalChapters);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, totalChapters]);

  const elapsedMs = chapter * CHAPTER_DURATION_MS + tick;
  const totalMs = totalChapters * CHAPTER_DURATION_MS;
  const progress = elapsedMs / totalMs;
  const elapsedLabel = formatTime(elapsedMs);
  const totalLabel = formatTime(totalMs);

  const switchTrack = (key: TrackKey) => {
    setTrack(key);
    setChapter(0);
    setTick(0);
    setIsPlaying(false);
  };

  const jumpTo = (i: number) => {
    setChapter(i);
    setTick(0);
  };

  const togglePlay = () => setIsPlaying((p) => !p);

  return (
    <section
      id="demo"
      className="border-t border-border-soft bg-white py-24 dark:bg-background"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-strong">
              See it in action
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Watch a 90-second walkthrough.
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Two short tracks — one shows how to use a skill, the other shows
              how to build your own. Skip to any chapter.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Demo track"
            className="inline-flex shrink-0 rounded-full border border-border-soft bg-surface p-1 text-sm font-medium"
          >
            {(Object.keys(tracks) as TrackKey[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={track === key}
                onClick={() => switchTrack(key)}
                className={
                  "rounded-full px-4 py-1.5 transition " +
                  (track === key
                    ? "bg-brand text-white shadow-sm"
                    : "text-foreground/65 hover:text-foreground")
                }
              >
                {tracks[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-start">
          <VideoFrame
            track={current.label}
            tagline={current.tagline}
            chapter={chapter + 1}
            totalChapters={totalChapters}
            currentTime={elapsedLabel}
            totalDuration={totalLabel}
            progress={progress}
            poster={active.poster}
            title={active.title}
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
          />

          <ol className="space-y-2">
            {current.chapters.map((c, i) => (
              <li key={`${track}-${c.t}`}>
                <button
                  onClick={() => jumpTo(i)}
                  aria-pressed={chapter === i}
                  className={
                    "group flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition " +
                    (chapter === i
                      ? "border-brand bg-brand/5 shadow-sm"
                      : "border-border-soft bg-surface hover:bg-white dark:hover:bg-white/5")
                  }
                >
                  <span
                    className={
                      "grid h-9 w-12 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold transition " +
                      (chapter === i
                        ? "bg-brand text-white"
                        : "bg-white text-foreground/55 dark:bg-white/10")
                    }
                  >
                    {c.t}
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold leading-tight">{c.title}</div>
                    <div className="mt-1 text-sm text-foreground/65">
                      {c.body}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-px hover:bg-brand-strong"
          >
            Try it free →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- video frame ---------- */

function VideoFrame({
  track,
  tagline,
  chapter,
  totalChapters,
  currentTime,
  totalDuration,
  progress,
  poster,
  title,
  isPlaying,
  onTogglePlay,
}: {
  track: string;
  tagline: string;
  chapter: number;
  totalChapters: number;
  currentTime: string;
  totalDuration: string;
  progress: number;
  poster: ReactNode;
  title: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 translate-y-6 rounded-4xl bg-linear-to-br from-violet-200/60 via-pink-200/40 to-cyan-200/50 blur-2xl" />

      <div className="overflow-hidden rounded-[1.75rem] border border-border-soft bg-black shadow-xl shadow-violet-500/15">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-4 py-2.5 backdrop-blur">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-medium text-white/65">
            skillforge · {track.toLowerCase()}.mp4
          </span>
          <span className="text-[10px] font-semibold text-white/55">
            chapter {chapter} / {totalChapters}
          </span>
        </div>

        <div className="relative aspect-video w-full overflow-hidden bg-linear-to-br from-[#0d0b1d] via-[#161028] to-[#0a1622]">
          <div className="absolute inset-0 p-6">{poster}</div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 45%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.6) 100%)",
            }}
          />

          <div className="absolute left-5 top-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              Demo · {currentTime}
            </span>
          </div>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause demo" : `Play chapter ${chapter}: ${title}`}
            className={
              "group absolute inset-0 grid place-items-center transition " +
              (isPlaying ? "opacity-0 hover:opacity-100" : "opacity-100")
            }
          >
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white/95 text-brand-strong shadow-2xl shadow-black/50 ring-1 ring-white/40 transition group-hover:scale-105 group-hover:bg-white">
              {isPlaying ? <PauseIcon /> : <PlayIcon className="ml-1 h-8 w-8" />}
            </span>
            <span className="absolute bottom-16 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              {title}
            </span>
          </button>

          <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-10 bg-linear-to-t from-black/75 to-transparent">
            <div className="mb-2 line-clamp-1 text-sm text-white/80">
              {tagline}
            </div>
            <div className="flex items-center gap-3 text-white">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                {isPlaying ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
              </button>
              <span className="font-mono text-[11px] tabular-nums text-white/80">
                {currentTime}
              </span>
              <div className="relative h-1 flex-1 rounded-full bg-white/15">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-300 transition-[width] duration-75 ease-linear"
                  style={{ width: `${progress * 100}%` }}
                />
                <div
                  className="absolute -top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow transition-[left] duration-75 ease-linear"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>
              <span className="font-mono text-[11px] tabular-nums text-white/55">
                {totalDuration}
              </span>
              <button
                type="button"
                aria-label="Fullscreen"
                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- posters · use-a-skill track ---------- */

function BrowsePoster() {
  const items = [
    { tone: "violet", name: "Web research", sub: "Verified · 24k installs", badge: "Public" },
    { tone: "cyan", name: "Send Slack message", sub: "Verified · 18k installs", badge: "Public" },
    { tone: "amber", name: "Inbox triage", sub: "Verified · 11k installs", badge: "Public" },
  ] as const;
  return (
    <PosterCard title="Public library · search “research”">
      <div className="space-y-2">
        {items.map((it) => (
          <SkillRow key={it.name} {...it} />
        ))}
      </div>
    </PosterCard>
  );
}

function InstallPoster() {
  return (
    <PosterCard title="Installing · Web research">
      <div className="flex items-start gap-3 rounded-xl border border-border-soft bg-white p-3 dark:bg-white/5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white">
          ✦
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold">Web research</div>
          <div className="mt-0.5 text-[11px] text-foreground/55">Granting: web fetch, summarize</div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
            <div className="h-full w-3/4 rounded-full bg-linear-to-r from-violet-500 to-cyan-500" />
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          Installing…
        </span>
      </div>
      <div className="mt-3 rounded-lg border border-dashed border-border-soft p-3 text-[11px] text-foreground/60">
        Permissions are scoped per skill — revoke any time.
      </div>
    </PosterCard>
  );
}

function RunPoster() {
  return (
    <PosterCard title="Invoke · /web-research">
      <div className="rounded-xl border border-border-soft bg-white p-3 dark:bg-white/5">
        <div className="flex items-center gap-2 text-[11px] text-foreground/55">
          <span className="rounded-full bg-brand px-2 py-0.5 font-semibold text-white">You</span>
          <span>just now</span>
        </div>
        <div className="mt-1.5 font-mono text-sm">
          /web-research <span className="text-brand-strong">“post-quantum crypto”</span>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-border-soft bg-surface p-2.5 text-xs text-foreground/65">
        <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        Running · fetching 3 sources…
      </div>
    </PosterCard>
  );
}

function ResultPoster() {
  return (
    <PosterCard title="Result · web-research">
      <div className="rounded-xl border border-border-soft bg-white p-3 text-xs dark:bg-white/5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-foreground/45">Summary</div>
        <div className="mt-1.5 leading-relaxed text-foreground/80">
          Three labs published lattice-based KEMs last week. NIST is tightening
          guidance for hybrid deployments — migration window now ends Q3 2027.
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Chip>nist.gov</Chip>
          <Chip>arxiv.org</Chip>
          <Chip>ietf.org</Chip>
        </div>
      </div>
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
        ✓ Done in 2.4s · 412 tokens
      </div>
    </PosterCard>
  );
}

/* ---------- posters · build-a-skill track ---------- */

const categories = [
  { icon: "🛠", name: "Engineer", sub: "code, debug, review", tone: "violet" as const },
  { icon: "🔬", name: "Research", sub: "search, summarize, cite", tone: "cyan" as const },
  { icon: "📚", name: "Study", sub: "explain, quiz, notes", tone: "amber" as const },
  { icon: "📣", name: "Marketing", sub: "copy, plan, post", tone: "pink" as const },
  { icon: "🧠", name: "Personal", sub: "your tone, your context", tone: "violet" as const },
  { icon: "＋", name: "Custom", sub: "anything else", tone: "cyan" as const },
];

function CategoryPoster() {
  return (
    <PosterCard title="New skill · pick a category">
      <div className="grid grid-cols-3 gap-2">
        {categories.map((c, i) => (
          <div
            key={c.name}
            className={
              "flex flex-col items-start gap-1 rounded-xl border p-2.5 text-left transition " +
              (i === 1
                ? "border-brand bg-brand/5 ring-2 ring-violet-200 dark:ring-violet-500/30"
                : "border-border-soft bg-white dark:bg-white/5")
            }
          >
            <span className={`grid h-7 w-7 place-items-center rounded-lg bg-linear-to-br ${toneGrad[c.tone]} text-sm text-white`}>
              {c.icon}
            </span>
            <div className="text-[12px] font-semibold leading-tight">{c.name}</div>
            <div className="truncate text-[10px] text-foreground/55">{c.sub}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">
        Research selected →
      </div>
    </PosterCard>
  );
}

function QuestionsPoster() {
  return (
    <PosterCard title="A few questions · Research skill">
      <div className="space-y-2.5">
        <QnA
          q="What should this skill do?"
          a="Summarize papers from arXiv and pull out key findings."
          done
        />
        <QnA
          q="Who is it for?"
          a="Me — I want a quick daily digest."
          done
        />
        <QnA
          q="What format do you want the output in?"
          a="Bullet points with citations."
          typing
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-foreground/55">
        <span>3 of 4 answered</span>
        <span className="font-semibold text-brand-strong">Next question →</span>
      </div>
    </PosterCard>
  );
}

function GeneratePoster() {
  return (
    <PosterCard title="Generating · arxiv-digest">
      <div className="rounded-xl border border-border-soft bg-white p-3 text-xs dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-foreground/45">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-violet-500" />
          Writing skill…
        </div>
        <ul className="space-y-1.5">
          <LogLine>Drafted name & description</LogLine>
          <LogLine>Picked tools: web-fetch, summarize</LogLine>
          <LogLine>Wrote instructions (286 tokens)</LogLine>
          <LogLine>Added 2 example runs</LogLine>
        </ul>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface">
          <div className="h-full w-4/5 rounded-full bg-linear-to-r from-violet-500 via-fuchsia-500 to-cyan-500" />
        </div>
      </div>
    </PosterCard>
  );
}

function ReadyPoster() {
  return (
    <PosterCard title="Ready · arxiv-digest">
      <div className="rounded-xl border border-border-soft bg-white p-3 dark:bg-white/5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-cyan-500 to-sky-500 text-white">
            🔬
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold">arxiv-digest</div>
            <div className="mt-0.5 text-[11px] text-foreground/55">
              Summarize arXiv papers as bullets with citations.
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Ready
          </span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
        <div className="rounded-lg border border-border-soft bg-white p-2 dark:bg-white/5">🔒 Only me</div>
        <div className="rounded-lg border-2 border-brand bg-brand/5 p-2 text-brand-strong">👥 My team</div>
        <div className="rounded-lg border border-border-soft bg-white p-2 dark:bg-white/5">🌐 Public</div>
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">
        Try it now →
      </div>
    </PosterCard>
  );
}

function QnA({ q, a, done, typing }: { q: string; a: string; done?: boolean; typing?: boolean }) {
  return (
    <div className="rounded-xl border border-border-soft bg-white p-2.5 dark:bg-white/5">
      <div className="flex items-center gap-2 text-[11px] text-foreground/55">
        <span className="grid h-4 w-4 place-items-center rounded-full bg-brand/15 font-mono text-[9px] font-bold text-brand-strong">
          Q
        </span>
        {q}
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-[12px] text-foreground/85">
        <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-100 font-mono text-[9px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          A
        </span>
        <span className="flex-1">
          {a}
          {typing && (
            <span className="ml-0.5 inline-block h-3 w-0.5 translate-y-0.5 animate-pulse bg-brand" />
          )}
        </span>
        {done && (
          <span className="text-[10px] font-semibold text-emerald-600">✓</span>
        )}
      </div>
    </div>
  );
}

/* ---------- shared building blocks ---------- */

function PosterCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="h-full rounded-2xl border border-border-soft bg-white/95 p-4 shadow-xl shadow-black/30 backdrop-blur dark:bg-white/[0.07]">
      <div className="mb-3 flex items-center justify-between border-b border-border-soft pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <span className="text-[11px] font-medium text-foreground/55">{title}</span>
      </div>
      {children}
    </div>
  );
}

const toneGrad: Record<"violet" | "pink" | "amber" | "cyan", string> = {
  violet: "from-violet-500 to-fuchsia-500",
  pink: "from-pink-500 to-rose-500",
  amber: "from-amber-400 to-orange-500",
  cyan: "from-cyan-500 to-sky-500",
};

const toneBadge: Record<"Public" | "Private" | "Team", string> = {
  Public: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
  Private: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-200",
  Team: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-200",
};

function SkillRow({
  tone,
  name,
  sub,
  badge,
}: {
  tone: "violet" | "pink" | "amber" | "cyan";
  name: string;
  sub: string;
  badge: "Public" | "Private" | "Team";
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border-soft bg-white p-2.5 dark:bg-white/5">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-linear-to-br ${toneGrad[tone]} text-xs font-bold text-white`}>
        ✦
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold">{name}</div>
        <div className="truncate text-[11px] text-foreground/55">{sub}</div>
      </div>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneBadge[badge]}`}>
        {badge}
      </span>
    </div>
  );
}

function LogLine({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
      <span className="text-foreground/75">{children}</span>
    </li>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-foreground/65">
      {children}
    </span>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current ${className ?? "h-4 w-4"}`}
      aria-hidden
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current ${className ?? "h-8 w-8"}`}
      aria-hidden
    >
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
