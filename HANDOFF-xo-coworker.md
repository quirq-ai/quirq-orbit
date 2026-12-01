# Handoff: real screenshots for the XO page

For the next session, started from a folder that holds all the XO repos.

## Where things stand

- `quirq-orbit` (github.com/quirq-ai/quirq-orbit) is a static site. Serve it with `python3 serve.py 8497` from its folder.
- `products/xo/` is the XO page, opened inside quirq at `http://localhost:8497/#products/xo`. It has two globes:
  - **xo-swarm**: opens app.xo.builders in a new tab.
  - **xo-coworker**: one page, `#xo-coworker`. It explains running xo-coworker in the cloud (XO Cloud) or locally (XO Space plus the repo).
- The xo-coworker page has **no screenshots right now**. The earlier ones came from the XO docs and show the old UI, so they were removed.
- Nothing is committed in quirq-orbit yet. Ask suraj before committing or pushing.

## What to do

1. **Clone fresh copies of the current code.** Don't use `ClaudeWorkspace/apps/xo-coworker`: it is the old Next.js version from May 2026.
   - `github.com/sharmasuraj0123/xo-coworker` (main, the modular rebuild from 30 Nov 2026)
   - `github.com/quirq-ai/xo-space` (main): the XO Space backend xo-coworker talks to, on port 5002
   - `github.com/sharmasuraj0123/xo-swarm` (private), only if a screenshot of the current platform UI is wanted too
2. **Start XO Space** following its README. Check first whether something already listens on 5002.
3. **Start xo-coworker** (see its README):
   - `python3 serve.py` serves http://127.0.0.1:5180.
   - `XO_API` points it at the backend.
   - **Warning:** it reads and writes the real XO workspace, and sending a message starts real agents. Only look around; don't send messages.
4. **Screenshot the current UI** at 1440x900 or larger: Home, Needs you, a project with a thread open, Map, and Changes.
   - Save them as JPEGs (about 1600px wide) in `quirq-orbit/products/xo/assets/coworker/`.
   - `tools/import-quirq/capture.mjs` can take them with headless Chrome. Set `NO_SPLASH=1` so it doesn't click buttons.
5. **Put them on the page,** in `quirq-orbit/products/xo/js/content.js`, on the `xo-coworker` item:
   - `shot: { src, url }`: the hero image, framed like a browser window. A commented line marks the spot.
   - `ways[n].shot`: an optional image in the Cloud or Local card. The renderer already supports it.
   - Optionally a gallery. That would need a small addition to `coworkerHTML` in `products/xo/js/main.js`.
6. **Check the Local steps** against how the current repos actually start. Today the page says:
   - `curl -fsSL https://quirq.ai/install | sh` installs and starts XO Space on 5002.
   - `git clone https://github.com/sharmasuraj0123/xo-coworker.git && cd xo-coworker`
   - `python3 serve.py`, then open http://127.0.0.1:5180.
7. **Check the Cloud steps** against the current app.xo.builders:
   - New Project → XO Cowork template → Create Project → setup wizard, ready in 5 to 6 minutes.
   - These came from the docs and may describe the old flow.
8. **Re-record the quirq Products card** with the site served on 8497:
   `cd tools/import-quirq && NO_SPLASH=1 node capture.mjs ../../assets/products xo=http://localhost:8497/products/xo/`

House rules (CLAUDE.md): no em or en dashes anywhere, stay brief, ask when unsure, and commit or push only when asked.
