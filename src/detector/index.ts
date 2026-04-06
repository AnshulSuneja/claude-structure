import fs from 'fs-extra'
import path from 'path'
import { detectFramework } from './framework.js'
import { detectMonorepo } from './monorepo.js'
import type { DetectResult, PackageManager, TestFramework, StateManager } from '../types.js'

export async function detectProject(cwd: string): Promise<DetectResult> {
  const pkgPath = path.join(cwd, 'package.json')
  if (!await fs.pathExists(pkgPath)) {
    throw new Error('No package.json found. Run claude-structure from your project root.')
  }

  const pkg = await fs.readJson(pkgPath)
  const allDeps = {
    ...pkg.dependencies,
    ...pkg.devDependencies,
    ...pkg.peerDependencies,
  }

  const hasDep = (...names: string[]) => names.some(n => n in allDeps)

  const isTypeScript = hasDep('typescript') || await fs.pathExists(path.join(cwd, 'tsconfig.json'))
  const isMonorepo = await detectMonorepo(cwd, pkg)
  const framework = await detectFramework(cwd, allDeps)

  const testFramework: TestFramework =
    hasDep('vitest') ? 'vitest' :
    hasDep('jest', '@jest/core') ? 'jest' :
    hasDep('playwright', '@playwright/test') ? 'playwright' :
    hasDep('cypress') ? 'cypress' : 'none'

  const stateManager: StateManager =
    hasDep('jotai') ? 'jotai' :
    hasDep('zustand') ? 'zustand' :
    hasDep('@reduxjs/toolkit', 'redux') ? 'redux' :
    hasDep('recoil') ? 'recoil' : 'none'

  const packageManager: PackageManager = await detectPackageManager(cwd)
  const srcDir = await fs.pathExists(path.join(cwd, 'src')) ? 'src' :
                 await fs.pathExists(path.join(cwd, 'app')) ? 'app' : '.'

  return {
    framework,
    packageManager,
    isTypeScript,
    isMonorepo,
    testFramework,
    stateManager,
    hasGraphQL: hasDep('graphql', '@apollo/client', 'urql'),
    hasTailwind: hasDep('tailwindcss'),
    hasEslint: hasDep('eslint'),
    hasPrettier: hasDep('prettier'),
    srcDir,
    projectName: pkg.name ?? path.basename(cwd),
    nodeVersion: process.version,
  }
}

async function detectPackageManager(cwd: string): Promise<PackageManager> {
  if (await fs.pathExists(path.join(cwd, 'bun.lockb'))) return 'bun'
  if (await fs.pathExists(path.join(cwd, 'pnpm-lock.yaml'))) return 'pnpm'
  if (await fs.pathExists(path.join(cwd, 'yarn.lock'))) return 'yarn'
  return 'npm'
}
