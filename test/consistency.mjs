/**
 * Paket tutarlılık denetimleri:
 * 1. `config/default-config.json` ile Config şemasının varsayılanları aynı mı?
 * 2. `package.json` sürümü `CHANGELOG.md` ve `src/` içindeki sürümle uyumlu mu?
 * 3. `package.json` içindeki `files` listesindeki her yol diskte var mı?
 * 4. Gömülü kural belgeleri kaynakla bayt bayt aynı mı (kaynak hâlâ duruyorsa)?
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
// Kaynak kural klasörü isteğe bağlıdır. Dışa açık bir depoda bulunmaz; bu durumda
// karşılaştırma SKIP olur ve denetim sessizleşmez. Tanımlıysa bayt-bayt eşitlik aranır.
const source = process.env.AI_PROJECT_ENGINE_SOURCE ?? ''
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const { Config } = await import(pathToFileURL(join(root, 'src/config.js')).href)

let failures = 0
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} · ${label}${detail ? ` — ${detail}` : ''}`)
  if (!ok) failures += 1
}

// 1) varsayılan yapılandırma
const declared = JSON.parse(readFileSync(join(root, 'config/default-config.json'), 'utf8'))
delete declared.$comment
const defaults = Config['~standard'].validate(undefined).value
const sameKeys = JSON.stringify(Object.keys(declared).sort()) === JSON.stringify(Object.keys(defaults).sort())
check('default-config.json anahtar kümesi şemayla aynı', sameKeys)
const mismatches = Object.keys(defaults).filter(key => declared[key] !== defaults[key])
check('default-config.json değerleri şemayla aynı', mismatches.length === 0, mismatches.join(', '))

// 2) sürüm tutarlılığı
const changelog = readFileSync(join(root, 'CHANGELOG.md'), 'utf8')
check('CHANGELOG en üst sürümü package.json ile aynı', changelog.includes(`## [${manifest.version}]`), manifest.version)
const commands = readFileSync(join(root, 'src/commands/index.js'), 'utf8')
check('komut çıktısındaki sürüm package.json ile aynı', commands.includes(`Sürüm: ${manifest.version}`), manifest.version)
const installation = readFileSync(join(root, 'docs/INSTALLATION.md'), 'utf8')
check('kurulum belgesindeki sürüm package.json ile aynı', installation.includes(`\`${manifest.version}\``), manifest.version)

// 3) files listesi
for (const entry of manifest.files) {
  check(`files: ${entry}`, existsSync(join(root, entry)))
}

// 4) kural belgeleri onaylanmış içerikle aynı mı
// `test/digests.json` her gömülü kural/şablon belgesinin onaylanmış SHA-256 özetini taşır.
// Bu, kişisel bir yol olmadan bayt-bayt kimlik denetimi sağlar ve her ortamda çalışır.
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex').toUpperCase()
const approved = JSON.parse(readFileSync(join(root, 'test/digests.json'), 'utf8'))
for (const [packaged, expected] of Object.entries(approved.documents)) {
  const actual = digest(join(root, packaged))
  check(
    `onaylanmış içerik: ${packaged}`,
    actual === expected,
    actual === expected ? actual.slice(0, 12) : `${actual.slice(0, 12)} ≠ ${expected.slice(0, 12)}`,
  )
}

// 4b) isteğe bağlı: yerel kaynak klasörle karşılaştırma (AI_PROJECT_ENGINE_SOURCE tanımlıysa)
if (source) {
  const pairs = {
    'kodlama/kurallari/MASTER-RULES.md': 'MASTER-RULES.md',
    'kodlama/kurallari/SAFETY-RULES.md': 'SAFETY-RULES.md',
    'kodlama/kurallari/DEVELOPMENT-RULES.md': 'DEVELOPMENT-RULES.md',
    'kodlama/kurallari/RESEARCH-RULES.md': 'RESEARCH-RULES.md',
    'kodlama/kurallari/MODEL-ADAPTERS.md': 'MODEL-ADAPTERS/README.md',
    'kodlama/sablonlar/PROJECT-TEMPLATE.md': 'PROJECT-TEMPLATE.md',
    'kodlama/sablonlar/PROJECT-STATE-TEMPLATE.md': 'PROJECT-STATE-TEMPLATE.md',
  }
  for (const [packaged, original] of Object.entries(pairs)) {
    const sourcePath = join(source, original)
    if (!existsSync(sourcePath)) {
      console.log(`SKIP · kaynak yok: ${sourcePath}`)
      continue
    }
    check(`kaynakla aynı: ${packaged}`, digest(join(root, packaged)) === digest(sourcePath))
  }
}

// 5) ek dosya boyutları
for (const file of ['icon.svg', 'locale/tr.json', 'locale/en.json']) {
  const size = statSync(join(root, file)).size
  check(`${file} boyutu makul (${size} bayt)`, size > 0 && size < 262144)
}

console.log(failures === 0 ? '\nTÜM DENETİMLER GEÇTİ' : `\n${failures} DENETİM BAŞARISIZ`)
process.exitCode = failures === 0 ? 0 : 1
