/**
 * Eklenti yapılandırması (Schemastery şeması).
 *
 * Bu şema Cordis'in yerel yapılandırma hattıdır; Harness'ta `Config` görünümünde
 * düzenlenebilir ve `cordis.patch.yml` içinden geçersiz kılınabilir. Şemanın
 * kökünde `.required()` kullanılmaz: yapılandırma verilmediğinde Cordis tüm
 * varsayılanları uygular.
 *
 * @module ai-project-engine/config
 */

import z from '@deepseek-ai/schemastery'

/** Görev paketi seçenekleri (kaynak: MODEL-ADAPTERS görev paketleri). */
export const TASK_PACKAGES = ['auto', 'development', 'research', 'devops', 'continuation']

/** Eklenti yapılandırma şeması. */
export const Config = z.object({
  enabled: z.boolean().default(true)
    .description('Eklentiyi tümüyle açar veya kapatır. Kapalıyken hiçbir kural, komut veya yetenek eklenmez.'),

  master: z.boolean().default(true)
    .description('MASTER-RULES belgesini sistem istemine ekler (rol, kanıt etiketi, gereksinim dönüşümü, nihai denetim).'),

  safety: z.boolean().default(true)
    .description('SAFETY-RULES belgesini sistem istemine ekler (risk seviyeleri, onay, veri koruma, komut güvenliği).'),

  development: z.boolean().default(true)
    .description('DEVELOPMENT-RULES belgesini sistem istemine ekler (değişiklik yöntemi, test stratejisi, kurulum/kaldırma).'),

  research: z.boolean().default(true)
    .description('RESEARCH-RULES belgesini sistem istemine ekler (kaynak önceliği, doğrulama, araştırma raporu).'),

  modelAdapters: z.boolean().default(true)
    .description('MODEL-ADAPTERS belgesini sistem istemine ekler (modele göre yetenek denetimi ve kural yükleme sırası).'),

  taskPackage: z.union(TASK_PACKAGES.map(value => z.const(value))).default('auto')
    .description('Kullanılacak görev paketi. "auto" seçiliyken paket, göreve göre MODEL-ADAPTERS kurallarıyla ajan tarafından seçilir.'),

  stance: z.boolean().default(true)
    .description('Kuralların kaynağını, önceliğini ve platform kurallarının üstünlüğünü belirten kısa bir başlık ekler.'),

  sectionOrder: z.natural().default(40)
    .description('Kural bölümlerinin sistem istemindeki sırası. Küçük değer, bölümü istemin daha başına taşır.'),

  maxSectionChars: z.natural().default(0)
    .description('Tek bir kural bölümü için üst sınır (karakter). 0 sınırsızdır; sınır aşılırsa bölüm kesilir ve kesildiği açıkça işaretlenir.'),

  skills: z.boolean().default(true)
    .description('Proje şablonlarını çağrılabilir yetenek (skill) olarak kaydeder.'),

  commands: z.boolean().default(true)
    .description('Durum, kural listesi ve şablon komutlarını kaydeder (/proje, /proje-kurallari, /proje-sablonu).'),
})

/** @typedef {import('@deepseek-ai/schemastery').Infer<typeof Config>} EngineConfig */
