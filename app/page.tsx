import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AudioLines,
  Bot,
  ChartNoAxesColumn,
  Code2,
  Database,
  FileCode,
  Globe,
  HardDrive,
  Images,
  KeyRound,
  LayoutDashboard,
  LineChart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  SquareDashedBottomCode,
  Video,
} from "lucide-react";

type SidebarItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

const sidebarGroups: { title: string; items: SidebarItem[] }[] = [
  {
    title: "Home",
    items: [{ label: "Home", icon: LayoutDashboard, active: true }],
  },
  {
    title: "Create",
    items: [
      { label: "Chat", icon: MessageCircle },
      { label: "Audio", icon: AudioLines },
      { label: "Images", icon: Images },
      { label: "Videos", icon: Video },
      { label: "Assistants", icon: Bot },
      { label: "Codes", icon: SquareDashedBottomCode },
    ],
  },
  {
    title: "Manage",
    items: [
      { label: "Usage", icon: ChartNoAxesColumn },
      { label: "API keys", icon: KeyRound },
      { label: "Apps", icon: Sparkles },
      { label: "Logs", icon: LineChart },
      { label: "Storage", icon: HardDrive },
      { label: "Batches", icon: Database },
    ],
  },
  {
    title: "Optimize",
    items: [
      { label: "Evaluation", icon: ShieldCheck },
      { label: "Fine tuning", icon: Code2 },
    ],
  },
];

const NEXA_WEB_URL = "https://nexa-ai.netlify.app";
const NEXA_PLATFORM_URL = "https://platform-nexaai.netlify.app";

const steps = [
  {
    title: "Create an API key",
    description: "Generate scoped credentials for production or test.",
  },
  {
    title: "Test models",
    description: "Send a sample completion and capture the response.",
  },
];

const stats = [
  { label: "Total tokens", value: "0" },
  { label: "Responses", value: "0" },
  { label: "Total requests", value: "0" },
  { label: "Chat completions", value: "0" },
];

const models = [
  {
    name: "GPT-5.5",
    description: "A new class of intelligence for professional work.",
    status: "Stable",
  },
  {
    name: "GPT-5.4 mini",
    description: "Intelligence at scale for agents & automations.",
    status: "General",
  },
  {
    name: "Audio",
    description: "Speech-to-text and text-to-speech.",
    status: "Beta",
  },
  {
    name: "Image",
    description: "Create or edit product-ready images.",
    status: "Beta",
  },
];

const tools = [
  {
    name: "Function calling",
    description: "Connect models to custom functions.",
    icon: Code2,
  },
  {
    name: "Web search",
    description: "Search the web in real-time.",
    icon: Globe,
  },
  {
    name: "File search",
    description: "Ground throughout uploaded files.",
    icon: FileCode,
  },
  {
    name: "MCP",
    description: "Model Context Protocol integrations.",
    icon: Sparkles,
  },
  {
    name: "Skills",
    description: "Upload, manage, and attach skills.",
    icon: Bot,
  },
  {
    name: "Batches",
    description: "Process large async jobs and exports.",
    icon: Database,
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-shell text-ink">
      <div className="mx-auto flex max-w-[1440px] gap-6 px-4 py-10 sm:px-6 lg:px-10">
        <aside className="sticky top-10 hidden h-fit min-w-[240px] max-w-[260px] flex-1 rounded-3xl border border-line bg-sidebar p-6 shadow-soft lg:block">
          <div className="flex items-center justify-between">
            <Link href={NEXA_PLATFORM_URL} target="_blank" rel="noreferrer" className="group">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted group-hover:text-ink">Nexa</p>
              <h1 className="mt-2 text-xl font-semibold group-hover:underline">API Platform</h1>
            </Link>
            <Link
              href={NEXA_WEB_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-3 py-1 text-xs font-semibold transition hover:bg-panel"
            >
              Open Nexa Web
            </Link>
          </div>
          <nav className="mt-8 space-y-6 text-sm">
            {sidebarGroups.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{group.title}</p>
                <div className="mt-3 space-y-1">
                  {group.items.map(({ label, icon: Icon, active }) => (
                    <button
                      key={label}
                      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left font-medium transition hover:bg-panel ${
                        active ? "bg-panel" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4 text-muted" />
                      <span className="flex-1">{label}</span>
                      {active && <span className="h-2 w-2 rounded-full bg-ink" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="mt-10 rounded-2xl border border-line bg-panel p-4 text-sm">
            <p className="font-semibold">Workspace status</p>
            <p className="mt-1 text-muted">All systems nominal.</p>
          </div>
        </aside>

        <main className="flex-1 space-y-8">
          <section className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
            <article className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Get started</p>
                  <h2 className="mt-2 text-2xl font-semibold">Two steps to ship</h2>
                </div>
                <Link
                  href={`${NEXA_PLATFORM_URL}/api-keys`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
                >
                  Create API key
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex gap-3 rounded-2xl border border-line bg-shell/60 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-panel text-sm font-semibold">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium">{step.title}</p>
                      <p className="text-sm text-muted">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-line bg-gradient-to-r from-[#f6d5fb] via-[#fbe9d7] to-[#d4e4ff] p-1 shadow-soft">
              <div className="h-full rounded-[22px] bg-panel/90 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Quickstart</p>
                <h3 className="mt-3 text-2xl font-semibold">Build with Nexa in minutes</h3>
                <p className="mt-3 text-sm text-muted">
                  Explore developer docs, launch a sample request, or use Codex to scaffold APIs automatically.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`${NEXA_PLATFORM_URL}/docs`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line px-4 py-2 text-sm font-medium"
                  >
                    Developer docs
                  </Link>
                  <Link
                    href={NEXA_WEB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line px-4 py-2 text-sm font-medium"
                  >
                    Start with Codex
                  </Link>
                </div>
              </div>
            </article>
          </section>

          <section className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Home</p>
                <h3 className="mt-2 text-xl font-semibold">Workspace metrics</h3>
              </div>
              <div className="flex gap-2 text-xs font-semibold">
                {["24h", "7d", "30d", "90d"].map((range, idx) => (
                  <button
                    key={range}
                    className={`rounded-full px-3 py-1 ${idx === 0 ? "bg-ink text-white" : "bg-shell"}`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <article key={stat.label} className="rounded-2xl border border-line bg-shell/40 p-4">
                  <p className="text-sm text-muted">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Recommended models</p>
                <h3 className="mt-2 text-2xl font-semibold">Pick the best fit</h3>
              </div>
              <button className="rounded-full border border-line px-4 py-2 text-sm font-medium">See all models</button>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {models.map((model) => (
                <article key={model.name} className="rounded-2xl border border-line bg-shell/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{model.status}</p>
                  <h4 className="mt-2 font-semibold">{model.name}</h4>
                  <p className="mt-2 text-sm text-muted">{model.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Tools</p>
                <h3 className="mt-2 text-2xl font-semibold">Extend Nexa</h3>
              </div>
              <button className="rounded-full border border-line px-4 py-2 text-sm font-medium">View docs</button>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <article key={tool.name} className="flex flex-col gap-3 rounded-2xl border border-line bg-shell/40 p-4">
                  <tool.icon className="h-9 w-9 rounded-2xl bg-panel p-2" />
                  <div>
                    <h4 className="font-semibold">{tool.name}</h4>
                    <p className="text-sm text-muted">{tool.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
            <article className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Usage</p>
              <h3 className="mt-2 text-xl font-semibold">Tokens & latency</h3>
              <div className="mt-6 h-40 rounded-2xl border border-dashed border-line bg-shell/40" />
              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-shell/40 p-3">
                  <p className="text-muted">P95 latency</p>
                  <p className="text-xl font-semibold">612ms</p>
                </div>
                <div className="rounded-2xl border border-line bg-shell/40 p-3">
                  <p className="text-muted">Requests today</p>
                  <p className="text-xl font-semibold">0</p>
                </div>
              </div>
            </article>
            <article className="rounded-3xl border border-line bg-panel p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Activity</p>
              <h3 className="mt-2 text-xl font-semibold">Latest events</h3>
              <div className="mt-6 space-y-4">
                {[
                  { title: "Key rotated", detail: "Admin rotated production key", time: "6m ago" },
                  { title: "Model upgrade", detail: "GPT-5.5 enabled for workspace", time: "1h ago" },
                  { title: "Batch export", detail: "Sent 2,480 completions", time: "Yesterday" },
                ].map((event) => (
                  <div key={event.title} className="rounded-2xl border border-line bg-shell/40 p-4">
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted">{event.detail}</p>
                    <p className="mt-2 text-xs text-muted">{event.time}</p>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
