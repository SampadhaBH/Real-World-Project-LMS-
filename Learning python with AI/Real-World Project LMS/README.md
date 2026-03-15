## Real-World Project LMS (MVP)

This is a minimal, deployable LMS focused **only on real industry projects**, not theory. Learners pick one flagship project (like a Netflix recommendation system, food delivery backend, or AI chatbot) and ship it end-to-end in a **GitHub-native workflow**.

### Tech stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS with a dark, studio-inspired UI
- **Routing**: React Router

You can deploy this easily to Vercel by connecting the repo and using the default Vite build settings (`npm run build` with `dist` as the output).

### Core product ideas implemented

- **Project-only curriculum**: Landing page + dashboard highlight only real projects, no generic "courses".
- **GitHub integration (conceptual)**: Each project has a GitHub template URL; learners fork, implement, and push PRs from there.
- **Automatic evaluation (conceptual)**: Each checkpoint lists auto-checks that would run in CI (tests, metrics, invariants).
- **AI code review (conceptual)**: Messaging throughout emphasizes AI feedback on pull requests and rubric-based scoring.
- **Mentor feedback**: Copy positions this as a studio where human mentors and AI pair to review work.

This is an **MVP UI** – you can later:

- Connect real OAuth + GitHub App for repo access and PR metadata.
- Add a backend (e.g. Next.js API routes or a separate service) to ingest CI results and AI feedback.
- Store user progress, mentor notes, and rubric scores in a database.

