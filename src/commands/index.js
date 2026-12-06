/**
 * Eklentinin getirdiği eğik çizgi komutları.
 *
 * Komutlar modele gönderilmez; doğrudan ajan bağlamında çalışır ve metin
 * döndürür. Hiçbir kural, dosya veya oturum verisi değiştirilmez.
 *
 * @module ai-project-engine/commands
 */

import { optional } from '../adapters/harness.js'
import { RULE_DOCUMENTS, readDocument } from '../core/documents.js'
import {
  RULE_SWITCHES, TASK_PACKAGE_LABELS, TASK_PACKAGE_MEMBERS, TEMPLATE_SKILLS, selectedRules,
} from '../core/manifest.js'

/** Komut adları: `^[a-z][a-z0-9_-]*$` kuralına uyar. */
export const COMMANDS = {
  status: 'proje',
  rules: 'proje-kurallari',
  template: 'proje-sablonu',
}

/** `/proje-sablonu` için kısa ad eşlemesi. */
const TEMPLATE_ALIASES = {
  proje: 'project',
  'proje-tanimi': 'project',
  project: 'project',
  durum: 'projectState',
  'proje-durumu': 'projectState',
  state: 'projectState',
}

/**
 * Kural listesi metnini üretir.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @returns {string} liste metni.
 */
function rulesReport(config) {
  const enabledKeys = new Set(selectedRules(config).map(entry => entry.key))
  const lines = ['# AI Project Engine — kural durumu', '']

  for (const { configKey, ruleKey } of RULE_SWITCHES) {
    const document = RULE_DOCUMENTS[ruleKey]
    const content = readDocument(document.file)
    const state = enabledKeys.has(ruleKey) ? 'ETKİN' : 'KAPALI'
    const size = content.error === undefined ? `${content.bytes} bayt` : `OKUNAMADI: ${content.error}`
    lines.push(`- [${state}] ${document.title} — ${document.file} (${size}; yapılandırma anahtarı: ${configKey})`)
    lines.push(`  ${document.summary}`)
  }

  lines.push('')
  lines.push(`Görev paketi: ${config.taskPackage} — ${TASK_PACKAGE_LABELS[config.taskPackage]}`)
  if (config.taskPackage !== 'auto') {
    lines.push(`Bu paketin belgeleri: ${TASK_PACKAGE_MEMBERS[config.taskPackage].join(', ')}`)
  }
  lines.push(`Sistem istemi sırası: ${config.sectionOrder}; bölüm sınırı: ${config.maxSectionChars === 0 ? 'sınırsız' : `${config.maxSectionChars} karakter`}`)
  lines.push(`Başlık bölümü: ${config.stance ? 'açık' : 'kapalı'}; yetenekler: ${config.skills ? 'açık' : 'kapalı'}`)
  lines.push('')
  lines.push('Şablon yetenekleri:')
  for (const template of TEMPLATE_SKILLS) {
    lines.push(`- ${template.name} — ${template.description}`)
  }
  return lines.join('\n')
}

/**
 * Durum metnini üretir.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @returns {string} durum metni.
 */
function statusReport(config) {
  const enabled = selectedRules(config)
  return [
    '# AI Project Engine — durum',
    '',
    'Sürüm: 1.1.1',
    `Etkin: ${config.enabled ? 'evet' : 'hayır'}`,
    `Sistem istemine eklenen kural bölümü: ${enabled.length}`,
    `Görev paketi: ${config.taskPackage} — ${TASK_PACKAGE_LABELS[config.taskPackage]}`,
    '',
    'Bu eklenti yalnız kural ve şablon sağlar; kendi başına hiçbir dosyayı değiştirmez, komut çalıştırmaz ve ağa çıkmaz.',
    '"/proje-kurallari" etkin kural listesini, "/proje-sablonu <ad>" bir şablonun tam metnini gösterir.',
  ].join('\n')
}

/**
 * Şablon metnini üretir.
 * @param {string} rawInput - komutun ardından yazılan metin.
 * @returns {{ kind: 'success', text: string } | { kind: 'error', text: string }} komut sonucu.
 */
function templateReport(rawInput) {
  const requested = rawInput.trim().toLowerCase()
  if (requested === '') {
    const names = TEMPLATE_SKILLS.map(template => template.key)
    return {
      kind: 'success',
      text: `Kullanım: /${COMMANDS.template} <şablon>\n\nŞablonlar:\n${names.map(name => `- ${name}`).join('\n')}`,
    }
  }
  const key = TEMPLATE_ALIASES[requested] ?? requested
  const template = TEMPLATE_SKILLS.find(entry => entry.key === key)
  if (template === undefined) {
    return {
      kind: 'error',
      text: `Bilinmeyen şablon: ${rawInput.trim()}\nGeçerli şablonlar: ${TEMPLATE_SKILLS.map(entry => entry.key).join(', ')}`,
    }
  }
  const content = readDocument(template.file)
  if (content.error !== undefined) {
    return { kind: 'error', text: `Şablon okunamadı: ${template.file} (${content.error})` }
  }
  return { kind: 'success', text: `# ${template.title}\n\n${content.text}` }
}

/**
 * Komutları `ctx.commands` servisine kaydeder.
 * @param {object} ctx - Cordis bağlamı.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @param {{ warn: (message: string) => void }} logger - eklenti günlükçüsü.
 * @returns {{ supported: boolean, registered: string[], reason?: string }} kayıt sonucu.
 */
export function registerCommands(ctx, config, logger) {
  const commands = optional(ctx, 'commands')
  if (commands === undefined) {
    return { supported: false, registered: [], reason: 'commands servisi bu çalışma zamanında yok' }
  }

  const registered = []
  const definitions = [
    {
      name: COMMANDS.status,
      description: 'AI Project Engine durumunu ve etkin kural bölümü sayısını gösterir.',
      handler: () => ({ kind: 'success', text: statusReport(config) }),
    },
    {
      name: COMMANDS.rules,
      description: 'Etkin ve kapalı kural belgelerini, görev paketini ve şablon yeteneklerini listeler.',
      handler: () => ({ kind: 'success', text: rulesReport(config) }),
    },
    {
      name: COMMANDS.template,
      description: 'Paketteki bir şablonun tam metnini gösterir (proje-tanimi, proje-durumu).',
      input: { hint: 'proje-tanimi | proje-durumu' },
      handler: invocation => templateReport(typeof invocation?.rawInput === 'string' ? invocation.rawInput : ''),
    },
  ]

  for (const definition of definitions) {
    try {
      commands.register({ ...definition, recordInput: false })
      registered.push(definition.name)
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error)
      logger.warn(`komut kaydedilemedi: ${definition.name} (${reason})`)
    }
  }

  return { supported: true, registered }
}
