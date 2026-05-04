# MCP Servers Directory (MCP Directory Project)

A modern, easy-to-browse directory of **Model Context Protocol (MCP) servers**—connectors that let AI agents and LLMs securely interact with real tools and data sources (APIs, databases, filesystems, Git repos, browsers, cloud services, finance systems, and more).

MCP is often described as a standardized **“USB‑C for AI”**: one consistent interface that makes it easier for AI systems to “plug into” external capabilities with clearer permissions, safer execution boundaries, and a better developer experience.

---

## What this repository is

This repo is a **Vite + React + TypeScript** web app that can serve as:

- A **homepage** for an MCP server directory
- A starter **registry/database UI** for MCP servers
- A foundation for features like **search**, **filters**, **security badges**, and **“recently updated”** listings

Tech highlights (from `package.json`):
- **React 18 + TypeScript**
- **Vite 5**
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **React Router**
- **TanStack Query** (ready for API-driven registries)
- **Vitest** for testing

---

## Repository structure (TREE /F)

```text
ai-toolkit-connect/
├─ .gitignore
├─ README.md
├─ bun.lockb
├─ components.json
├─ eslint.config.js
├─ index.html
├─ package-lock.json
├─ package.json
├─ postcss.config.js
├─ tailwind.config.ts
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
├─ vite.config.ts
├─ vitest.config.ts
├─ public/
│  ├─ favicon.ico
│  ├─ placeholder.svg
│  └─ robots.txt
└─ src/
   ├─ App.css
   ├─ App.tsx
   ├─ index.css
   ├─ main.tsx
   ├─ vite-env.d.ts
   ├─ components/
   │  ├─ NavLink.tsx
   │  ├─ ServerCard.tsx
   │  └─ ui/
   │     ├─ accordion.tsx
   │     ├─ alert-dialog.tsx
   │     ├─ alert.tsx
   │     ├─ aspect-ratio.tsx
   │     ├─ avatar.tsx
   │     ├─ badge.tsx
   │     ├─ breadcrumb.tsx
   │     ├─ button.tsx
   │     ├─ calendar.tsx
   │     ├─ card.tsx
   │     ├─ carousel.tsx
   │     ├─ chart.tsx
   │     ├─ checkbox.tsx
   │     ├─ collapsible.tsx
   │     ├─ command.tsx
   │     ├─ context-menu.tsx
   │     ├─ dialog.tsx
   │     ├─ drawer.tsx
   │     ├─ dropdown-menu.tsx
   │     ├─ form.tsx
   │     ├─ hover-card.tsx
   │     ├─ input-otp.tsx
   │     ├─ input.tsx
   │     ├─ label.tsx
   │     ├─ menubar.tsx
   │     ├─ navigation-menu.tsx
   │     ├─ pagination.tsx
   │     ├─ popover.tsx
   │     ├─ progress.tsx
   │     ├─ radio-group.tsx
   │     ├─ resizable.tsx
   │     ├─ scroll-area.tsx
   │     ├─ select.tsx
   │     ├─ separator.tsx
   │     ├─ sheet.tsx
   │     ├─ sidebar.tsx
   │     ├─ skeleton.tsx
   │     ├─ slider.tsx
   │     ├─ sonner.tsx
   │     ├─ switch.tsx
   │     ├─ table.tsx
   │     ├─ tabs.tsx
   │     ├─ textarea.tsx
   │     ├─ toast.tsx
   │     ├─ toaster.tsx
   │     ├─ toggle-group.tsx
   │     ├─ toggle.tsx
   │     ├─ tooltip.tsx
   │     └─ use-toast.ts
   ├─ data/
   │  └─ servers.ts
   ├─ hooks/
   │  ├─ use-mobile.tsx
   │  └─ use-toast.ts
   ├─ lib/
   │  └─ utils.ts
   ├─ pages/
   │  ├─ Index.tsx
   │  └─ NotFound.tsx
   └─ test/
      ├─ example.test.ts
      └─ setup.ts
```

---

## Featured MCP server directories (largest public collections)

These are well-known places to discover MCP servers:

| Directory | Description | Link |
|---|---|---|
| Awesome MCP Servers | Curated GitHub list of MCP servers across many categories | Open Repository |
| MCPServers.org | Searchable MCP registry with thousands of servers | Browse Registry |
| Model-Context-Protocol.com | Organized MCP ecosystem index and guides | Visit Website |
| MCP NOW | Community MCP server showcase and discovery | Explore MCP NOW |

> Tip: In a production version of this site, these should be real hyperlinks and could also be “seed sources” for automated ingestion.

---

## Example MCP Server Directory

Below is a starter set of categories and sample listings you can use to populate a homepage or seed dataset.

### Developer Tools

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| Git MCP Server | Lets AI agents interact with Git repositories, commits, branches, and diffs | Git, DevOps, Coding | Widely adopted official MCP server | View Details |
| GitHub MCP Server | Repository management, issues, pull requests, and automation | GitHub, Coding, Automation | Large community usage | View Details |
| GitLab MCP Server | Connect AI tools to GitLab projects and workflows | GitLab, DevOps | Community maintained | View Details |
| Kubernetes MCP Server | Allows AI to inspect and manage Kubernetes clusters | Kubernetes, Cloud, DevOps | Mentioned heavily by developers |  |

### Databases & Storage

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| PostgreSQL MCP | Read-only SQL access with schema inspection | Database, SQL | Official reference server | View Details |
| SQLite MCP | Lightweight database querying and analytics | Database, Local Storage | Common starter MCP | View Details |
| Redis MCP | AI interaction with Redis key-value stores | Cache, Database | Popular infrastructure tool | View Details |
| Astra DB MCP | Full NoSQL document operations | NoSQL, Cloud Database | Enterprise-focused |  |

### Browser & Web Automation

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| Puppeteer MCP | Browser automation and web scraping | Scraping, Browser, Automation | Very popular | View Details |
| Brave Search MCP | Web and local search integration | Search, Web | Official replacement available | View Details |
| Apify MCP | Access thousands of cloud scraping tools | Web Scraping, Data Extraction | Massive ecosystem |  |

### Productivity & Collaboration

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| Slack MCP | Messaging and workspace automation | Chat, Collaboration | Frequently used | View Details |
| Google Drive MCP | AI file search and access | Storage, Productivity | Highly practical | View Details |
| Google Maps MCP | Directions and place information | Maps, Navigation | Popular demo server | View Details |
| Atlassian MCP | Jira and Confluence integration | Productivity, Project Management | Enterprise use |  |

### AI, Memory & Reasoning

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| Memory MCP | Persistent knowledge graph memory for AI agents | Memory, Knowledge Graph | Core MCP example | View Details |
| Sequential Thinking MCP | Reflective reasoning and thought sequencing | AI Reasoning | Popular among agent developers | View Details |
| Time MCP | Timezone and date operations | Utilities | Frequently bundled | View Details |

### Finance & Analytics

| Server | What It Does | Categories | Popularity | More |
|---|---|---|---|---|
| Windsor MCP | Read-only normalized financial datasets | Finance, Analytics | Mentioned positively by users |  |
| Apache Pinot MCP | Real-time OLAP analytics queries | Analytics, Big Data | High-performance analytics |  |
| Apache Doris MCP | Real-time warehouse queries | Data Warehouse | Enterprise analytics |  |

---

## Suggested website features

If you turn this into a full directory/registry, these features are especially useful:

- **Search bar** (name, tags, capabilities)
- **Category filters** (multi-select)
- Sorting by:
  - Stars / forks (if GitHub-backed)
  - “Most installed”
  - “Recently updated”
- **Security status badges**
  - Audit status
  - Signed releases
  - Maintainer verification
- **Installation examples**
- Supported SDKs: **Python**, **TypeScript**, **Rust**, **Go**
- Tags such as:
  - `Local`
  - `Cloud`
  - `Enterprise`
  - `Open Source`
  - `Browser Automation`
  - `Database`
  - `Finance`
  - `AI Agent`

---

## Example homepage layout (wireframe)

```text
------------------------------------------------
MCP Server Directory
Discover tools that extend AI agents and LLMs
------------------------------------------------

[ Search MCP Servers... ]

Categories:
[ Databases ] [ DevOps ] [ Finance ] [ Browser Automation ]
[ Productivity ] [ Memory ] [ AI Tools ]

Featured Servers:
- GitHub MCP
- Puppeteer MCP
- Memory MCP
- PostgreSQL MCP

Trending This Week:
- Kubernetes MCP
- Apify MCP
- Sequential Thinking MCP
------------------------------------------------
```

---

## Ecosystem size & growth

The MCP ecosystem has grown rapidly:

- Some public registries now list **thousands** of MCP servers.
- Research datasets have cataloged **tens of thousands** of MCP servers and clients.
- MCP is increasingly adopted across AI providers and developer tooling ecosystems.

---

## Important security note (read before connecting real systems)

Because MCP servers can connect AI systems to real-world tools and infrastructure, security matters. Researchers have identified vulnerabilities involving **prompt injection**, **unsafe command execution**, and **permission issues** in some MCP ecosystems.

A good directory should ideally display:

- **Security audit status**
- **Last update date**
- **Trusted maintainer info**
- **Permission scope** (read-only vs write, what resources it can access)
- **Sandboxing support** / isolation model

---

## Local development

### Prerequisites
- Node.js (modern LTS recommended)
- npm (or Bun)

### Install
```bash
npm install
```

### Run dev server
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Test
```bash
npm test
```

---

## Where the directory data lives

Directory records can be seeded from a local file:

- `src/data/servers.ts`

As you evolve the project, common next steps are:
- Replace the local dataset with an API (and use TanStack Query for caching).
- Add validation (e.g., `zod`) around server records.
- Add “Details” pages and deep links per server.

---

## License

Add your project license here (e.g., MIT, Apache-2.0), and consider including contributor guidelines if you want community submissions.
