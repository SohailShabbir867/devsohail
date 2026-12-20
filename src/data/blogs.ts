// ── Engineering Blog Posts ──
// Add future posts directly to BLOG_POSTS below.

export type BlogCategory = 'MCP, AI Agents & Web Dev' | 'AI & Developers';

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  primaryKeyword: string;
  secondaryKeywords: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  tags: string[];
  intro: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  sources?: Array<{ label: string; url: string }>;
}

export const BLOG_AUTHOR = {
  name: 'Sohail Shabbir',
  role: 'Full Stack Developer · AI Agents & Automation',
};

export const countPostWords = (post: BlogPost): number => {
  const parts: string[] = [
    post.title,
    post.excerpt,
    ...post.intro,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'mcp-ai-agents-modern-website-development',
    title: 'MCP, AI Agents & Website Development: Real Technical Issues',
    metaTitle: 'MCP, AI Agents & Website Development: Real Technical Issues',
    metaDescription:
      'Practical guide to MCP, AI agents, and website development: fixing stdio JSON-RPC errors, Zod TS2589 crashes, context bloat, auth, and latency issues.',
    excerpt:
      'How Model Context Protocol (MCP) servers and AI agents integrate into modern websites — and the real production problems developers hit with transport framing, TypeScript schemas, context bloat, error recovery, and authentication.',
    category: 'MCP, AI Agents & Web Dev',
    primaryKeyword: 'MCP AI agents website development',
    secondaryKeywords: [
      'TypeScript MCP server best practices',
      'MCP server console.log JSON-RPC error',
      'TS2589 Zod MCP SDK fix',
      'MCP Streamable HTTP vs stdio',
      'AI agent tool design context bloat',
    ],
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    readingTime: '8 min read',
    tags: ['MCP', 'AI Agents', 'Website Development', 'TypeScript', 'Architecture'],
    intro: [
      'Modern website development is no longer only about rendering pages, submitting forms, and calling REST endpoints. With the rise of the Model Context Protocol (MCP) and AI agents, web applications increasingly expose structured tools that language models can discover and execute directly alongside traditional user interfaces.',
      'Connecting MCP, AI agents, and website development sounds simple in a quick tutorial. In production, however, the same technical bottlenecks keep appearing across teams: broken JSON-RPC streams, TypeScript compiler failures, bloated tool manifests that confuse models, opaque error messages, and missing authentication boundaries. Below is a clear, plain-language breakdown of those issues and how to solve them cleanly.',
    ],
    sections: [
      {
        id: 'why-mcp-matters-for-websites',
        heading: 'How MCP and AI Agents Change Website Architecture',
        paragraphs: [
          'In a conventional web stack, the frontend talks to backend APIs designed for human clicks: loading lists, filtering tables, and submitting small single-purpose forms. When you attach AI agents to a website through MCP, the consumer changes from a predictable UI button to a probabilistic reasoning model.',
          'Instead of writing fragile prompt-scraping hacks or custom one-off plugins for every assistant, MCP standardizes how websites expose tools, resources, and prompts. That standardization is powerful, yet it forces web engineers to think much more carefully about protocol hygiene, latency budgets, schema design, and tenant security.',
        ],
      },
      {
        id: 'stdio-console-log-json-rpc',
        heading: 'The stdout Pollution Bug That Breaks stdio JSON-RPC',
        paragraphs: [
          'When running a local or CLI-based MCP server over stdio transport, standard output (stdout) belongs strictly to the JSON-RPC wire protocol. A single stray console.log() statement — or a startup banner printed by a database driver or environment loader — corrupts the message framing immediately.',
          'Clients fail with SyntaxError: Unexpected token is not valid JSON, which looks like a protocol mismatch even though it is only a logging mistake. The reliable fix is simple: never write diagnostic text to stdout inside an MCP server. Route every operational log, warning, and query trace to stderr using console.error() or a logger locked to file descriptor 2, and test the compiled server with the MCP Inspector before shipping.',
        ],
      },
      {
        id: 'zod-ts2589-schema-conflicts',
        heading: 'Zod Version Conflicts and TypeScript TS2589 Crashes',
        paragraphs: [
          'The TypeScript MCP SDK leans on Zod schema inference to keep runtime validation and compile-time types synchronized. On real web projects and monorepos, a surprisingly common snag happens when two packages install slightly different versions of Zod.',
          'TypeScript hits its type-instantiation recursion ceiling and throws TS2589: Type instantiation is excessively deep and possibly infinite. Running npm ls zod exposes duplicate trees within seconds. Pinning a single unified Zod version through package.json overrides — and keeping tool input schemas flat with clear .describe() annotations — eliminates the crash and speeds up builds.',
        ],
      },
      {
        id: 'tool-design-and-context-bloat',
        heading: 'Tool-Schema Context Bloat in AI Agent Workflows',
        paragraphs: [
          'A frequent mistake when pairing AI agents with website backends is exposing every internal REST CRUD endpoint as its own MCP tool. Dumping 30 or 40 micro-tools into a server manifest consumes thousands of context tokens on every turn before the user even sends a prompt.',
          'Too many overlapping tools cause context rot: the agent chooses the wrong tool, triggers unnecessary confirmation prompts, or fails halfway through multi-step tasks. Well-engineered websites design MCP tools around user intent instead of database tables. Combining small operations into 5 to 12 cohesive workflow tools cuts token waste and raises task completion reliability dramatically.',
        ],
      },
      {
        id: 'error-recovery-for-agents',
        heading: 'Self-Healing Errors Instead of Opaque Crashes',
        paragraphs: [
          'In classic web apps, a 400 or 500 response triggers a toast message for a human user. With AI agents, throwing an unhandled exception leaves the model blind and often causes repeated failed retries.',
          'Separate hard protocol crashes from recoverable validation errors. Return the structured MCP flag isError: true along with a plain, corrective message explaining what failed and what valid inputs look like. When the error text is clear and specific, modern AI agents adjust their parameters and recover automatically on the next turn.',
        ],
      },
      {
        id: 'streamable-http-auth-and-latency',
        heading: 'Scaling from stdio to Streamable HTTP with Auth and Tracing',
        paragraphs: [
          'Local developer tooling works cleanly on stdio because each client spawns its own process with local environment variables. Production websites serving multiple users should move to Streamable HTTP, which replaces legacy SSE setups and scales cleanly behind standard load balancers.',
          'Once an MCP endpoint sits on the public web, treat it with the same rigor as any production API. Enforce OAuth2 or JWT Bearer authentication, verify role-based access control and tenant isolation inside every tool call, and measure tool_call-to-tool_result latency. Slow database queries often masquerade as poor AI reasoning when the real culprit is an infrastructure timeout.',
        ],
        bullets: [
          'Use stdio for local CLI and IDE workflows; use Streamable HTTP for hosted multi-user web platforms.',
          'Route all stdio logs to stderr and verify clean output with the MCP Inspector.',
          'Enforce one Zod version via dependency overrides to prevent TS2589 compiler errors.',
          'Design 5 to 12 workflow-level tools rather than exposing raw CRUD tables one-to-one.',
          'Return corrective isError: true responses and protect remote endpoints with Bearer auth and RBAC.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does MCP connect AI agents to modern websites?',
        answer:
          'The Model Context Protocol (MCP) defines a standard interface for websites and backend services to expose structured tools, resources, and prompts that AI agents can call reliably without fragile scraping or custom assistant-specific plugins.',
      },
      {
        question: 'Why does console.log break an MCP server using stdio transport?',
        answer:
          'Over stdio transport, stdout is strictly reserved for JSON-RPC messages. Printing debug text to stdout corrupts the stream and causes JSON parse errors. Always send logs to stderr with console.error().',
      },
      {
        question: 'What is the difference between stdio and Streamable HTTP in MCP?',
        answer:
          'stdio runs locally as a subprocess for single-user tools and IDE companions. Streamable HTTP runs over the network for production websites, cloud services, and multi-user AI agents requiring Bearer authentication and horizontal scaling.',
      },
      {
        question: 'How many tools should an MCP server expose to an AI agent?',
        answer:
          'Aim for 5 to 12 clear, workflow-oriented tools per server. Exposing dozens of tiny CRUD endpoints bloats the context window, increases latency, and leads to incorrect tool selection.',
      },
    ],
    sources: [
      {
        label: 'Model Context Protocol Documentation',
        url: 'https://modelcontextprotocol.io/',
      },
    ],
  },
  {
    slug: 'ai-impact-on-software-developers-2026',
    title: 'AI Impact on Software Developers in 2026: Jobs & Survival',
    metaTitle: 'AI Impact on Software Developers in 2026: Jobs & Survival',
    metaDescription:
      'Explore the AI impact on software developers in 2026: real survey stats, the PR review bottleneck, junior hiring shifts, and skills that still win.',
    excerpt:
      'Over 70% of professional developers now use AI tools daily, yet blind trust remains low and code review has become the real bottleneck. A practical look at how the AI revolution is reshaping developer workflows, hiring, and long-term careers.',
    category: 'AI & Developers',
    primaryKeyword: 'AI impact on software developers 2026',
    secondaryKeywords: [
      'AI coding agents replacing developers',
      'junior developer hiring AI impact',
      'software developer productivity paradox AI',
      'skills software engineers need in AI era',
      'GitHub Octoverse AI pull requests',
    ],
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    readingTime: '9 min read',
    tags: ['AI Revolution', 'Developers', 'Coding Agents', 'Careers', 'Software Engineering'],
    intro: [
      'Conversations about AI in software engineering tend to swing between two extremes: either AI coding agents are replacing developers entirely next year, or AI is mostly noise that breaks production codebases. Looking closely at real industry survey data points to a much calmer, more practical reality.',
      'To understand the true AI impact on software developers in 2026, it helps to review recent findings from Stack Overflow Developer Surveys, JetBrains Developer Ecosystem data, GitHub Octoverse reports, and U.S. Bureau of Labor Statistics projections — and focus on the habits that keep engineers indispensable.',
    ],
    sections: [
      {
        id: 'from-autocomplete-to-agents',
        heading: 'From Inline Autocomplete to Autonomous Coding Agents',
        paragraphs: [
          'Between 2024 and 2026, AI tooling crossed a clear threshold. Inline tab-completion evolved into workspace- and terminal-based coding agents capable of planning multi-file refactors, running tests, diagnosing failures, and opening pull requests.',
          'Adoption followed quickly. Over 70% to 73% of professional developers report using AI coding assistants daily, and up to 90% use AI coding agents at least weekly according to JetBrains ecosystem reporting. GitHub Octoverse telemetry shows AI agents moving from drafting short snippets to initiating over 40% of GitHub pull requests by late 2026, rising sharply from roughly 17% earlier in the year.',
        ],
      },
      {
        id: 'the-productivity-paradox',
        heading: 'The Software Developer Productivity Paradox',
        paragraphs: [
          'Raw output numbers look dramatic: commits and pull request counts rise 30% to 36% or more on AI-heavy teams, and major technology companies have publicly reported that around 75% of their new code is AI-generated before human review. Yet the software developer productivity paradox appears the moment you measure shipped, reliable customer value instead of raw code volume.',
          'End-to-end release velocity improves far more modestly — closer to 10% to 30%. The bottleneck did not disappear; it moved downstream. Generating syntax is inexpensive now, while reviewing diffs, catching subtle logic bugs, validating edge cases, and safeguarding security boundaries still require focused human judgment.',
        ],
      },
      {
        id: 'trust-and-verification',
        heading: 'Why Low Blind Trust Is Actually Healthy Engineering',
        paragraphs: [
          'Despite daily adoption, developer sentiment remains cautious. Recent Stack Overflow survey findings indicate that only a minority of developers — roughly 15% to 30% depending on the metric — deeply trust raw AI outputs without inspection. Almost-right code that hides subtle state bugs or missing error checks remains the top frustration.',
          'That skepticism is not resistance to technology; it is disciplined engineering. Treating AI output like a fast first draft from a junior collaborator — always checked against tests, type systems, security assumptions, and architecture rules — turns speed into durable software instead of technical debt.',
        ],
      },
      {
        id: 'junior-vs-senior-hiring-shift',
        heading: 'Are AI Coding Agents Replacing Developers? The Career Split',
        paragraphs: [
          'Long-term demand for software engineers has not vanished. The U.S. Bureau of Labor Statistics continues to project steady growth of roughly 10% for software developer roles over the decade. Still, the junior developer hiring AI impact is uneven and noticeable.',
          'Entry-level work that historically trained newcomers — wiring basic CRUD pages, fixing trivial syntax bugs, and writing repetitive boilerplate — is exactly what AI automates first. Graduates relying on surface-level tutorial copying face steeper competition, while engineers who can own architecture, debug production incidents, enforce security, and guide AI agents effectively are seeing strong demand.',
        ],
      },
      {
        id: 'five-skills-that-still-win',
        heading: 'Five Skills Software Engineers Need in the AI Era',
        paragraphs: [
          'The core shift is simple: developers spend less time typing every line by hand and far more time designing constraints, reviewing machine-generated diffs, and verifying real-world behavior. Five capabilities consistently separate resilient engineers from replaceable ones:',
        ],
        bullets: [
          'System Architecture and Data Modeling: Choosing clean boundaries, schemas, queues, and API contracts before asking an agent to write code.',
          'Spec and Context Clarity: Writing unambiguous requirements, interfaces, and test cases so coding agents produce maintainable output on the first pass.',
          'Security and Edge-Case Auditing: Catching broken permissions, injection risks, race conditions, and silent failures inside AI-assisted pull requests.',
          'Production Debugging and Observability: Tracing real logs, latency spikes, and memory leaks once software meets unpredictable users.',
          'Product Judgment and Communication: Turning unclear business goals into simple, trustworthy solutions that solve real problems.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are AI coding agents replacing software developers in 2026?',
        answer:
          'No — they are changing how developers work rather than removing the profession. While 70%+ of developers use AI daily, engineers are increasingly focused on system design, critical code review, security verification, and directing AI agents.',
      },
      {
        question: 'Why does AI not double shipped feature speed automatically?',
        answer:
          'AI speeds up writing boilerplate and drafts, raising PR volume by 30–36%+, but shipped velocity scales closer to 10–30% because code review, integration, testing, and debugging edge cases remain the primary bottlenecks.',
      },
      {
        question: 'How does the AI revolution affect junior developers?',
        answer:
          'Entry-level hiring is more competitive because repetitive boilerplate tasks are easily automated. Junior developers stand out by strengthening computer science fundamentals, debugging skills, testing discipline, and real end-to-end systems thinking.',
      },
      {
        question: 'Which skills matter most for developers working alongside AI?',
        answer:
          'System architecture, clear specification writing, security auditing, production debugging, and critical verification of AI-generated code remain the highest-leverage engineering skills.',
      },
    ],
    sources: [
      {
        label: 'Stack Overflow Developer Survey',
        url: 'https://survey.stackoverflow.co/',
      },
      {
        label: 'JetBrains Developer Ecosystem Survey',
        url: 'https://www.jetbrains.com/lp/devecosystem-2025/',
      },
      {
        label: 'GitHub Octoverse Report',
        url: 'https://github.blog/news-insights/octoverse/',
      },
    ],
  },
];
