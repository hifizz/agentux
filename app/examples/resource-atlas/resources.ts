export type Drawing = "book" | "lock" | "nodes" | "code" | "gavel" | "laptop" | "shapes" | "network";

export type Resource = {
  title: string;
  type: "Article" | "Guide" | "Video" | "Webinar";
  meta: string;
  href: string;
  products: string[];
  x: number;
  y: number;
  openX?: number;
  tall?: boolean;
  art?: Drawing;
  tint?: "peach" | "violet" | "gray";
};

export const resources: Resource[] = [
  { title: "The AI-native SDLC playbook", type: "Article", meta: "Aug 21, 2026", href: "https://claude.com/resources/articles/the-ai-native-sdlc-playbook", products: ["Claude Enterprise","Claude Code","Claude Tag"], x: -250, y: 260, openX: -300, art: "book", tint: "peach" },
  { title: "The Claude Code guide for startups", type: "Article", meta: "Aug 20, 2026", href: "https://claude.com/resources/articles/claude-code-guide-for-startups", products: ["Claude Code"], x: -515, y: -390, openX: -618, art: "book", tint: "violet" },
  { title: "Using Claude Opus 5.5 as your daily driver for knowledge work", type: "Article", meta: "Nov 12, 2026", href: "https://claude.com/resources/articles/using-claude-opus-5-5-as-your-daily-driver-for-knowledge-work", products: [], x: 182, y: -390, openX: 218 },
  { title: "Zero Trust for AI agents", type: "Article", meta: "May 27, 2026", href: "https://claude.com/resources/articles/zero-trust-for-ai-agents", products: ["Claude Security"], x: 555, y: -145, openX: 666, art: "lock", tint: "violet" },
  { title: "How to prepare for AI-driven code modernization projects", type: "Article", meta: "Sep 23, 2026", href: "https://claude.com/resources/articles/how-to-prepare-for-ai-driven-code-modernization-projects", products: ["Claude Code"], x: 400, y: 150, openX: 480 },
  { title: "How Anthropic enables self-service data analytics with Claude", type: "Article", meta: "Jun 3, 2026", href: "https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude", products: ["Claude Code"], x: -687, y: 70, openX: -824, tall: true },
  { title: "How the Claude Code team does code review", type: "Article", meta: "Oct 16, 2026", href: "https://claude.dev/blog/solving-code-review-at-anthropic/", products: ["Claude Code"], x: -910, y: -160, openX: -1092 },
  { title: "How AI is being used in medical research", type: "Video", meta: "9 min watch", href: "https://www.youtube.com/watch?v=WPWZ8tqrd3Y", products: [], x: -466, y: -710 },
  { title: "New ways to build with Claude on AWS", type: "Article", meta: "Dec 2, 2026", href: "https://claude.com/resources/articles/new-ways-to-build-with-claude-on-aws", products: ["Claude Managed Agents"], x: -1308, y: -524, art: "nodes", tint: "violet" },
  { title: "The AI investment firm", type: "Guide", meta: "49 min read", href: "https://claude.com/resources/guides/the-ai-investment-firm", products: [], x: 751, y: -623 },
  { title: "Five brand new ways to use Claude at work", type: "Video", meta: "4 min watch", href: "https://www.youtube.com/watch?v=t2Zo3YAJdj4", products: [], x: -23, y: -829 },
  { title: "Verified U.S. public sector cyber defenders can now find and fix hidden vulnerabilities with Claude Mythos in AWS GovCloud", type: "Article", meta: "Nov 30, 2026", href: "https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud", products: ["Claude Platform"], x: -733, y: 517, tall: true },
  { title: "How Anthropic secures its agents", type: "Webinar", meta: "Upcoming | Dec 9, 2026", href: "https://claude.com/resources/webinars/how-anthropic-secures-its-agents", products: [], x: 467, y: 511 },
  { title: "A season on the farm with AI", type: "Video", meta: "3 min watch", href: "https://www.youtube.com/watch?v=RRj07Hc3ikU", products: [], x: -1342, y: 224 },
  { title: "Migrating our Messages API to Rust", type: "Article", meta: "Nov 25, 2026", href: "https://www.anthropic.com/research/migrating-api-to-rust", products: ["Claude Platform"], x: -159, y: 596 },
  { title: "Best Practices for Government: IT Modernization with Claude", type: "Webinar", meta: "Upcoming | Dec 8, 2026", href: "https://claude.com/resources/webinars/best-practices-for-government-it-modernization-with-claude", products: [], x: 990, y: 238 },
  { title: "Claude Science product guide", type: "Guide", meta: "38 min read", href: "https://claude.com/resources/guides/claude-science-product-guide", products: ["Claude Science"], x: 1205, y: -626, tall: true },
  { title: "Turn artifacts into Mac and Windows apps", type: "Article", meta: "Nov 24, 2026", href: "https://claude.com/resources/articles/install-as-app", products: ["Claude apps"], x: -1524, y: -138 },
  { title: "How Salesforce uses Claude Code", type: "Video", meta: "15 min watch", href: "https://www.youtube.com/watch?v=4ZsVR-6YOzs", products: ["Claude Code"], x: -1014, y: -937 },
  { title: "From Claude Code to an AI-native SDLC", type: "Webinar", meta: "Upcoming | Dec 17, 2026", href: "https://claude.com/resources/webinars/from-claude-code-to-an-ai-native-sdlc", products: ["Claude Code"], x: 504, y: -1024, art: "code", tint: "gray" },
  { title: "Engineers, agents, and Black Friday: what Shopify learned at peak", type: "Webinar", meta: "Upcoming | Dec 3, 2026", href: "https://claude.com/resources/webinars/engineers-agents-and-black-friday-what-shopify-learned-at-peak", products: [], x: -487, y: -1075 },
  { title: "MCP servers can now ship skills, run tasks, and more with Claude", type: "Article", meta: "Nov 24, 2026", href: "https://claude.com/resources/articles/skills-over-mcp-tasks-and-more", products: ["Claude apps","Claude Platform"], x: -1372, y: 731, tall: true },
  { title: "KPMG's Todd Lohr on AI when your data is also your clients' data", type: "Article", meta: "Nov 23, 2026", href: "https://claude.com/resources/articles/kpmg-todd-lohr-on-ai-when-your-data-is-also-your-clients-data", products: ["Claude Enterprise"], x: 1367, y: -143 },
  { title: "Claude Rearview Roadmap Review: November 2026", type: "Webinar", meta: "On demand", href: "https://claude.com/resources/webinars/claude-rearview-roadmap-review-november-2026", products: [], x: 1121, y: 721 },
  { title: "How Ramp engineers work with AI agents at every step", type: "Video", meta: "21 min watch", href: "https://www.youtube.com/watch?v=i4odXOmgMLw", products: ["Claude Code"], x: 274, y: 849 },
  { title: "Claude Managed Agents for Amazon Bedrock is now available in public preview", type: "Article", meta: "Dec 2, 2026", href: "https://claude.com/resources/articles/claude-managed-agents-for-amazon-bedrock", products: ["Claude Managed Agents"], x: -412, y: 958, art: "nodes", tint: "peach" },
  { title: "Zero data retention with Enterprise Frontier Safeguards is now in beta", type: "Article", meta: "Nov 23, 2026", href: "https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards", products: ["Claude Platform"], x: -1824, y: -608, tall: true },
  { title: "How legal teams can get started with Claude", type: "Webinar", meta: "Upcoming | Dec 15, 2026", href: "https://claude.com/resources/webinars/how-legal-teams-can-get-started-with-claude", products: [], x: -2024, y: 221, art: "gavel", tint: "peach" },
  { title: "How the Claude Code team does code review", type: "Webinar", meta: "On demand", href: "https://claude.com/resources/webinars/how-the-claude-code-team-does-code-review", products: ["Claude Code"], x: 1466, y: 229 },
  { title: "The Enterprise AI Transformation Guide for Life Sciences", type: "Guide", meta: "35 min read", href: "https://claude.com/resources/guides/the-enterprise-ai-transformation-guide-for-life-sciences", products: ["Claude Enterprise"], x: -10, y: -1196 },
  { title: "The enterprise guide to securing coding agents", type: "Article", meta: "Nov 23, 2026", href: "https://claude.com/resources/articles/enterprise-guide-to-securing-coding-agents", products: ["Claude Code"], x: -1999, y: -146 },
  { title: "How Factory is building autonomous software with Claude", type: "Video", meta: "10 min watch", href: "https://www.youtube.com/watch?v=N6FkmdL0Lg0", products: ["Claude Platform"], x: -1712, y: -1219, tall: true },
  { title: "Build Agents with Claude Models on Google Cloud", type: "Webinar", meta: "Nov 17, 2026", href: "https://claude.com/resources/webinars/build-agents-with-claude-platform-on-google-cloud", products: ["Claude Platform","Claude Code"], x: -1919, y: 674 },
  { title: "Introducing Claude Ship", type: "Article", meta: "Nov 23, 2026", href: "https://claude.com/resources/articles/introducing-claude-ship", products: ["Claude Ship"], x: 1659, y: -513 },
  { title: "Linked billing on the Claude Platform", type: "Article", meta: "Nov 17, 2026", href: "https://claude.com/resources/articles/linked-billing-on-claude-platform", products: ["Claude Platform"], x: 1553, y: -1252 },
  { title: "Run Claude on premises via AWS AI Factories", type: "Article", meta: "Dec 2, 2026", href: "https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories", products: ["Claude Platform"], x: 843, y: 1053, art: "laptop", tint: "peach" },
  { title: "Claude for Nonprofits: A Staff Guide to Making Claude Useful on Day One", type: "Webinar", meta: "On demand", href: "https://claude.com/resources/webinars/claude-for-nonprofits-a-staff-guide-to-making-claude-useful-on-day-one", products: ["Claude for Nonprofits"], x: 1656, y: 677, tall: true },
  { title: "Claude for Security Leaders: Cyber 101 Virtual Workshop with Tenex", type: "Webinar", meta: "Upcoming | Dec 14, 2026", href: "https://claude.com/resources/webinars/claude-for-security-leaders-cyber-101-virtual-workshop-with-tenex", products: [], x: -1264, y: -1323, art: "shapes", tint: "violet" },
  { title: "Inside Shopify's AI strategy with CTO Mikhail Parakhin", type: "Video", meta: "12 min watch", href: "https://www.youtube.com/watch?v=9GtcbnmldcY", products: [], x: -904, y: 1037 },
  { title: "Claude projects are now in beta on Team and Enterprise plans", type: "Article", meta: "Nov 30, 2026", href: "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise", products: [], x: -2024, y: 1037, art: "network", tint: "peach" },
];

export const latest = [19, 27, 37, 8, 7, 9].map(i => resources[i]);

export const summaries: Record<string, string> = {
  [latest[0].href]: "In this session, Anthropic's Applied AI team shares the path we follow with enterprise engineering organizations, from first use of Claude Code to an AI-native process running in your own environment, under your own controls.",
  [latest[1].href]: "See how ready-to-use artifacts get your team started quickly, and how Claude works in Word and Outlook.",
  [latest[2].href]: "A hands-on workshop with Tenex for security leaders: build a Claude workflow that triages findings and assigns owners.",
  [latest[3].href]: "Claude Managed Agents for Amazon Bedrock and Claude via AWS AI Factories give customers more choice in how they build agents and where they deploy Claude.",
  [latest[4].href]: "At the Garvan Institute of Medical Research in Sydney, scientists are working with Claude to try to understand what causes disease and turn what they learn into new medicines.",
  [latest[5].href]: "We draw from our work with investment firms to outline best practices for AI adoption, and the work Claude takes on for each team.",
};
