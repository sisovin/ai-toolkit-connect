import { z } from "zod";
import { categories } from "@/data/servers";

export const PERMISSIONS = [
  "Filesystem",
  "Network",
  "Database",
  "Shell/Exec",
  "Secrets",
  "Read-only",
] as const;

export const SANDBOX_OPTIONS = [
  "None",
  "Process isolation",
  "Container",
  "WASM",
] as const;

export const MODERATION_STATUSES = [
  "Pending review",
  "Approved",
  "Rejected",
  "Needs changes",
] as const;

export type ModerationStatus = (typeof MODERATION_STATUSES)[number];

const selectableCategories = categories.filter((c) => c !== "All") as string[];

export const submissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be 80 characters or less"),
  repoUrl: z
    .string()
    .trim()
    .max(300, "URL too long")
    .url("Must be a valid URL")
    .refine((u) => /^https?:\/\//i.test(u), "Must start with http:// or https://"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(280, "Description must be 280 characters or less"),
  categories: z
    .array(z.string())
    .min(1, "Select at least one category")
    .refine((arr) => arr.every((c) => selectableCategories.includes(c)), "Invalid category"),
  permissions: z
    .array(z.enum(PERMISSIONS))
    .min(1, "Select at least one permission scope"),
  sandboxing: z.enum(SANDBOX_OPTIONS, { required_error: "Select a sandboxing option" }),
  lastUpdate: z
    .date({ required_error: "Pick the last update date" })
    .refine((d) => d.getTime() <= Date.now(), "Date cannot be in the future"),
  maintainerEmail: z
    .string()
    .trim()
    .max(255)
    .email("Invalid email")
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(500, "Notes must be 500 characters or less").optional(),
});

export type SubmissionInput = z.infer<typeof submissionSchema>;

export type StoredSubmission = Omit<SubmissionInput, "lastUpdate"> & {
  id: string;
  lastUpdate: string;
  submittedAt: string;
  status: ModerationStatus;
};

const KEY = "mcp_submissions";

export function loadSubmissions(): StoredSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmission(input: SubmissionInput): StoredSubmission {
  const entry: StoredSubmission = {
    ...input,
    maintainerEmail: input.maintainerEmail || undefined,
    lastUpdate: input.lastUpdate.toISOString(),
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    submittedAt: new Date().toISOString(),
    status: "Pending review",
  };
  const all = loadSubmissions();
  all.unshift(entry);
  window.localStorage.setItem(KEY, JSON.stringify(all));
  return entry;
}

export { selectableCategories };
