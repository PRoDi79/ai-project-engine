/**
 * Paket içindeki belgelerin tek kaynağı: kural dosyaları, şablonlar ve
 * bunların sistem istemine/skill kataloğuna nasıl dönüştürüleceği.
 *
 * @module ai-project-engine/core/manifest
 */

import { RULE_DOCUMENTS, TEMPLATE_DOCUMENTS } from './documents.js'

/**
 * Yapılandırma anahtarı → kural belgesi anahtarı eşlemesi.
 * `config.js` içindeki boolean anahtarlarının sırası korunur.
 * @type {ReadonlyArray<{ configKey: string, ruleKey: string }>}
 */
export const RULE_SWITCHES = [
  { configKey: 'master', ruleKey: 'master' },
  { configKey: 'safety', ruleKey: 'safety' },
  { configKey: 'development', ruleKey: 'development' },
  { configKey: 'research', ruleKey: 'research' },
  { configKey: 'modelAdapters', ruleKey: 'modelAdapters' },
]

/** MODEL-ADAPTERS belgesindeki görev paketlerinin okunabilir adları. */
export const TASK_PACKAGE_LABELS = {
  auto: 'Otomatik (göreve göre seçilir)',
  development: 'Yazılım geliştirme',
  research: 'Teknik araştırma',
  devops: 'Sunucu / DevOps',
  continuation: 'Mevcut projede devam',
}

/**
 * Bir görev paketinin içerdiği belgeler. Kaynak: MODEL-ADAPTERS.md
 * "Önerilen görev paketleri" bölümü.
 * @type {Readonly<Record<string, readonly string[]>>}
 */
export const TASK_PACKAGE_MEMBERS = {
  development: ['master', 'safety', 'development', 'modelAdapters'],
  research: ['master', 'research', 'modelAdapters'],
  devops: ['master', 'safety', 'research', 'development', 'modelAdapters'],
  continuation: ['master', 'development', 'modelAdapters'],
}

/**
 * Bu derlemede yapılandırmanın seçtiği kural belgelerini döndürür.
 * `taskPackage` "auto" değilse, görev paketinin üyeleriyle kesişim alınır;
 * böylece kullanıcı bir belgeyi kapattığında görev paketi onu geri getirmez.
 * @param {import('../config.js').EngineConfig} config - doğrulanmış yapılandırma.
 * @returns {Array<{ key: string, file: string, title: string, summary: string }>} seçili belgeler.
 */
export function selectedRules(config) {
  const members = config.taskPackage === 'auto' ? undefined : TASK_PACKAGE_MEMBERS[config.taskPackage]
  const selected = []
  for (const { configKey, ruleKey } of RULE_SWITCHES) {
    if (!config[configKey]) continue
    if (members !== undefined && !members.includes(ruleKey)) continue
    const document = RULE_DOCUMENTS[ruleKey]
    selected.push({ key: ruleKey, ...document })
  }
  return selected
}

/**
 * Kayıtlı şablon yeteneklerinin tanımları (skill adı + paket dosyası).
 * Adlar `^[a-z0-9]+(?:-[a-z0-9]+)*$` kuralına uyar.
 * @type {ReadonlyArray<{ name: string, key: string, file: string, title: string, description: string, whenToUse: string }>}
 */
export const TEMPLATE_SKILLS = [
  {
    name: 'ai-project-engine-proje-tanimi',
    key: 'project',
    ...TEMPLATE_DOCUMENTS.project,
  },
  {
    name: 'ai-project-engine-proje-durumu',
    key: 'projectState',
    ...TEMPLATE_DOCUMENTS.projectState,
  },
]

/** Sistem istemine eklenen kural başlığının bölüm adı. */
export const STANCE_SECTION = 'ai-project-engine:stance'

/** Kural bölümlerinin ad öneki; bölüm adı `<önek>:<belge anahtarı>` olur. */
export const RULE_SECTION_PREFIX = 'ai-project-engine:rule'
