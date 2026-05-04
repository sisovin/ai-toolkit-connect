import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { ArrowLeft, CalendarIcon, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Captcha } from "@/components/Captcha";
import {
  PERMISSIONS,
  SANDBOX_OPTIONS,
  selectableCategories,
  saveSubmission,
  submissionSchema,
  type SubmissionInput,
} from "@/lib/submissions";

const Submit = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [captchaValue, setCaptchaValue] = useState("");
  const [captchaValid, setCaptchaValid] = useState(false);
  const [captchaError, setCaptchaError] = useState<string | undefined>();

  const form = useForm<SubmissionInput>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      name: "",
      repoUrl: "",
      description: "",
      categories: [],
      permissions: [],
      sandboxing: undefined as unknown as SubmissionInput["sandboxing"],
      lastUpdate: undefined as unknown as Date,
      maintainerEmail: "",
      notes: "",
    },
  });

  const onSubmit = (values: SubmissionInput) => {
    if (!captchaValid) {
      setCaptchaError("Please solve the CAPTCHA correctly");
      return;
    }
    setCaptchaError(undefined);
    setSubmitting(true);
    try {
      saveSubmission(values);
      toast({
        title: "Submission received",
        description: "Your server is queued for moderation review.",
      });
      form.reset();
      navigate("/submit/status");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>
          <Link to="/submit/status">
            <Button variant="outline" size="sm">View submissions</Button>
          </Link>
        </div>
      </header>

      <main className="container max-w-3xl py-12 md:py-16">
        <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/10 text-primary">
          <ShieldCheck className="mr-1.5 h-3 w-3" /> Community submission
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Submit a server</h1>
        <p className="mt-3 text-muted-foreground">
          Help grow the directory. All submissions go through manual moderation before being listed.
        </p>

        <div className="mt-10 rounded-2xl border border-border bg-gradient-card p-6 shadow-card md:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Server name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. PostgreSQL MCP" maxLength={80} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="repoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Repository URL</FormLabel>
                    <FormControl>
                      <Input
                        type="url"
                        placeholder="https://github.com/org/repo"
                        maxLength={300}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>Public Git repository (GitHub, GitLab, etc.).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Short description</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        maxLength={280}
                        placeholder="What does this MCP server let an AI agent do?"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="categories"
                render={() => (
                  <FormItem>
                    <FormLabel>Categories</FormLabel>
                    <FormDescription>Select all that apply.</FormDescription>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectableCategories.map((cat) => (
                        <FormField
                          key={cat}
                          control={form.control}
                          name="categories"
                          render={({ field }) => {
                            const checked = field.value?.includes(cat);
                            return (
                              <button
                                type="button"
                                onClick={() =>
                                  field.onChange(
                                    checked
                                      ? field.value.filter((v) => v !== cat)
                                      : [...(field.value ?? []), cat],
                                  )
                                }
                                className={cn(
                                  "rounded-full border px-3 py-1.5 text-sm transition-smooth",
                                  checked
                                    ? "border-primary bg-primary text-primary-foreground shadow-glow"
                                    : "border-border bg-secondary/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                                )}
                              >
                                {cat}
                              </button>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="permissions"
                render={() => (
                  <FormItem>
                    <FormLabel>Permission scope</FormLabel>
                    <FormDescription>Capabilities this server requests.</FormDescription>
                    <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
                      {PERMISSIONS.map((perm) => (
                        <FormField
                          key={perm}
                          control={form.control}
                          name="permissions"
                          render={({ field }) => {
                            const checked = field.value?.includes(perm);
                            return (
                              <label
                                className={cn(
                                  "flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm transition-smooth hover:border-primary/40",
                                  checked && "border-primary/60",
                                )}
                              >
                                <Checkbox
                                  checked={checked}
                                  onCheckedChange={(c) =>
                                    field.onChange(
                                      c
                                        ? [...(field.value ?? []), perm]
                                        : field.value.filter((v) => v !== perm),
                                    )
                                  }
                                />
                                <span>{perm}</span>
                              </label>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sandboxing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sandboxing support</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4"
                      >
                        {SANDBOX_OPTIONS.map((opt) => (
                          <label
                            key={opt}
                            className={cn(
                              "flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm transition-smooth hover:border-primary/40",
                              field.value === opt && "border-primary/60",
                            )}
                          >
                            <RadioGroupItem value={opt} />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastUpdate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Last update date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "PPP") : "Pick a date"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(d) => d > new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maintainerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maintainer contact <span className="text-muted-foreground">(optional)</span></FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" maxLength={255} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes for moderators <span className="text-muted-foreground">(optional)</span></FormLabel>
                    <FormControl>
                      <Textarea rows={3} maxLength={500} placeholder="Anything reviewers should know." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2 border-t border-border pt-6">
                <label className="text-sm font-medium">Verify you're human</label>
                <Captcha
                  value={captchaValue}
                  onChange={(v) => {
                    setCaptchaValue(v);
                    if (captchaError) setCaptchaError(undefined);
                  }}
                  onValidChange={setCaptchaValid}
                  error={captchaError}
                />
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => form.reset()}>
                  Reset
                </Button>
                <Button
                  type="submit"
                  disabled={submitting || !captchaValid}
                  className="bg-gradient-primary text-primary-foreground hover:opacity-90"
                >
                  {submitting ? "Submitting..." : "Submit for review"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </main>
    </div>
  );
};

export default Submit;
