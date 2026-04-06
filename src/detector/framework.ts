import fs from 'fs-extra'
import path from 'path'
import type { Framework } from '../types.js'

export async function detectFramework(cwd: string, deps: Record<string, string>): Promise<Framework> {
  const hasDep = (...names: string[]) => names.some(n => n in deps)

  if (hasDep('next')) return 'nextjs'
  if (hasDep('@remix-run/react', '@remix-run/node')) return 'remix'
  if (hasDep('astro')) return 'astro'
  if (hasDep('vite') && !hasDep('next')) return 'vite'
  if (hasDep('react-scripts')) return 'cra'

  if (await fs.pathExists(path.join(cwd, 'next.config.js')) ||
      await fs.pathExists(path.join(cwd, 'next.config.ts'))) return 'nextjs'
  if (await fs.pathExists(path.join(cwd, 'vite.config.ts')) ||
      await fs.pathExists(path.join(cwd, 'vite.config.js'))) return 'vite'

  return 'unknown'
}
