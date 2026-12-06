# Değişiklik Kaydı

Bu dosya [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) düzenini izler ve
[semantik sürümleme](https://semver.org/lang/tr/) kullanır.

Sürüm numarası üç yerde birlikte tutulur ve `test/consistency.mjs` ile denetlenir:

1. `package.json` → `version`
2. bu dosyanın en üst sürüm başlığı
3. `/proje` komutunun gösterdiği sürüm (`src/commands/index.js`)

## [1.1.1]

### Değişti

- `src/main.js` Cordis yaşam döngüsü için `ctx.inject(['systemPrompt' | 'skills' | 'commands'], ...)` kullanır; servisler eklentiden sonra başlasa veya HMR ile yeniden yüklense bile bölümler, yetenekler ve komutlar güvenilir biçimde kaydedilir.
- `package.json` → `exports` alanına `./icon`, `./icon.svg` ve `./docs/*.md` eklendi.
- `.github/workflows/package.yml` içindeki `dist` klasörü eksikliğinden kaynaklanan `npm pack` hatası düzeltildi ve `v*` etiketlerinde otomatik GitHub Release `.tgz` yayını eklendi.
- `README.md`, `README.en.md` ve `docs/INSTALLATION.md` doğrudan GitHub üzerinden kurulum adımlarıyla (`github:PRoDi79/ai-project-engine` ve `https://github.com/PRoDi79/ai-project-engine`) güncellendi.

## [1.1.0]

### Eklendi

- `MASTER-RULES` §10: kabul kriterleri için WHEN/THEN biçim zorunluluğu.
- `MASTER-RULES` §9: durma ve sorma gerektiren kırmızı bayrak listesi.
- `DEVELOPMENT-RULES` §2: prompt ve dokümantasyon metinlerinde token bütçesi ilkesi.
- `RESEARCH-RULES` §7: proje konvansiyonlarını keşfetme prosedürü.
- `PROJECT-TEMPLATE` §4: senaryo ve kabul kriteri alanı.
- `MODEL-ADAPTERS`: alt ajanlara devretme kuralları (izin kapsamı, doğrulama).

### Değişti

- `test/consistency.mjs` kural belgelerini artık `test/digests.json` içindeki
  onaylanmış SHA-256 özetleriyle karşılaştırır. Kişisel mutlak yol bağımlılığı
  kaldırıldı; denetim her ortamda çalışır ve zayıflatılmadı.
- Yerel kaynak klasör karşılaştırması `AI_PROJECT_ENGINE_SOURCE` ortam değişkenine
  bağlı isteğe bağlı ek denetim olarak korundu.
- `docs/INSTALLATION.md` örneğindeki kişisel mutlak yol yer tutucuyla değiştirildi.

## [1.0.0]

İlk sürüm.

### Eklendi

- Paket içinde gömülü beş kural belgesi: `MASTER-RULES`, `SAFETY-RULES`,
  `DEVELOPMENT-RULES`, `RESEARCH-RULES`, `MODEL-ADAPTERS`.
- İki proje şablonu: `PROJECT-TEMPLATE`, `PROJECT-STATE-TEMPLATE`.
- Kuralların Harness sistem istemine ayrı bölümler olarak eklenmesi
  (`systemPrompt.section`, `interpolate: false`).
- Kuralların dayanağını ve platform kurallarının üstünlüğünü belirten başlık
  bölümü (`ai-project-engine:stance`).
- Şablonların çağrılabilir yetenek olarak kaydı:
  `ai-project-engine-proje-tanimi`, `ai-project-engine-proje-durumu`.
- Üç eğik çizgi komutu: `/proje`, `/proje-kurallari`, `/proje-sablonu`.
- `Config` şeması: belge bazlı açma/kapama, görev paketi seçimi, sistem istemi
  sırası, bölüm başına karakter sınırı, yetenek ve komut anahtarları.
- Türkçe ve İngilizce tanıtım dosyaları, ayrıntı sayfası belgeleri, SVG simge.
- `test/consistency.mjs` ile yapılandırma/sürüm/dosya/içerik tutarlılık denetimi.
- GitHub Actions iş akışı: paket doğrulama ve sürüm paketi üretimi.

### Notlar

- Eklenti çalışma anında hiçbir ağ çağrısı yapmaz, dosya yazmaz ve kabuk komutu
  çalıştırmaz. Yalnız sistem istemi, yetenek ve komut kaydı yapar.
- Kurallar Harness platformunun güvenlik politikalarının ve onay mekanizmasının
  yerine geçmez; onların altında çalışır.
