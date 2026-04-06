import fs from 'fs-extra'
import path from 'path'
import chalk from 'chalk'
import type { TemplateContext } from '../types.js'
import { renderTemplate } from '../engine/render.js'

interface WriteJob {
  templatePath: string
  outputPath: string
  condition?: (ctx: TemplateContext) => boolean
}

const WRITE_JOBS: WriteJob[] = [
  { templatePath: 'CLAUDE.md.eta', outputPath: 'CLAUDE.md' },
  { templatePath: 'skills/react.md.eta', outputPath: '.claude/skills/react/SKILL.md' },
  {
    templatePath: 'skills/nextjs.md.eta',
    outputPath: '.claude/skills/nextjs/SKILL.md',
    condition: ctx => ctx.framework === 'nextjs',
  },
  {
    templatePath: 'skills/graphql.md.eta',
    outputPath: '.claude/skills/graphql/SKILL.md',
    condition: ctx => ctx.hasGraphQL,
  },
  {
    templatePath: 'skills/testing.md.eta',
    outputPath: '.claude/skills/testing/SKILL.md',
    condition: ctx => ctx.testFramework !== 'none',
  },
  {
    templatePath: 'hooks/pre-commit.sh.eta',
    outputPath: '.claude/hooks/pre-commit.sh',
    condition: ctx => ctx.addPreCommitHook,
  },
  {
    templatePath: 'hooks/pr-desc.sh.eta',
    outputPath: '.claude/hooks/pr-desc.sh',
    condition: ctx => ctx.addPRDescHook,
  },
  { templatePath: 'docs/architecture.md.eta', outputPath: 'docs/architecture.md' },
]

export async function writeFiles(ctx: TemplateContext, cwd: string): Promise<void> {
  const applicable = WRITE_JOBS.filter(j => !j.condition || j.condition(ctx))

  for (const job of applicable) {
    const outPath = path.join(cwd, job.outputPath)
    const rendered = await renderTemplate(job.templatePath, ctx)

    if (ctx.dryRun) {
      console.log(chalk.dim(`  [dry-run] would write → ${job.outputPath}`))
      continue
    }

    if (await fs.pathExists(outPath)) {
      console.log(chalk.yellow(`  skip (exists) → ${job.outputPath}`))
      continue
    }

    await fs.ensureDir(path.dirname(outPath))
    await fs.writeFile(outPath, rendered, 'utf-8')
    console.log(chalk.green(`  ✓ ${job.outputPath}`))
  }
}
