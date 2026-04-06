export type Framework = 'nextjs' | 'vite' | 'cra' | 'remix' | 'astro' | 'unknown'
export type PackageManager = 'npm' | 'yarn' | 'pnpm' | 'bun'
export type TestFramework = 'vitest' | 'jest' | 'playwright' | 'cypress' | 'none'
export type StateManager = 'jotai' | 'zustand' | 'redux' | 'recoil' | 'none'

export interface DetectResult {
  framework: Framework
  packageManager: PackageManager
  isTypeScript: boolean
  isMonorepo: boolean
  testFramework: TestFramework
  stateManager: StateManager
  hasGraphQL: boolean
  hasTailwind: boolean
  hasEslint: boolean
  hasPrettier: boolean
  srcDir: string          // 'src' | 'app' | '.'
  projectName: string
  nodeVersion: string
}

export interface UserAnswers {
  projectName: string
  teamSize: 'solo' | 'small' | 'large'
  addPreCommitHook: boolean
  addPRDescHook: boolean
}

export interface CliFlags {
  dryRun: boolean
}

export interface TemplateContext extends DetectResult, UserAnswers, CliFlags {}
