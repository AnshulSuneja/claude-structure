#!/usr/bin/env node
import { Command } from 'commander'
import { runInit } from './init.js'

const program = new Command()

program
  .name('claude-structure')
  .description('Structure a Claude Code project into any React/Next.js repo')
  .version('0.1.0')

program
  .command('init')
  .description('Initialise Claude Code structure in the current project')
  .option('--dry-run', 'Preview what would be written without writing anything', false)
  .option('--cwd <path>', 'Project root (defaults to cwd)', process.cwd())
  .action(async (opts) => {
    await runInit(opts.cwd, { dryRun: opts.dryRun })
  })

// Default command is init
program
  .argument('[command]')
  .action(async () => {
    await runInit(process.cwd(), { dryRun: false })
  })

program.parse()
