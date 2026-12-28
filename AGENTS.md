<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:project-rules -->

## Project Rules (bulentala)

### Commands & Verification

- Use `pnpm` for package management and scripts. Never run `npm`, `yarn`, or `npx` except when required by the `nextjs-agent-feedback` block above or requested by the user.
- After code edits, run `pnpm check` (`pnpm typecheck && pnpm lint && pnpm format:check`). Run `pnpm format` first if formatting fails.
- Run `pnpm build` after changing routes, `next.config.ts`, `lib/content/`, or caching directives.

### Stack & Directory Layout

- Next.js 16.5.3 (App Router, Turbopack, Cache Components, Partial Prefetching), React 19.3.1, TypeScript (`@/*` alias), Tailwind CSS 4.3.3.
- Root-level `app/`, `lib/`, and `content/` directories. There is NO `src/` directory.
- Keep components as Server Components by default. Add `'use client'` only for browser state, effects, or event handlers.

### Next.js 16 Conventions

- Treat `params` and `searchParams` as `Promise<...>` and `await` them.
- Wrap dynamic `params` access inside `<Suspense>` (follow `app/blog/[slug]/page.tsx`).
- Place `'use cache'` inside async functions that read files via `node:fs/promises` (follow `lib/content/index.ts`).

### Markdown & Zod Content Stack

- Posts live in `/content/posts/*.md` with lowercase ASCII kebab-case filenames matching `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`. Prettier ignores `/content/`.
- Schema and types live exclusively in `lib/content/schema.ts` (`postFrontmatterSchema`, `PostFrontmatter`, `PostSummary`, `Post`). Reuse them; do not duplicate interfaces.
- HTML rendering lives in `lib/content/markdown.ts`. Keep `rehypeSanitize` before `rehypeSlug`, `rehypeAutolinkHeadings`, and `rehypePrettyCode`.
- Data access lives in `lib/content/index.ts` and imports `server-only`. Never import `lib/content/*` inside `'use client'` files.
- Markdown typography and Shiki dual-theme styles (`--shiki-light`, `--shiki-dark`) live in `app/globals.css` under `.markdown-body`.

### Lint, Format & Boundaries

- Keep `eslint` on `^9` (`eslint-config-next` plugins do not support ESLint 10). Never install `eslint-plugin-prettier`; `eslint-config-prettier/flat` stays last in `eslint.config.mjs`.
- `.prettierrc` is the single formatting source of truth. Do not add formatting rules to ESLint.
- Never edit `pnpm-lock.yaml`, `.next/`, `next-env.d.ts`, or the auto-generated `nextjs-*` blocks above.
- Do not install new dependencies, create a database/Docker setup, or introduce MDX without asking first.
- Keep code identifiers and file slugs in ASCII; write user-facing UI text in Turkish and format dates with `Intl.DateTimeFormat('tr-TR')`.

<!-- END:project-rules -->
