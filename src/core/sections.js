/**
 * Kural belgelerinin sistem istemine bölüm olarak eklenmesi.
 *
 * Her belge ayrı bir `PromptSection` olarak kaydedilir; böylece:
 * - bölümler tek tek açılıp kapatılabilir,
 * - kesme (kırpma) belge bazında ve açıkça işaretlenerek yapılır,
 * - başka bir eklenti aynı adı kullanırsa çakışma yükleme anında görülür.
 *
 * Metinde `{{...}}` dizisi geçebileceği için bölümler `interpolate: false` ile
 * kaydedilir; aksi durumda Harness istem değişkeni çözümlemesi hata verir.
 *
 * @module ai-project-engine/core/sections
 */

import { optional } from '../adapters/harness.js'
import { readDocument } from './documents.js'
import { RULE_SECTION_PREFIX, selectedRules } from './manifest.js'

/**
 * Bir metni `limit` karaktere indirger; kesildiğinde sonuna, tam metnin hangi
 * dosyada olduğunu söyleyen açık bir not ekler.
 * @param {string} text - kural metni.
 * @param {number} limit - üst sınır; 0 ise sınırsız.
 * @param {string} file - tam metnin paket içindeki yolu (notta gösterilir).
 * @returns {string} sınır içindeki metin.
 */
export function clampText(text, limit, file) {
  if (!limit || text.length <= limit) return text
  const full = `[... AI Project Engine: bölüm \`maxSectionChars\` nedeniyle kesildi; tam metin: ${file}]`
  const marker = `\n\n${full}`
  if (marker.length >= limit) return full.slice(0, limit)
  return `${text.slice(0, limit - marker.length).trimEnd()}${marker}`
}

/**
 * Kuralların dayanağını ve sınırını açıklayan kısa başlık metni.
 * Kaynak: MASTER-RULES §1 (yetki sınırı) ve SAFETY-RULES §1.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @param {readonly string[]} titles - etkin belgelerin adları.
 * @returns {string} başlık metni.
 */
export function stanceText(config, titles) {
  const lines = [
    '# AI Project Engine — paylaşılan mühendislik kuralları',
    '',
    'Bu bölümler, AI Project Engine eklentisinin paketlediği ortak çalışma kurallarıdır.',
    'Kurallar, Harness platformunun kendi sistem yönergelerinin, güvenlik politikalarının ve kullanıcı onay mekanizmalarının YERİNE geçmez; onların altında ve onlarla birlikte uygulanır.',
    'Kurallarla platform kuralları çelişirse platform kuralları üstündür ve çelişki kullanıcıya bildirilir.',
    'Kurallarda adı geçen araç, yetenek veya izinler bu oturumda gerçekten yoksa, varmış gibi davranılmaz; eksik yetenek açıkça söylenir.',
    `Etkin kural belgeleri: ${titles.join(', ')}.`,
  ]
  if (config.taskPackage !== 'auto') {
    lines.push(`Seçili görev paketi: ${config.taskPackage}. Bu paketin belgeleri yüklendi.`)
  }
  return lines.join('\n')
}

/**
 * Yapılandırmanın seçtiği kural belgelerini sistem istemine bölüm olarak kaydeder.
 * @param {object} ctx - Cordis bağlamı.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @param {{ warn: (message: string) => void }} logger - eklenti günlükçüsü.
 * @returns {{ registered: Array<{ name: string, order: number, file: string, title: string, chars: number }>, missing: Array<{ file: string, error: string }> }}
 *   kaydedilen ve okunamayan belgeler.
 */
export function registerRuleSections(ctx, config, logger) {
  const registered = []
  const missing = []
  const systemPrompt = optional(ctx, 'systemPrompt')

  if (systemPrompt === undefined) {
    logger.warn('systemPrompt servisi bulunamadı; kural bölümleri eklenmedi.')
    return { registered, missing, stanceOrder: undefined, supported: false }
  }

  for (const document of selectedRules(config)) {
    const content = readDocument(document.file)
    if (content.error !== undefined) {
      missing.push({ file: document.file, error: content.error })
      logger.warn(`kural belgesi okunamadı: ${document.file} (${content.error})`)
      continue
    }
    const body = clampText(content.text, config.maxSectionChars, document.file)
    const name = `${RULE_SECTION_PREFIX}:${document.key}`
    try {
      systemPrompt.section({
        name,
        order: config.sectionOrder,
        text: `<!-- ${document.title} · ${document.file} -->\n\n${body}`,
        interpolate: false,
      })
    } catch (error) {
      missing.push({ file: document.file, error: error instanceof Error ? error.message : String(error) })
      logger.warn(`kural bölümü eklenemedi: ${name}`)
      continue
    }
    registered.push({ name, order: config.sectionOrder, file: document.file, title: document.title, chars: body.length })
  }

  const stanceOrder = config.sectionOrder - 1
  let stanceRegistered = false
  if (config.stance && registered.length > 0) {
    try {
      systemPrompt.section({
        name: 'ai-project-engine:stance',
        order: stanceOrder,
        text: stanceText(config, registered.map(entry => entry.title)),
        interpolate: false,
      })
      stanceRegistered = true
    } catch (error) {
      logger.warn(`başlık bölümü eklenemedi (${error instanceof Error ? error.message : String(error)})`)
    }
  }

  return { registered, missing, stanceOrder: stanceRegistered ? stanceOrder : undefined, supported: true }
}
