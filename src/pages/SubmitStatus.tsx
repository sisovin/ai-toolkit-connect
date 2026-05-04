import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Inbox, ShieldCheck } from "lucide-react";
import { format } from "date-fns";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { loadSubmissions, type ModerationStatus, type StoredSubmission } from "@/lib/submissions";

const statusStyles: Record<ModerationStatus, string> = {
  "Pending review": "bg-accent/15 text-accent border-accent/30",
  Approved: "bg-primary/15 text-primary border-primary/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
  "Needs changes": "bg-muted text-foreground border-border",
};

const SubmitStatus = () => {
  const [items, setItems] = useState<StoredSubmission[]>([]);

  useEffect(() => {
    setItems(loadSubmissions());
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>
          <Link to="/submit">
            <Button variant="outline" size="sm">Submit another</Button>
          </Link>
        </div>
      </header>

      <main className="container max-w-4xl py-12 md:py-16">
        <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/10 text-primary">
          <ShieldCheck className="mr-1.5 h-3 w-3" /> Moderation queue
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Your submissions</h1>
        <p className="mt-3 text-muted-foreground">
          Submissions are reviewed manually for security, accuracy, and scope. Status updates will appear here.
        </p>

        {items.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">
            <Inbox className="mb-4 h-10 w-10 text-muted-foreground/60" />
            <p>No submissions yet.</p>
            <Link to="/submit" className="mt-4">
              <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                Submit a server
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {items.map((s) => (
              <article
                key={s.id}
                className="rounded-xl border border-border bg-gradient-card p-6 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">{s.name}</h2>
                    <a
                      href={s.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      {s.repoUrl} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <Badge variant="outline" className={statusStyles[s.status]}>
                    {s.status}
                  </Badge>
                </div>

                <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>

                <div className="mt-4 grid gap-3 text-xs text-muted-foreground sm:grid-cols-2 md:grid-cols-4">
                  <div>
                    <div className="font-medium text-foreground">Categories</div>
                    <div className="mt-1">{s.categories.join(", ")}</div>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Permissions</div>
                    <div className="mt-1">{s.permissions.join(", ")}</div>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Sandboxing</div>
                    <div className="mt-1">{s.sandboxing}</div>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Last update</div>
                    <div className="mt-1">{format(new Date(s.lastUpdate), "PP")}</div>
                  </div>
                </div>

                <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                  Submitted {format(new Date(s.submittedAt), "PPp")}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SubmitStatus;
