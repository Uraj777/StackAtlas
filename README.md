# StackAtlas

A visual computer science interview study app for CSE freshers. Browse domain handbooks, work through interactive diagrams, practise SQL and rehearse interview answers. Track progress in your browser.

**Live site:** [Open StackAtlas](https://uraj777.github.io/StackAtlas/)

## Explore

| Section | What you can do |
| --- | --- |
| Library | Browse and search handbooks covering Python, Java, SQL, DBMS, OS, networking, web development, security, cloud, data and system design. |
| Track Planner | Follow the seven-day foundation plan alongside a backend or specialized track. |
| SQL Lab | Run queries against a seeded in-browser database and check your answers. |
| Interview Drill | Practise interview questions and review model answers. |
| Bookmarks | Save chapters for later review. |

Chapters include plain-English introductions, glossaries, diagrams, worked examples, project briefs and quizzes. Use the chapter navigation to move between sections.

## Run locally

You need Node.js and Bun. The deployment workflow uses Node.js 22.

```bash
git clone https://github.com/Uraj777/StackAtlas.git
cd StackAtlas
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000.

## Development

```bash
bun run build
bun run test
bun run lint
```

The app uses Angular, TypeScript, Tailwind CSS and sql.js. The SQL Lab runs SQLite in the browser with some MySQL-compatible helper functions. Check MySQL-specific behaviour against a MySQL server when it matters.

## Project structure

- `src/app/data/` contains handbooks, chapter depth packs, the planner and SQL challenges.
- `src/app/pages/` contains the library, reader, planner, SQL Lab, interview drill and bookmarks.
- `src/app/components/` contains diagrams, visuals and quiz components.
- `src/app/core/` contains the data models, study state and SQL verification logic.
- `.github/workflows/static.yml` builds and deploys the app to GitHub Pages from `main`.

## Progress

Chapter completion, bookmarks, quiz answers, planner checks and lab progress are stored in browser local storage. Progress is specific to the browser and site origin. Clearing site data can remove it.

## Contributing content

Edit the relevant files in `src/app/data/`. Chapter and domain IDs are used for saved progress, so keep existing IDs stable when revising content. Update `study-catalog.ts` when adding chapters to the catalog and check the reader, planner and tests before deploying.
