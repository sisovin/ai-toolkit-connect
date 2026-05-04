## Submit Server Form

Add a "Submit Server" page with a validated form for community submissions, plus a lightweight moderation status view.

### Routing
- New route `/submit` rendered in `src/App.tsx`.
- Wire the existing header "Submit Server" button (and a hero CTA) to navigate there via `react-router-dom` `Link`.

### New page: `src/pages/Submit.tsx`
Form fields (all required unless noted):
- **Server name** — text, 2–80 chars
- **Repository URL** — valid URL, must be http(s)
- **Short description** — textarea, 20–280 chars
- **Categories** — multi-select from existing `categories` (excluding "All"), at least 1
- **Permission scope** — multi-select checkboxes: `Filesystem`, `Network`, `Database`, `Shell/Exec`, `Secrets`, `Read-only`
- **Sandboxing support** — radio: `None`, `Process isolation`, `Container`, `WASM`
- **Last update date** — date picker (cannot be in the future)
- **Maintainer contact** — email (optional)
- **Notes for moderators** — textarea, optional, max 500 chars

### Validation & security
- `react-hook-form` + `zod` schema with trim, length caps, URL/email/date checks.
- Inline error messages via existing `Form` UI primitives.
- No sensitive data logged. URL/email encoded if echoed back.

### Submission flow (client-only, no backend)
- On submit: store the entry in `localStorage` under `mcp_submissions` with:
  - generated `id`, all form values, `submittedAt`, and `status: "pending"`.
- Show a success `toast` and reset the form, then route to `/submit/status`.

### Moderation status page: `src/pages/SubmitStatus.tsx`
- Lists the user's submissions from `localStorage`.
- Each card shows server name, repo URL, submitted date, and a status `Badge`:
  - `Pending review` (default), `Approved`, `Rejected`, `Needs changes`.
- Status is read-only here (no real backend); includes a note explaining moderation is manual and a link back to `/submit`.

### Styling
- Reuse existing dark theme tokens, `Card`, `Badge`, `Button`, `Input`, `Textarea`, `Checkbox`, `RadioGroup`, `Calendar`/`Popover` for date, and the `Form` wrappers. No new design tokens.

### Files
- create `src/pages/Submit.tsx`
- create `src/pages/SubmitStatus.tsx`
- create `src/lib/submissions.ts` (types + localStorage helpers + zod schema)
- edit `src/App.tsx` (routes)
- edit `src/pages/Index.tsx` (link header button to `/submit`)
