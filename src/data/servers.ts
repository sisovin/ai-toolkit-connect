export type Server = {
  name: string;
  description: string;
  category: string;
  tags: string[];
  popularity: "Official" | "Popular" | "Community" | "Enterprise";
  featured?: boolean;
  trending?: boolean;
};

export const categories = [
  "All",
  "Developer Tools",
  "Databases",
  "Browser & Web",
  "Productivity",
  "AI & Memory",
  "Finance",
] as const;

export const servers: Server[] = [
  // Developer Tools
  { name: "Git MCP Server", description: "Lets AI agents interact with Git repositories, commits, branches, and diffs.", category: "Developer Tools", tags: ["Git", "DevOps", "Coding"], popularity: "Official", featured: true },
  { name: "GitHub MCP Server", description: "Repository management, issues, pull requests, and automation.", category: "Developer Tools", tags: ["GitHub", "Coding", "Automation"], popularity: "Popular", featured: true },
  { name: "GitLab MCP Server", description: "Connect AI tools to GitLab projects and workflows.", category: "Developer Tools", tags: ["GitLab", "DevOps"], popularity: "Community" },
  { name: "Kubernetes MCP Server", description: "Allows AI to inspect and manage Kubernetes clusters.", category: "Developer Tools", tags: ["Kubernetes", "Cloud", "DevOps"], popularity: "Popular", trending: true },

  // Databases
  { name: "PostgreSQL MCP", description: "Read-only SQL access with schema inspection.", category: "Databases", tags: ["Database", "SQL"], popularity: "Official", featured: true },
  { name: "SQLite MCP", description: "Lightweight database querying and analytics.", category: "Databases", tags: ["Database", "Local"], popularity: "Official" },
  { name: "Redis MCP", description: "AI interaction with Redis key-value stores.", category: "Databases", tags: ["Cache", "Database"], popularity: "Popular" },
  { name: "Astra DB MCP", description: "Full NoSQL document operations on DataStax Astra.", category: "Databases", tags: ["NoSQL", "Cloud"], popularity: "Enterprise" },

  // Browser & Web
  { name: "Puppeteer MCP", description: "Browser automation and web scraping toolkit.", category: "Browser & Web", tags: ["Scraping", "Browser"], popularity: "Popular", featured: true },
  { name: "Brave Search MCP", description: "Web and local search integration via Brave.", category: "Browser & Web", tags: ["Search", "Web"], popularity: "Official" },
  { name: "Apify MCP", description: "Access thousands of cloud scraping tools and actors.", category: "Browser & Web", tags: ["Scraping", "Data"], popularity: "Popular", trending: true },

  // Productivity
  { name: "Slack MCP", description: "Messaging and workspace automation for Slack.", category: "Productivity", tags: ["Chat", "Collab"], popularity: "Popular" },
  { name: "Google Drive MCP", description: "AI file search and access across Google Drive.", category: "Productivity", tags: ["Storage", "Productivity"], popularity: "Official" },
  { name: "Google Maps MCP", description: "Directions, geocoding, and place information.", category: "Productivity", tags: ["Maps", "Navigation"], popularity: "Popular" },
  { name: "Atlassian MCP", description: "Jira and Confluence integration for teams.", category: "Productivity", tags: ["Jira", "Confluence"], popularity: "Enterprise" },

  // AI & Memory
  { name: "Memory MCP", description: "Persistent knowledge-graph memory for AI agents.", category: "AI & Memory", tags: ["Memory", "Graph"], popularity: "Official", featured: true },
  { name: "Sequential Thinking MCP", description: "Reflective reasoning and structured thought sequencing.", category: "AI & Memory", tags: ["Reasoning"], popularity: "Popular", trending: true },
  { name: "Time MCP", description: "Timezone, date, and scheduling utilities.", category: "AI & Memory", tags: ["Utilities"], popularity: "Official" },

  // Finance
  { name: "Windsor MCP", description: "Read-only normalized financial datasets.", category: "Finance", tags: ["Finance", "Analytics"], popularity: "Community" },
  { name: "Apache Pinot MCP", description: "Real-time OLAP analytics queries at scale.", category: "Finance", tags: ["Analytics", "Big Data"], popularity: "Enterprise" },
  { name: "Apache Doris MCP", description: "Real-time data warehouse queries for analytics.", category: "Finance", tags: ["Warehouse"], popularity: "Enterprise" },
];
