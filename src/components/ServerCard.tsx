import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Server } from "@/data/servers";
import { Badge } from "@/components/ui/badge";

const popularityStyles: Record<Server["popularity"], string> = {
  Official: "bg-primary/15 text-primary border-primary/30",
  Popular: "bg-accent/15 text-accent border-accent/30",
  Community: "bg-muted text-muted-foreground border-border",
  Enterprise: "bg-secondary text-foreground border-border",
};

export const ServerCard = ({ server }: { server: Server }) => {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-gradient-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-smooth group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
            <span className="text-sm font-bold">
              {server.name.split(" ")[0].slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-semibold leading-tight text-foreground">{server.name}</h3>
            <p className="text-xs text-muted-foreground">{server.category}</p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{server.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className={popularityStyles[server.popularity]}>
          {server.popularity === "Official" && <ShieldCheck className="mr-1 h-3 w-3" />}
          {server.popularity}
        </Badge>
        {server.tags.map((t) => (
          <span key={t} className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-xs text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
};
