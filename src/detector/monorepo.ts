import fs from 'fs-extra'
import path from 'path'

export async function detectMonorepo(cwd: string, pkg: Record<string, unknown>): Promise<boolean> {
  if (Array.isArray(pkg.workspaces)) return true
  if (await fs.pathExists(path.join(cwd, 'pnpm-workspace.yaml'))) return true
  if (await fs.pathExists(path.join(cwd, 'nx.json'))) return true
  if (await fs.pathExists(path.join(cwd, 'turbo.json'))) return true
  return false
}
