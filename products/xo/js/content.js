// ==================================================================
// SITE CONTENT: the XO page inside quirq-orbit (#products/xo).
// Two globes: xo-swarm (the platform, opens app.xo.builders in a new
// tab) and xo-coworker (a page on running it in the cloud or locally).
// ==================================================================

export const CONFIG = {
  brand: 'XO Labs',
  // Where "Send" in the contact window drafts an email to. Confirm before launch.
  contactEmail: 'hello@xo.builders',
  // A Cal.com / Calendly link. Empty = "Book a Call" opens the contact window.
  bookingUrl: '',
  // YouTube video id for the intro card. Empty = "coming soon" placeholder.
  introVideoId: '',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/quirq-ai' },
    { id: 'x', label: 'X', url: '#' },
    { id: 'linkedin', label: 'LinkedIn', url: '#' },
    { id: 'youtube', label: 'YouTube', url: '#' },
  ],
  eyebrow: 'XO Labs · Workspaces for AI agents',
  heroLead: 'We build',
  rotator: [
    'agent workspaces.',
    'AI coworkers.',
    'agent swarms.',
    'internal tools.',
    'agentic products.',
  ],
  heroSub:
    'Containerized workspaces for AI agents that run on a laptop, in a sandbox, or across your cloud, plus the platform to launch and manage them. Portable, open, fast to ship.',
  builtFor: ['Founders', 'Agencies', 'Engineering teams', 'Operations', 'Enterprise IT'],
  stripLabel: 'Built with',
  strip: [
    'Claude Code', 'Codex', 'OpenClaw', 'Next.js', 'FastAPI', 'Tauri',
    'Vercel', 'Docker', 'Coder', 'Clerk', 'Postgres', 'Qdrant', 'Three.js',
  ],
  leadTopics: ['Agent workspace', 'Integration', 'Custom build', 'Not sure yet'],
};

const REPO = 'https://github.com/sharmasuraj0123/xo-coworker';
const CLOUD = 'https://app.xo.builders';

export const SECTIONS = [
  // ----------------------------------------------------------------
  {
    id: 'xo-swarm',
    label: 'xo-swarm \u2197',
    title: 'xo-swarm',
    color: '#83d63a',
    icon: 'cloud',
    size: 0.62,
    // A globe with `href` opens it in a new tab instead of a panel.
    href: CLOUD,
    items: [],
  },
  // ----------------------------------------------------------------
  {
    id: 'xo-coworker',
    label: 'xo-coworker',
    title: 'xo-coworker',
    color: '#38d6c5',
    icon: 'laptop',
    size: 0.56,
    // A globe with `page` opens straight into its one page.
    page: true,
    items: [
      {
        slug: 'xo-coworker',
        title: 'xo-coworker',
        eyebrow: 'XO Space web UI',
        lede: 'The workspace you chat with your agents in, built around one idea: protect your attention. It shows what is worth your time and the next action; everything that only needs an agent stays quiet.',
        repo: REPO,
        cloud: CLOUD,
        // Screenshots of the current UI go here once captured from a running copy (see HANDOFF-xo-coworker.md):
        // shot: { src: 'assets/coworker/home.jpg', url: 'localhost:5180' },
        ways: [
          {
            id: 'cloud', icon: 'cloud', title: 'Run it in the cloud', sub: 'On XO Cloud, nothing to install',
            steps: [
              'Sign in at <b>app.xo.builders</b>.',
              'Click <b>New Project</b>, then <b>Create Agent</b> on the <b>XO Cowork</b> template.',
              'Name the project and click <b>Create Project</b>. A model provider and a channel are optional now.',
              'In 5 to 6 minutes your space is ready and the setup wizard opens: name it, add a model, connect channels.',
            ],
            cta: { label: 'Open XO Cloud', href: CLOUD },
          },
          {
            id: 'local', icon: 'laptop', title: 'Run it on your machine', sub: 'Linux or macOS (WSL on Windows)',
            steps: [
              { text: 'Install and start XO Space, the backend it talks to. It serves on port 5002.', code: 'curl -fsSL https://quirq.ai/install | sh' },
              { text: 'Get xo-coworker.', code: `git clone ${REPO}.git && cd xo-coworker` },
              { text: 'Start it, then open <b>http://127.0.0.1:5180</b>.', code: 'python3 serve.py' },
            ],
            note: 'Point it at another backend with <code>XO_API</code>, or change the port with <code>PORT</code>.',
            cta: { label: 'View on GitHub', href: REPO },
          },
        ],
        features: [
          ['Home', 'What is worth your time across every project, ranked, then what is handled.'],
          ['Needs you', 'One decision at a time, with what it unblocks and its evidence.'],
          ['Projects and threads', 'A coordinator across projects; each thread has its own agent, branch, checklist and decision.'],
          ['Map', 'Where agents are working, as a diagram or a graph of the folder.'],
          ['Changes and files', 'Every file a thread changed and its diff. Edits save only on \u2318S.'],
          ['Shells', 'Terminals in the project or a thread\u2019s worktree.'],
        ],
        warning: 'It reads and writes your real XO workspace, and sending a message starts real agents.',
      },
    ],
  },
];
