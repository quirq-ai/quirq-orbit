// ==================================================================
// SITE CONTENT: the XO page inside quirq-orbit (opened from the XO
// globe on quirq, #xo). Three globes, one per part of XO. Each opens a
// page that answers three questions for the reader, in this order:
// what is it, why would I use it, and how do I use it.
// ==================================================================

export const CONFIG = {
  brand: 'XO Labs',
  // Where "Send" in the contact window drafts an email to. Confirm before launch.
  contactEmail: 'hello@xo.builders',
  // A Cal.com / Calendly link. Empty = "Book a Call" opens the contact window.
  bookingUrl: '',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/quirq-ai' },
    { id: 'x', label: 'X', url: '#' },
    { id: 'linkedin', label: 'LinkedIn', url: '#' },
    { id: 'youtube', label: 'YouTube', url: '#' },
  ],
  eyebrow: 'XO Labs',
  headline: 'Workspaces for AI agents.',
  heroSub:
    'Give your agents a real place to work, so they can take on whole tasks while you stay in charge. Launch them in the cloud, manage their work from one app, and keep everything they do in view.',
  leadTopics: ['Agent workspace', 'Integration', 'Custom build', 'Not sure yet'],
};

const CLOUD = 'https://app.xo.builders';
const SPACE_REPO = 'https://github.com/quirq-ai/xo-space';
const COWORKER_REPO = 'https://github.com/sharmasuraj0123/xo-coworker';
const INSTALL = 'curl -fsSL https://quirq.ai/install | sh';

// A globe with `page` opens straight into its one page. `role` is its line in the hero list.
// Page fields, in reading order:
//   what:  eyebrow, title, tagline (the promise in one line), lede (what it is), actions, shot
//   why:   why [title, text], the reader's benefits; gallery, screens with what each one gives them
//   how:   use [title, text], how to use it; ways, how to get it running; warning
// Every field but the lede is optional.
export const SECTIONS = [
  // ----------------------------------------------------------------
  {
    id: 'xo-swarm',
    label: 'xo-swarm',
    title: 'xo-swarm',
    role: 'Launch agents in the cloud that keep working in the background, then pick up their work from your laptop.',
    color: '#83d63a',
    icon: 'cloud',
    size: 0.62,
    page: true,
    items: [
      {
        slug: 'xo-swarm',
        title: 'xo-swarm',
        eyebrow: 'Agents in the cloud',
        tagline: 'Agents that keep working when you close your laptop.',
        lede: 'xo-swarm launches background agents in the cloud. Each one gets its own space: a machine with its own files, tools and memory that stays on around the clock. Hand it a task, get on with your day, and work with it from the agent app on your laptop, your browser, or a message on Telegram or Slack.',
        actions: [
          { label: 'Open app.xo.builders', href: CLOUD, primary: true },
          { label: 'How to use it', href: '#use' },
        ],
        // Screens from app.xo.builders (Dec 2026), signed in, cropped above the account menu.
        shot: { src: 'assets/swarm/new-space.jpg', url: 'app.xo.builders/spaces/create', alt: 'xo-swarm: pick a template for a new space' },
        why: [
          ['Work that outlasts your session', 'Agents run on their own machines, not yours. A long job keeps going overnight, and nothing stops when your lid closes or your Wi-Fi drops. You come back to finished work instead of a stalled terminal.'],
          ['Many agents, no collisions', 'Every space is isolated, with its own files and runtime. Run a coding agent, a research agent and an assistant side by side without them stepping on each other, or on your own machine.'],
          ['The agent and model you want', 'Start from a ready template for Codex, Claude Code, OpenClaw, Hermes or Antigravity, then plug in the model you prefer: Anthropic, OpenAI, OpenRouter or Kimi. No setup on your laptop.'],
          ['Reachable, shippable, accountable', 'Check in from your laptop, the browser, Telegram or Slack, and share a space with a teammate. When an agent builds something, Launchpad puts it online, and Usage shows what every space cost.'],
        ],
        gallery: [
          { src: 'assets/swarm/dashboard.jpg', title: 'Dashboard', caption: 'Every space you run, what it used, and a way back into each one.' },
          { src: 'assets/swarm/space.jpg', title: 'A space', caption: 'One agent’s own machine. Start it, watch its logs, share it.' },
          { src: 'assets/swarm/launchpad.jpg', title: 'Launchpad', caption: 'What your agents build goes live at its own HTTPS address.' },
          { src: 'assets/swarm/usage.jpg', title: 'Usage', caption: 'Cost and tokens across all your spaces, before the bill does.' },
        ],
        use: [
          ['Launch a space', 'Sign in at <b>app.xo.builders</b>, click <b>New Space</b> and pick the agent you want. Spaces need a paid plan.'],
          ['Give it what it needs', 'Add a model key, and connect Telegram or Slack if you want to message it.'],
          ['Hand it the work', 'Describe the task. The agent gets on with it in the background, in its own space.'],
          ['Pick it up anywhere', 'Open the space from your agent app or browser to review and steer. Ship what it built with <b>Launchpad</b>.'],
        ],
      },
    ],
  },
  // ----------------------------------------------------------------
  {
    id: 'xo-coworker',
    label: 'xo-coworker',
    title: 'xo-coworker',
    role: 'One app for every project. Each task becomes an organized thread, and you only hear about it when a decision is yours.',
    color: '#38d6c5',
    icon: 'laptop',
    size: 0.56,
    page: true,
    items: [
      {
        slug: 'xo-coworker',
        title: 'xo-coworker',
        eyebrow: 'Where you manage the work',
        tagline: 'All your projects in one app. Every task in its own thread.',
        lede: 'xo-coworker is the app you run your agents’ work from. It keeps every project in one place, turns each request into an organized thread with its own agent, and only interrupts you when a decision is really yours. It runs in the cloud with your space, or on your own machine.',
        actions: [
          { label: 'Get it running', href: '#run', primary: true },
          { label: 'sharmasuraj0123/xo-coworker', href: COWORKER_REPO, icon: 'github' },
        ],
        // Screenshots of the current UI (Dec 2026), taken from a demo workspace with sample projects.
        shot: { src: 'assets/coworker/home.jpg', url: '127.0.0.1:5180', alt: 'xo-coworker: Home, ranked by what needs you' },
        why: [
          ['Every project in one place', 'No more juggling terminal tabs and lost chats. Switch projects from one sidebar and see at a glance which are busy, which are done, and which are waiting on you.'],
          ['Organized threads, not one long chat', 'Each task gets its own thread, with its own agent, branch and checklist. Several agents work in parallel without tangling their changes, and every thread keeps its history.'],
          ['Your attention, protected', 'Home ranks what is worth your time. Needs you asks one decision at a time with the options already worked out, so you can answer in a moment. Everything else stays quiet.'],
          ['Review before anything lands', 'See every file a thread changed, and its diff, right beside the conversation that made it. Nothing is finished until you say it is.'],
        ],
        gallery: [
          { src: 'assets/coworker/needs-you.jpg', title: 'Needs you', caption: 'The one decision that unblocks an agent, with its options ready.' },
          { src: 'assets/coworker/thread.jpg', title: 'A thread', caption: 'One task with its own agent, branch and checklist.' },
          { src: 'assets/coworker/changes.jpg', title: 'Changes', caption: 'What changed and why, side by side, before you accept it.' },
          { src: 'assets/coworker/map.jpg', title: 'Map', caption: 'Where in the project the agent is working.' },
        ],
        use: [
          ['Start on Home', 'It shows your next move first, then everything else worth your time, then what is handled.'],
          ['Ask for something', 'Type what you need and aim it at a project with <b>@</b>. A new thread starts with its own agent.'],
          ['Answer when asked', 'Decisions arrive in <b>Needs you</b>. Pick an option or reply in words, and the agent carries on.'],
          ['Review and finish', 'Look over the changes, then mark the thread <b>Done</b>. Not right yet? Reply in the thread and the same agent keeps going.'],
        ],
        waysTitle: 'Get it running',
        waysIntro: 'Same app either way. The cloud is quickest; on your machine, everything stays local.',
        ways: [
          {
            id: 'cloud', icon: 'cloud', title: 'In the cloud', sub: 'With xo-swarm, nothing to install',
            steps: [
              'At <b>app.xo.builders</b>, click <b>New Space</b>, then <b>Create Space</b> on the <b>XO Cowork</b> card.',
              'Name it and create it. Your space opens with xo-coworker inside.',
            ],
            cta: { label: 'Open app.xo.builders', href: CLOUD },
          },
          {
            id: 'local', icon: 'laptop', title: 'On your machine', sub: 'Linux or macOS (WSL on Windows)',
            steps: [
              { text: 'Install <a href="#xo-space">XO Space</a>, the engine it runs on, from your workspace folder.', code: INSTALL },
              { text: 'In another terminal, get xo-coworker and start it. Open <b>http://127.0.0.1:5180</b>.', code: `git clone ${COWORKER_REPO}.git && cd xo-coworker && python3 serve.py` },
            ],
            note: 'To save files from the app, start it with <code>QUIRQ_STATE_ROOT</code> set to the <code>.quirq</code> folder in your workspace.',
            cta: { label: 'View on GitHub', href: COWORKER_REPO },
          },
        ],
        warning: 'It works on your real projects, and sending a message starts real agents.',
      },
    ],
  },
  // ----------------------------------------------------------------
  {
    id: 'xo-space',
    label: 'xo-space',
    title: 'xo-space',
    role: 'The engine underneath. All your coding agents on one screen, with what each one did and what it cost.',
    color: '#f2c14e',
    icon: 'planet',
    size: 0.56,
    page: true,
    items: [
      {
        slug: 'xo-space',
        title: 'xo-space',
        eyebrow: 'The engine underneath',
        tagline: 'Every coding agent you use, on one screen.',
        lede: 'XO Space connects the coding agents you already use, like Claude Code, Codex, OpenClaw, Hermes and Antigravity, to your projects. Every folder becomes a project, and every session, todo and cost lands in one place. It is the engine behind xo-coworker, and xo-swarm can run it for you in the cloud.',
        actions: [
          { label: 'Get it running', href: '#run', primary: true },
          { label: 'quirq-ai/xo-space', href: SPACE_REPO, icon: 'github' },
        ],
        shot: { src: 'assets/space/projects.jpg', url: 'localhost:5002/space', alt: 'XO Space: your projects and their files' },
        why: [
          ['One home for every agent', 'Each agent keeps its own history, login and idea of a project. XO Space stitches them together, so trying a different agent never means losing track of the work.'],
          ['See what actually happened', 'For every project: which agent is working, what it touched, its todos and its sessions. You see what was delivered, not just what was said.'],
          ['Know what it costs', 'Tokens and spend for every agent, side by side in the same terms, so you can compare them fairly and spot a runaway session early.'],
          ['Yours, on your machine', 'It runs locally, needs no account and sends nothing anywhere until you sign in. The whole install is one folder you can move or delete.'],
        ],
        gallery: [
          { src: 'assets/space/overview.jpg', title: 'Overview', caption: 'All your projects on one map, grouped by what they are.' },
          { src: 'assets/space/timeline.jpg', title: 'Timeline', caption: 'How each project grew, commit by commit, side by side.' },
          { src: 'assets/space/inbox.jpg', title: 'Inbox', caption: 'What every agent started and finished, in one list.' },
          { src: 'assets/space/setup.jpg', title: 'Setup', caption: 'Choose which agent answers, in one place.' },
        ],
        use: [
          ['Install it where your projects live', 'Run one command in the folder that holds your projects, or add it to Codex as a plugin.'],
          ['Pick your agent', 'In <b>Setup</b>, choose which agent answers new chats. Claude Code is the default; switch any time.'],
          ['Put agents to work', 'Chat through <a href="#xo-coworker">xo-coworker</a>, or send prompts from your own tools through its API.'],
          ['Watch and measure', '<b>Projects</b>, <b>Inbox</b> and <b>Agents</b> show what changed, what is waiting, and what it cost.'],
        ],
        waysTitle: 'Get it running',
        waysIntro: 'It runs on your machine and needs only git. Linux or macOS; WSL on Windows.',
        ways: [
          {
            id: 'local', icon: 'code', title: 'One command', sub: 'From the folder that holds your projects',
            steps: [
              { text: 'Install and start it. Run it again later to update.', code: INSTALL },
              { text: 'Open <b>http://localhost:5002/space/</b>.' },
            ],
            note: 'It listens only on your machine. Everything it keeps is in <code>.quirq/</code> next to your projects.',
            cta: { label: 'View on GitHub', href: SPACE_REPO },
          },
          {
            id: 'codex', icon: 'plug', title: 'From Codex', sub: 'As a Codex plugin',
            steps: [
              { text: 'Add the plugin source once, then install <b>XO Space</b> from Codex’s Plugins.', code: 'codex plugin marketplace add quirq-ai/xo-space' },
              { text: 'Start a new task and say <b>“Open XO Space.”</b>' },
            ],
            note: 'Rather not run anything yourself? <a href="#xo-swarm">xo-swarm</a> runs it for you in the cloud.',
            cta: { label: 'Plugin setup', href: `${SPACE_REPO}/blob/main/plugins/quirq/README.md` },
          },
        ],
        warning: 'Agents it starts work on your real files. Install it in the folder you mean.',
      },
    ],
  },
];
