import { Eta } from 'eta'
import path from 'path'
import type { TemplateContext } from '../types.js'

const eta = new Eta({ views: path.join(process.cwd(), 'templates') })

export async function renderTemplate(templatePath: string, ctx: TemplateContext): Promise<string> {
  return await eta.renderAsync(templatePath, ctx)
}
