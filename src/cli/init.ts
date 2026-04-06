import * as p from '@clack/prompts'
import chalk from 'chalk'
import ora from 'ora'
import path from 'path'
import { detectProject } from '../detector/index.js'
import { writeFiles } from '../writer/index.js'
import type { UserAnswers, TemplateContext } from '../types.js'

type TeamSize = 'solo' | 'small' | 'large'

export async function runInit(cwd: string, flags: { dryRun: boolean }) {
  p.intro(chalk.bgCyan.black(' claude-structure '))

  const spinner = ora('Analysing your project...').start()
  let detected
  try {
    detected = await detectProject(cwd)
    spinner.succeed(`Detected: ${chalk.bold(detected.framework)} · ${chalk.bold(detected.packageManager)} · ${detected.isTypeScript ? 'TypeScript' : 'JavaScript'}`)
  } catch (err) {
    spinner.fail((err as Error).message)
    process.exit(1)
  }

  const teamSizeOptions: Array<{ value: TeamSize; label: string }> = [
    { value: 'solo',  label: 'Solo — just me' },
    { value: 'small', label: 'Small — 2–5 devs' },
    { value: 'large', label: 'Large — 6+ devs' },
  ]

  const raw = await p.group(
    {
      projectName: () => p.text({
        message: 'Project name',
        initialValue: detected.projectName,
      }),
      teamSize: () => p.select<typeof teamSizeOptions, TeamSize>({
        message: 'Team size',
        options: teamSizeOptions,
      }),
      addPreCommitHook: () => p.confirm({
        message: 'Add pre-commit hook (lint + type-check)?',
        initialValue: true,
      }),
      addPRDescHook: () => p.confirm({
        message: 'Add PR description hook?',
        initialValue: true,
      }),
    },
    {
      onCancel: () => {
        p.cancel('Cancelled.')
        process.exit(0)
      },
    }
  )

  const answers = raw as unknown as UserAnswers

  const ctx: TemplateContext = {
    ...detected,
    ...answers,
    dryRun: flags.dryRun,
  }

  p.log.step('Writing files...')
  await writeFiles(ctx, cwd)

  p.outro(flags.dryRun
    ? chalk.yellow('Dry run complete — no files written.')
    : chalk.green('Done! Claude Code is ready for this project.'))
}
