/**
 * Uyarlama katmanı: eklentinin platform yeteneklerine (sistem istemi, komutlar,
 * yetenekler, çalışma klasörü) erişimi tek yerden geçer.
 *
 * Amaç: Harness sürümleri arasında bir servis yoksa eklentinin çökmemesi.
 * Her erişim `optional()` ile korunur; eksik yetenek sonuç nesnesinde
 * `supported: false` olarak raporlanır.
 *
 * @module ai-project-engine/adapters/harness
 */

/**
 * Bir servisi güvenli biçimde okur.
 * @param {object} ctx - Cordis bağlamı.
 * @param {string} name - servis adı.
 * @returns {any | undefined} servis örneği veya `undefined`.
 */
export function optional(ctx, name) {
  try {
    return ctx.get(name) ?? undefined
  } catch {
    return undefined
  }
}

/**
 * Eklenti günlükçüsü: `ctx.logger` varsa onu, yoksa konsolu kullanır.
 * @param {object} ctx - Cordis bağlamı.
 * @param {string} name - günlükçü adı.
 * @returns {{ info: (m: string) => void, warn: (m: string) => void, debug: (m: string) => void }} günlükçü.
 */
export function createLogger(ctx, name) {
  const logger = optional(ctx, 'logger')
  const emit = (level, message) => {
    try {
      if (logger !== undefined && typeof logger[level] === 'function') {
        logger[level](message)
        return
      }
    } catch {
      // Günlükçü hatası eklentiyi düşürmemeli.
    }
    if (level === 'warn') console.warn(`[${name}] ${message}`)
    else if (level === 'info') console.info(`[${name}] ${message}`)
  }
  return {
    info: message => emit('info', message),
    warn: message => emit('warn', message),
    debug: message => emit('debug', message),
  }
}

/**
 * Oturumun çalışma klasörünü okur; proje hafızası yolu için kullanılır.
 * @param {object} ctx - Cordis bağlamı.
 * @param {object | undefined} agent - komutu çağıran ajan.
 * @returns {string | undefined} klasör yolu veya `undefined`.
 */
export function workingDirectoryOf(ctx, agent) {
  const workingDirectory = optional(ctx, 'workingDirectory')
  if (workingDirectory !== undefined && agent !== undefined) {
    try {
      const value = workingDirectory.get(agent)
      if (typeof value === 'string' && value.length > 0) return value
    } catch {
      // Ajan kapsamı çözülemediyse varsayılana düşülür.
    }
  }
  if (workingDirectory !== undefined && typeof workingDirectory.defaultDirectory === 'string') {
    return workingDirectory.defaultDirectory
  }
  return undefined
}

/**
 * Harness çalışma zamanı sürümünü okur (varsa).
 * @param {object} ctx - Cordis bağlamı.
 * @returns {string | undefined} sürüm veya `undefined`.
 */
export function runtimeVersion(ctx) {
  const app = optional(ctx, 'app')
  const version = app?.version ?? app?.dshVersion
  return typeof version === 'string' ? version : undefined
}
