/**
 * Proje şablonlarının çağrılabilir yetenek (skill) olarak kaydı.
 *
 * Şablonlar sistem istemine sürekli olarak eklenmez; yalnız ihtiyaç anında
 * çağrılır. Böylece istem bağlamı şişmez ve şablon içeriği tam olarak gelir.
 *
 * @module ai-project-engine/core/skills
 */

import { optional } from '../adapters/harness.js'
import { readDocument } from './documents.js'
import { TEMPLATE_SKILLS } from './manifest.js'

/**
 * Şablonları `ctx.skills` servisine kaydeder.
 * Servis yoksa (ör. yalnız istem tarafı kurulumu) sessizce atlanır ve çağıran
 * tarafından raporlanır.
 * @param {object} ctx - Cordis bağlamı.
 * @param {{ warn: (message: string) => void }} logger - eklenti günlükçüsü.
 * @returns {{ supported: boolean, registered: Array<{ name: string, file: string, docs: number }>, skipped: Array<{ name: string, reason: string }> }}
 *   kayıt sonucu.
 */
export function registerTemplateSkills(ctx, logger) {
  const skills = optional(ctx, 'skills')
  if (skills === undefined || skills === null) {
    return { supported: false, registered: [], skipped: [] }
  }

  const registered = []
  const skipped = []

  for (const template of TEMPLATE_SKILLS) {
    const content = readDocument(template.file)
    if (content.error !== undefined) {
      skipped.push({ name: template.name, reason: content.error })
      logger.warn(`şablon okunamadı: ${template.file} (${content.error})`)
      continue
    }
    try {
      skills.register({
        name: template.name,
        description: template.description,
        whenToUse: template.whenToUse,
        source: 'bundled',
        content: `<!-- ${template.title} · ${template.file} -->\n\n${content.text}`,
        metadata: {
          'ai-project-engine': {
            template: template.key,
            file: template.file,
          },
        },
      })
      registered.push({ name: template.name, file: template.file, docs: 1 })
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error)
      skipped.push({ name: template.name, reason })
      logger.warn(`şablon yeteneği kaydedilemedi: ${template.name} (${reason})`)
    }
  }

  return { supported: true, registered, skipped }
}
