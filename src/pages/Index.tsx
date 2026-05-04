import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sparkles, TrendingUp, Boxes, ShieldCheck, Github, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServerCard } from "@/components/ServerCard";
import { categories, servers } from "@/data/servers";

const Index = () => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    return servers.filter((s) => {
      const matchCat = active === "All" || s.category === active;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, active]);

  const featured = servers.filter((s) => s.featured);
  const trending = servers.filter((s) => s.trending);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
              <Boxes className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold tracking-tight">MCP Directory</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#browse" className="transition-smooth hover:text-foreground">Browse</a>
            <a href="#featured" className="transition-smooth hover:text-foreground">Featured</a>
            <a href="#security" className="transition-smooth hover:text-foreground">Security</a>
          </nav>
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <Link to="/submit"><Github className="h-4 w-4" /> Submit Server</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-0 grid-bg" />
        <div className="container relative py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/10 text-primary">
              <Sparkles className="mr-1.5 h-3 w-3" /> The USB-C for AI agents
            </Badge>
            <h1 className="text-balance text-5xl font-bold tracking-tight md:text-6xl">
              Discover <span className="text-gradient">MCP Servers</span> that extend your AI
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              A curated directory of Model Context Protocol servers — connect agents to databases,
              browsers, code, finance, and the rest of the real world.
            </p>

            <div className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-xl border border-border bg-card/80 p-2 shadow-elegant backdrop-blur">
              <Search className="ml-2 h-5 w-5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 1000s of MCP servers..."
                className="border-0 bg-transparent text-base focus-visible:ring-0"
              />
              <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                Search
              </Button>
            </div>

            <div className="mt-10 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /> 1000+ servers</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Security audited</div>
              <div className="hidden items-center gap-2 md:flex"><TrendingUp className="h-4 w-4 text-primary" /> Updated daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section id="featured" className="container py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Featured servers</h2>
            <p className="mt-2 text-muted-foreground">Reference implementations and community favorites.</p>
          </div>
          <Sparkles className="hidden h-6 w-6 text-primary md:block" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => (
            <ServerCard key={s.name} server={s} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container pb-8">
        <div className="rounded-2xl border border-border bg-gradient-card p-8 shadow-card">
          <div className="flex items-center gap-2 text-sm text-primary">
            <TrendingUp className="h-4 w-4" /> Trending this week
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {trending.map((s) => (
              <a
                key={s.name}
                href="#browse"
                className="rounded-full border border-border bg-secondary px-4 py-2 text-sm transition-smooth hover:border-primary/40 hover:text-primary"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Browse */}
      <section id="browse" className="container py-16">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Browse all servers</h2>
            <p className="mt-2 text-muted-foreground">Filter by category to find the right tool for your agent.</p>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-smooth ${
                active === c
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border bg-secondary/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-16 text-center text-muted-foreground">
            No servers match your search.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <ServerCard key={s.name} server={s} />
            ))}
          </div>
        )}
      </section>

      {/* Security */}
      <section id="security" className="container pb-24">
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-card p-10 shadow-card md:p-14">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/10 text-primary">
                <ShieldCheck className="mr-1.5 h-3 w-3" /> Security first
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight">Trust signals on every server</h2>
              <p className="mt-4 text-muted-foreground">
                MCP servers connect AI to real infrastructure. We surface audit status, last update,
                permission scope, and sandboxing support so you can deploy with confidence.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Audited", value: "412" },
                { label: "Sandboxed", value: "780" },
                { label: "Open Source", value: "1.2k" },
                { label: "Enterprise", value: "96" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-background/40 p-5">
                  <div className="text-3xl font-bold text-gradient">{s.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.label} servers</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <Boxes className="h-4 w-4 text-primary" />
            <span>MCP Directory — discover, evaluate, integrate.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="transition-smooth hover:text-foreground">Docs</a>
            <a href="#" className="transition-smooth hover:text-foreground">API</a>
            <a href="#" className="transition-smooth hover:text-foreground">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
