# AI Project Engine

DeepSeek Harness (DSH) ajanlarına **ortak mühendislik kuralları** kazandıran bağımsız eklenti.

AI Project Engine; proje analizi, araştırma, kodlama, test, hata ayıklama, güvenlik ve
proje hafızası için yazılmış kural belgelerini tek bir pakette toplar ve ajanın sistem
istemine ekler. Amaç, farklı oturumlarda ve farklı makinelerde aynı çalışma disiplinini
korumaktır: aynı kanıt etiketleri, aynı kabul kriteri mantığı, aynı risk ve onay sınırları.

> Bu eklenti **kuralları taşır**, kural uydurmaz. Paketlenen belgeler kaynak projedeki
> metinlerin bayt bayt aynı kopyalarıdır.

- Sürüm: **1.1.1**
- Lisans: **MIT** (bkz. [LICENSE](LICENSE))
- İngilizce tanıtım: [README.en.md](README.en.md)

---

## İçindekiler

1. [Ne yapar](#ne-yapar)
2. [Ne yapmaz](#ne-yapmaz)
3. [Gereksinimler](#gereksinimler)
4. [Kurulum](#kurulum)
5. [Yapılandırma](#yapılandırma)
6. [Kullanım](#kullanım)
7. [Paket yapısı](#paket-yapısı)
8. [Test ve doğrulama](#test-ve-doğrulama)
9. [Kaldırma](#kaldırma)
10. [Güncelleme ve geri dönüş](#güncelleme-ve-geri-dönüş)
11. [Bilinen sınırlamalar](#bilinen-sınırlamalar)
12. [Yayınlama durumu](#yayınlama-durumu)

---

## Ne yapar

| Yetenek | Ayrıntı |
|---|---|
| Kural bölümleri | Beş kural belgesini ayrı sistem istemi bölümleri olarak ekler; her biri tek tek açılıp kapatılabilir. |
| Dayanak başlığı | Kuralların platform kurallarının **altında** çalıştığını, çelişkide platformun üstün olduğunu ajanın bağlamına yazar. |
| Proje şablonları | İki şablonu çağrılabilir yetenek (skill) olarak kaydeder: `ai-project-engine-proje-tanimi`, `ai-project-engine-proje-durumu`. |
| Komutlar | Durum, kural listesi ve şablon metni için üç eğik çizgi komutu. |
| Görev paketleri | Görev türüne göre hangi belgelerin yükleneceğini seçer (`auto`, `development`, `research`, `devops`, `continuation`). |
| Sınır denetimi | Bölüm başına karakter sınırı; sınır aşılırsa bölüm **açık bir kesme notuyla** kısaltılır, sessizce kırpılmaz. |

Paketlenen belgeler:

| Belge | İçerik |
|---|---|
| `MASTER-RULES` | Rol ve sınır, kanıt etiketleri, gereksinim dönüşümü, planlama, nihai denetim, rapor yapısı. |
| `SAFETY-RULES` | Yetki sınırı, L1/L2/L3 risk seviyeleri, onay kaydı, veri koruma, komut güvenliği, kimlik bilgileri. |
| `DEVELOPMENT-RULES` | Mevcut projeyi inceleme, değişiklik yöntemi, test stratejisi, bağımlılık, veri göçü, kurulum/kaldırma, sürüm kontrolü. |
| `RESEARCH-RULES` | Ne zaman araştırma yapılır, kaynak önceliği, doğrulama zorunlulukları, araştırma raporu yapısı. |
| `MODEL-ADAPTERS` | Modele göre yetenek denetimi, kural yükleme sırası ve önerilen görev paketleri. |
| `PROJECT-TEMPLATE` | Yeni proje tanımı şablonu (yetenek olarak sunulur). |
| `PROJECT-STATE-TEMPLATE` | Proje hafızası/durum şablonu (yetenek olarak sunulur). |

## Ne yapmaz

- Hiçbir **ağ çağrısı** yapmaz, hiçbir **dosya yazmaz**, hiçbir **kabuk komutu** çalıştırmaz.
- Platformun güvenlik politikasını, onay mekanizmasını veya izin modelini **değiştirmez**;
  bu kuralları gevşetmez, onların yerine geçmez.
- Kuralları **kendiliğinden uygulamaz**: kurallar ajana bağlam olarak verilir, uygulama
  ajanın kendi davranışına ve platformun araçlarına bağlıdır.
- Kullanıcı verisi toplamaz, dışarı göndermez, günlüklemez.
- Başka bir eklentinin kurallarını değiştirmez.

## Gereksinimler

- **DeepSeek Harness** `>=0.2.1-rc.3 <0.3.0` (masaüstü veya web profili, Host tarafı).
- Node.js **>=22.19.0** (Harness ile gelen çalışma zamanı yeterlidir).
- `@deepseek-ai/schemastery` — Harness profilinde zaten bulunur; eklenti onu
  `dependencies` olarak bildirir.

Tarayıcı tarafı bileşeni yoktur; `dsh.client` bildirimi bulunmaz.

## Kurulum

### 1. Doğrudan GitHub üzerinden (önerilen)

- **Harness Eklenti Yöneticisi (Desktop / Web):** **Eklentiler → Paket kur / Install bundle** alanına şu adreslerden birini girin:
  - `https://github.com/PRoDi79/ai-project-engine`
  - `github:PRoDi79/ai-project-engine`
  - veya Release arşivi: `https://github.com/PRoDi79/ai-project-engine/releases/latest/download/ai-project-engine-1.1.1.tgz`
- **Komut satırı (`dsh` CLI):**

  ```powershell
  # Web profili
  dsh plugin --profile web add github:PRoDi79/ai-project-engine

  # Desktop profili (Harness Desktop kapalıyken)
  dsh plugin --profile desktop add github:PRoDi79/ai-project-engine
  ```

### 2. Yerel klasör veya `.tgz` dosyasından

1. Harness içinde **Eklentiler** (Plugin Manager) görünümünü açın.
2. **Paket kur** / **Install bundle** alanına paketin **mutlak** klasör yolunu ya da dağıtım `.tgz` dosyasının tam yolunu yazın.
   Göreli yol kabul edilmez; `file:` veya `link:` öneki kullanılabilir.
3. Onaylayın. Kurulum sonrası profil, eklentiyi paket listesine ekler ve yükler.

### 3. Profil dosyasından

`<profil>/package.json` içindeki `dependencies` ve `dsh.profile.bundles` alanlarına eklenti
adını ekleyip Harness'ı yeniden başlatın. Ayrıntılı adımlar: [docs/INSTALLATION.md](docs/INSTALLATION.md).

Kurulum sonrası doğrulama:

- **Eklentiler** listesinde `AI Project Engine` görünür (başlık ve açıklama Türkçe/İngilizce).
- Yeni bir oturumda `/proje` komutu durum metni döndürür.
- Yeni bir oturumun sistem isteminde `ai-project-engine:rule:*` bölümleri bulunur.

## Yapılandırma

Tüm ayarlar isteğe bağlıdır; hiçbiri verilmezse eklenti tam olarak çalışır. Ayarlar profil
içindeki `cordis.patch.yml` dosyasında yapılır:

```yaml
- id: ai-project-engine
  config:
    taskPackage: development
    sectionOrder: 40
```

| Anahtar | Tür | Varsayılan | Açıklama |
|---|---|---|---|
| `enabled` | boolean | `true` | Eklentiyi tümüyle açar/kapatır. |
| `master` | boolean | `true` | `MASTER-RULES` belgesini ekler. |
| `safety` | boolean | `true` | `SAFETY-RULES` belgesini ekler. |
| `development` | boolean | `true` | `DEVELOPMENT-RULES` belgesini ekler. |
| `research` | boolean | `true` | `RESEARCH-RULES` belgesini ekler. |
| `modelAdapters` | boolean | `true` | `MODEL-ADAPTERS` belgesini ekler. |
| `taskPackage` | `auto` \| `development` \| `research` \| `devops` \| `continuation` | `auto` | Görev paketi; `auto` dışında yalnız paketin belgeleri yüklenir. |
| `stance` | boolean | `true` | Dayanak/öncelik başlık bölümünü ekler. |
| `sectionOrder` | sayı ≥ 0 | `40` | Kural bölümlerinin sistem istemi sırası. |
| `maxSectionChars` | sayı ≥ 0 | `0` | Bölüm başına karakter sınırı; `0` sınırsız. |
| `skills` | boolean | `true` | Şablonları yetenek olarak kaydeder. |
| `commands` | boolean | `true` | Komutları kaydeder. |

`config/default-config.json` bu varsayılanların okunabilir kopyasıdır ve
`test/consistency.mjs` ile şemayla eşleştiği denetlenir. Ayrıntı: [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Kullanım

| Komut | Ne döndürür |
|---|---|
| `/proje` | Sürüm, etkin kural bölümü sayısı, seçili görev paketi. |
| `/proje-kurallari` | Her belgenin etkin/kapalı durumu, boyutu, özeti ve şablon yetenekleri. |
| `/proje-sablonu <ad>` | Şablonun **tam metni**. Adlar: `proje-tanimi`, `proje-durumu`. |

Yetenekler model tarafından da çağrılabilir:

- `ai-project-engine-proje-tanimi` — yeni proje tanımı yazılırken.
- `ai-project-engine-proje-durumu` — proje hafızası/ilerleme kaydı tutulurken.

Kurallar kendiliğinden uygulanmaz; ajanın bunları izlemesi için sistem isteminde
görmesi yeterlidir. Ayrıntılı kullanım senaryoları: [docs/USAGE.md](docs/USAGE.md).

## Paket yapısı

```
AI-Project-Engine/
├── package.json            # DSH bundle bildirimi (dsh.bundle.patch)
├── cordis.patch.yml        # eklentiyi profile bağlayan katman
├── icon.svg                # eklenti simgesi
├── kodlama/
│   ├── kurallari/          # 5 kural belgesi (gömülü, kaynakla bayt bayt aynı)
│   └── sablonlar/          # 2 proje şablonu
├── src/
│   ├── main.js             # Host girişi (apply, Config, name)
│   ├── config.js           # Schemastery şeması
│   ├── core/               # belge okuma, bölüm/skill kaydı, manifest
│   ├── commands/           # /proje, /proje-kurallari, /proje-sablonu
│   └── adapters/           # servis erişimi, günlükçü (eksik servise dayanıklı)
├── config/default-config.json
├── locale/{tr,en}.json     # eklenti başlığı, açıklaması, ayrıntı sayfası
├── docs/                   # kurulum, yapılandırma, kullanım, ayrıntı sayfaları
└── test/consistency.mjs    # tutarlılık denetimleri
```

Kural ve şablon belgeleri **paketin içindedir**; çalışma anında dış bir klasöre
(ör. kaynak proje dizinine) ihtiyaç duyulmaz. Bu yüzden paket başka bir Harness
kurulumuna kopyalandığında aynı içerikle çalışır.

## Test ve doğrulama

```powershell
# Paket tutarlılığı: yapılandırma ↔ şema, sürüm ↔ CHANGELOG, files ↔ disk, belge ↔ kaynak
& $env:DSH_NODE_EXECUTABLE --experimental-strip-types test/consistency.mjs
```

`test/consistency.mjs` şunları denetler:

1. `config/default-config.json` ile Config şeması aynı anahtar ve değerlere sahip mi,
2. `package.json` sürümü ile `CHANGELOG.md` ve `/proje` çıktısı aynı mı,
3. `package.json` → `files` listesindeki her yol diskte var mı,
4. gömülü kural/şablon belgeleri kaynak projedeki dosyalarla bayt bayt aynı mı
   (kaynak yoksa `SKIP` yazar, hata vermez),
5. simge ve yerelleştirme dosyaları makul boyutta mı.

## Kaldırma

1. **Eklentiler** görünümünde `AI Project Engine` satırındaki kaldırma işlemini kullanın;
   ya da profil `package.json` içinden `ai-project-engine` kaydını silip Harness'ı yeniden başlatın.
2. Eklenti disk üzerinde yalnız kendi paket klasörünü kullanır; kaldırma profil içindeki
   paket kaydını ve klasörünü siler.
3. **Kullanıcı verisi silinmez**: eklenti hiçbir kullanıcı dosyası, ayar veya oturum kaydı
   oluşturmadığı için kaldırılacak kullanıcı verisi yoktur. Projelerinizde oluşturduğunuz
   `PROJECT-STATE.md` gibi dosyalar sizin dosyalarınızdır ve **silinmez**.

Ayrıntı: [docs/INSTALLATION.md](docs/INSTALLATION.md#kaldırma).

## Güncelleme ve geri dönüş

- **Güncelleme:** yeni sürümü aynı yolla kurun; yapılandırmanız (`cordis.patch.yml` içindeki
  `config` bloğu) korunur. Sürüm değişikliklerini [CHANGELOG.md](CHANGELOG.md) izler.
- **Geri dönüş:** önceki sürümün `.tgz` paketini yeniden kurun. Yapılandırma anahtarları
  kaldırılmadığı sürece ayarlarınız çalışmaya devam eder. Eklenti hiçbir kalıcı veri
  yazmadığı için geri dönüşte temizlenecek durum yoktur.

## Bilinen sınırlamalar

- Kurallar **bağlam** olarak verilir; modelin bunlara uyması garanti değildir. Uyum, modelin
  kendi davranışına bağlıdır ve bu eklenti uyumu ölçmez/denetlemez.
- Kural belgeleri Türkçedir; eklenti arayüz metinleri Türkçe ve İngilizce tanımlanmıştır.
- Hiçbir üçüncü taraf DSH sürümünde denenmemiştir; doğrulanan sürüm `0.2.2-rc.5`'tir.
- `maxSectionChars` sınırı bölümü **kısaltır**; çok küçük değerler kuralın anlamını bozabilir.
- `taskPackage` seçimi yalnız **hangi belgelerin yükleneceğini** belirler; eklenti görevi
  kendisi sınıflandırmaz (`auto` durumunda seçim ajanın `MODEL-ADAPTERS` kurallarına uymasına bağlıdır).
- Eklenti, komut çıktılarını kendi üretir; Harness'ın komut kaydı API'si değişirse komutlar
  eklenmez ve eklenti kural bölümleriyle çalışmaya devam eder (günlüğe bilgi yazar).

## Yayınlama durumu

- Depo GitHub'da yayındadır: `https://github.com/PRoDi79/ai-project-engine`
- `.github/workflows/package.yml` her push/PR'da tutarlılık testlerini çalıştırıp `.tgz` paketi üretir; `v*` etiketlerinde GitHub Release'e otomatik olarak ekler.
- Doğrudan GitHub deposundan (`github:PRoDi79/ai-project-engine`) veya Release `.tgz` arşivinden kurulabilir.
