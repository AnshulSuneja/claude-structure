# claude-structure

> Instantly structure a Claude Code project into any React/Next.js repo.

## Usage

```bash
# Run directly (no install needed)
npx claude-structure

# Or install globally
npm install -g claude-structure
claude-structure init

# Preview what would be generated without writing files
npx claude-structure init --dry-run
```

## What gets generated

| File | What it does |
|------|-------------|
| `CLAUDE.md` | Central context hub — Claude reads this on every session |
| `.claude/skills/react/SKILL.md` | Component and hooks conventions |
| `.claude/skills/nextjs/SKILL.md` | App Router patterns *(Next.js only)* |
| `.claude/skills/graphql/SKILL.md` | Query/mutation conventions *(if GraphQL detected)* |
| `.claude/skills/testing/SKILL.md` | Testing patterns *(if test framework detected)* |
| `.claude/hooks/pre-commit.sh` | Lint + typecheck before commit *(optional)* |
| `.claude/hooks/pr-desc.sh` | Claude-powered PR descriptions *(optional)* |
| `docs/architecture.md` | Architecture overview pre-filled with your stack |

## Auto-detected

claude-structure reads your `package.json`, `tsconfig.json`, and lockfiles to detect:
- Framework (Next.js, Vite, Remix, Astro, CRA)
- Package manager (npm, yarn, pnpm, bun)
- TypeScript vs JavaScript
- Monorepo (workspaces, Turborepo, Nx)
- State manager (Jotai, Zustand, Redux, Recoil)
- Test framework (Vitest, Jest, Playwright, Cypress)
- GraphQL, Tailwind, ESLint, Prettier

## Keeping it fresh

```bash
# Re-run to patch CLAUDE.md when your stack changes
npx claude-structure sync   # (coming in v0.2)
```

## License

MIT
