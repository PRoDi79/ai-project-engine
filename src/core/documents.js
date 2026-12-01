/**
 * Gömülü kural ve şablon belgelerinin diskten okunması.
 *
 * Belgeler eklenti paketinin içinde (`kodlama/`) taşınır. Çalışma anında
 * kullanıcının kendi bilgisayarındaki herhangi bir kaynak klasöre ihtiyaç
 * duyulmaz; bu yüzden eklenti başka bir Harness kurulumuna kopyalandığında da
 * aynı içerikle çalışır.
 *
 * @module ai-project-engine/core/documents
 */

import { readFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Eklenti paketinin kök klasörü (`src/core/` iki seviye yukarısı). */
export const PACKAGE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

/**
 * Kural belgeleri. Anahtarlar yapılandırmada ve görev paketlerinde kullanılır.
 * @type {Readonly<Record<string, { file: string, title: string, summary: string }>>}
 */
export const RULE_DOCUMENTS = {
  master: {
    file: 'kodlama/kurallari/MASTER-RULES.md',
    title: 'Ana kurallar (MASTER-RULES)',
    summary: 'Rol, sınır, kanıt etiketi, gereksinim dönüşümü, planlama ve nihai denetim kuralları.',
  },
  safety: {
    file: 'kodlama/kurallari/SAFETY-RULES.md',
    title: 'Güvenlik kuralları (SAFETY-RULES)',
    summary: 'Yetki sınırı, risk seviyeleri, veri koruma, komut güvenliği ve onay kaydı kuralları.',
  },
  development: {
    file: 'kodlama/kurallari/DEVELOPMENT-RULES.md',
    title: 'Geliştirme kuralları (DEVELOPMENT-RULES)',
    summary: 'Mevcut projeyi inceleme, değişiklik yöntemi, test stratejisi, kurulum/kaldırma ve teslim kuralları.',
  },
  research: {
    file: 'kodlama/kurallari/RESEARCH-RULES.md',
    title: 'Araştırma kuralları (RESEARCH-RULES)',
    summary: 'Kaynak önceliği, doğrulama zorunlulukları ve araştırma raporu yapısı.',
  },
  modelAdapters: {
    file: 'kodlama/kurallari/MODEL-ADAPTERS.md',
    title: 'Model uyarlamaları (MODEL-ADAPTERS)',
    summary: 'Modele göre yetenek denetimi, kural yükleme sırası ve görev paketleri.',
  },
}

/**
 * Şablon belgeleri. Modele doğrudan sistem istemi olarak değil, çağrılabilir
 * yetenek (skill) olarak sunulur.
 * @type {Readonly<Record<string, { file: string, title: string, description: string, whenToUse: string }>>}
 */
export const TEMPLATE_DOCUMENTS = {
  project: {
    file: 'kodlama/sablonlar/PROJECT-TEMPLATE.md',
    title: 'Proje başlatma şablonu',
    description: 'Yeni bir projeyi kaynak kurallara uygun biçimde tanımlamak için proje tanım şablonu.',
    whenToUse: 'Yeni proje tanımı, kapsamı veya kabul kriterleri yazılacağı zaman kullan.',
  },
  projectState: {
    file: 'kodlama/sablonlar/PROJECT-STATE-TEMPLATE.md',
    title: 'Proje durumu şablonu',
    description: 'Proje hafızasını (PROJECT-STATE) tutmak ve devam eden işi kaydetmek için durum şablonu.',
    whenToUse: 'İlerleme kaydı, devam talimatı veya proje hafızası oluşturulacağı zaman kullan.',
  },
}

/** Okunan belgelerin süreç içi önbelleği: yol → sonuç. */
const cache = new Map()

/**
 * Bir belgeyi paket köküne göre okur. Dosya yoksa veya okunamazsa hata
 * fırlatmaz; sonucu `error` alanıyla döndürür ki eklenti yüklenmeye devam
 * etsin.
 * @param {string} file - Paket köküne göre `/` ayraçlı dosya yolu.
 * @returns {{ text: string, bytes: number, error?: string }}
 */
export function readDocument(file) {
  const cached = cache.get(file)
  if (cached !== undefined) return cached
  let result
  try {
    const text = readFileSync(join(PACKAGE_ROOT, ...file.split('/')), 'utf8').replace(/^\uFEFF/u, '')
    result = { text, bytes: Buffer.byteLength(text, 'utf8') }
  } catch (error) {
    result = { text: '', bytes: 0, error: error instanceof Error ? error.message : String(error) }
  }
  cache.set(file, result)
  return result
}

/**
 * Denetim çıktısı için paket köküne göre göreli yol.
 * @param {string} file - Paket köküne göre dosya yolu.
 * @returns {string} `/` ayraçlı göreli yol.
 */
export function relativePath(file) {
  return relative(PACKAGE_ROOT, join(PACKAGE_ROOT, ...file.split('/'))).replace(/\\/gu, '/')
}
