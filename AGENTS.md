# Agent working rules

Goal: immersive spring-themed interactive Kyrgyzstan map; simple mobile UX. Next.js + TypeScript + SVG/GSAP. Keep the current visual identity.

## Read only what you need
- Start with this file, your current task, and your own progress log. Read PROJECT.md and relevant code only when needed.
- Prefer targeted searches/diffs; never dump generated map data, lockfiles, or logs into context. No subagents or unrelated refactors.
- Keep responses and handoff notes short. Record decisions once, not in every file.

## Ownership
- Gemini: feat/frontend-map; map UI, camera, hydrography, geographic data, frontend tests. No backend edits.
- Codex: feat/backend-foundation; src/app/api/, src/server/, prisma/, tests/backend/, backend config/API docs. No map UI edits.
- Root dependencies are shared: coordinate changes. Do not edit the other agent's progress log or shared roadmap during parallel work.
- Public API contract: docs/API.md. Region IDs must match src/types/map.ts; geographic coordinates use WGS84.

## Publish and handoff
- Confirm branch before editing; do not work on main. If the expected branch differs in a managed cloud environment, report the actual branch and PR.
- After each coherent change: run relevant checks, update your own log (docs/progress/frontend.md or docs/progress/backend.md), review git diff and status, commit only your files, and push your own branch (git push -u origin HEAD). No commits for every keystroke.
- Log only: completed change, key files/decisions, actual checks with results, blocker/next step. Keep recent entries compact; Git history stores older detail.
- Never force-push, merge to main, publish secrets, or commit generated dependencies. If push is blocked, report the exact blocker; do not claim success.
- Do not invent geography, tours, prices, completed checks or deploy status. Clearly identify mock data; keep demo tours out of production.
- At task completion report branch, last commit, push/PR link, tests and known issues.
