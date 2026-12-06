/**
 * AI Project Engine — DeepSeek Harness ana (Host) giriş noktası.
 *
 * Eklenti, paketlediği mühendislik kurallarını Harness ajanlarının sistem
 * istemine bölüm olarak ekler; proje şablonlarını çağrılabilir yetenek (skill)
 * olarak kaydeder ve durum sorgulamak için eğik çizgi komutları sunar.
 *
 * Tasarım sınırları:
 * - Hiçbir ağ çağrısı, dosya yazımı veya kabuk komutu yapılmaz.
 * - Platformun güvenlik politikaları ve kullanıcı onay mekanizmaları
 *   değiştirilmez; kurallar onların altında çalışır.
 * - Kural içeriği paketin içinde gömülüdür; çalışma anında dış klasöre
 *   ihtiyaç yoktur.
 *
 * @module ai-project-engine
 */

import { createLogger } from './adapters/harness.js'
import { Config } from './config.js'
import { registerCommands } from './commands/index.js'
import { registerRuleSections } from './core/sections.js'
import { registerTemplateSkills } from './core/skills.js'

/** Eklenti kimliği (Cordis günlükçü ve tanılama adı). */
export const name = 'ai-project-engine'

/** Yapılandırma şeması; Harness `Config` görünümünde düzenlenebilir. */
export { Config }

/**
 * Son uygulama raporu; tanılama ve komutlar için tutulur.
 * @type {{ at: string | undefined, sections: string[], skills: string[], commands: string[], missing: Array<{ file: string, error: string }> }}
 */
const state = {
  at: undefined,
  systemPromptSupported: false,
  sections: [],
  skills: [],
  commands: [],
  missing: [],
}

/**
 * Eklentiyi uygular.
 * @param {object} ctx - Cordis bağlamı.
 * @param {import('./config.js').EngineConfig} config - Cordis'in doğruladığı yapılandırma.
 */
export function apply(ctx, config) {
  const logger = createLogger(ctx, name)
  state.at = new Date().toISOString()
  state.systemPromptSupported = false
  state.sections = []
  state.skills = []
  state.commands = []
  state.missing = []

  if (!config.enabled) {
    logger.info('AI Project Engine kapalı (config.enabled = false); hiçbir kural eklenmedi.')
    return
  }

  const mountSections = scope => {
    const sections = registerRuleSections(scope, config, logger)
    state.sections = sections.registered.map(entry => entry.name)
    state.missing = sections.missing
    state.systemPromptSupported = sections.supported
    if (sections.supported) {
      logger.info(`AI Project Engine kural bölümleri yüklendi: ${state.sections.length} bölüm.`)
    }
  }

  const mountSkills = scope => {
    const skills = registerTemplateSkills(scope, logger)
    state.skills = skills.registered.map(entry => entry.name)
    if (!skills.supported) {
      logger.info('skills servisi bulunamadı; proje şablonları yetenek olarak sunulmadı.')
    } else if (state.skills.length > 0) {
      logger.info(`AI Project Engine yetenekleri yüklendi: ${state.skills.length} yetenek.`)
    }
  }

  const mountCommands = scope => {
    const commands = registerCommands(scope, config, logger)
    state.commands = commands.registered
    if (!commands.supported) {
      logger.info(`komutlar kaydedilmedi: ${commands.reason}`)
    } else if (state.commands.length > 0) {
      logger.info(`AI Project Engine komutları yüklendi: ${state.commands.length} komut.`)
    }
  }

  if (typeof ctx?.inject === 'function') {
    ctx.inject(['systemPrompt'], mountSections)
    if (config.skills) ctx.inject(['skills'], mountSkills)
    if (config.commands) ctx.inject(['commands'], mountCommands)
    return
  }

  mountSections(ctx)
  if (config.skills) mountSkills(ctx)
  if (config.commands) mountCommands(ctx)
}

/**
 * Son uygulama raporunu döndürür (tanılama amaçlı).
 * @returns {typeof state} raporun kopyası.
 */
export function describe() {
  return { ...state, sections: [...state.sections], skills: [...state.skills], commands: [...state.commands], missing: [...state.missing] }
}
