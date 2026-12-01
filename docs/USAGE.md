# Kullanım

AI Project Engine kurulduktan sonra günlük iş akışında nasıl kullanılır: hangi komut ne
döndürür, şablonlar nasıl çağrılır, kurallar ajan davranışını nasıl etkiler.

---

## 1. Kurallar ne zaman devreye girer

Kurallar, eklentinin kaydettiği **sistem istemi bölümleri** aracılığıyla her turda ajana
verilir. Yani:

- Ayrı bir "başlat" komutu yoktur; eklenti yüklüyse kurallar otomatik olarak bağlamdadır.
- Kurallar **bağlamdır**, kilit değildir: ajanın bunları izlemesi modelin davranışına bağlıdır.
- Kurallar platformun güvenlik politikasının ve onay mekanizmasının **altında** çalışır.
  Çelişki olursa platform kuralları üstündür ve eklentinin başlık bölümü bunu ajana söyler.

## 2. Komutlar

### `/proje`

Kısa durum özeti:

```
# AI Project Engine — durum

Sürüm: 1.0.0
Etkin: evet
Sistem istemine eklenen kural bölümü: 5
Görev paketi: auto — Otomatik (göreve göre seçilir)
```

Ne zaman: kurulum doğrulamasında, ayar değişikliğinden sonra, "kurallar gerçekten yüklü mü?"
sorusunda.

### `/proje-kurallari`

Belge bazlı denetim listesi. Her satırda durum, dosya yolu, boyut ve yapılandırma anahtarı
bulunur; ayrıca görev paketi, sıra, sınır ve şablon yetenekleri listelenir.

Ne zaman: bir kuralın neden gelmediğini anlamak istediğinizde, `OKUNAMADI` satırı olup
olmadığını denetlemek istediğinizde.

### `/proje-sablonu <ad>`

Şablonun **tam metnini** döndürür. Geçerli adlar ve kısa yollar:

| Girdi | Şablon |
|---|---|
| `proje-tanimi`, `proje`, `project` | `PROJECT-TEMPLATE` |
| `proje-durumu`, `durum`, `state` | `PROJECT-STATE-TEMPLATE` |

Boş girdi kullanım metnini, bilinmeyen girdi hata metnini döndürür (dosya değişmez).

## 3. Yetenekler (skills)

Yetenekler model tarafından otomatik çağrılabilir veya elle seçilebilir:

| Yetenek | Ne zaman kullanılır |
|---|---|
| `ai-project-engine-proje-tanimi` | Yeni bir proje tanımlanırken: problem, kapsam, kabul kriterleri, teslimat biçimi. |
| `ai-project-engine-proje-durumu` | Proje hafızası tutulurken: tamamlanan/açık işler, kararlar, test kayıtları, sonraki adım. |

Yetenek içeriği şablon belgesinin tamamıdır; ajan şablonu doldurur, eklenti hiçbir dosya
yazmaz. Dosyayı projeye yazmak ajanın (ve sizin onayınızın) işidir.

## 4. Tipik akışlar

### Yeni proje

1. `/proje-sablonu proje-tanimi` ile şablonu görün.
2. Ajan şablonu doldurup proje tanımını üretir (kapsam, kabul kriterleri, riskler).
3. Tanımı projenize yazın; eklenti dosyayı sizin yerinize yazmaz.

### Mevcut projede devam

1. `continuation` görev paketini seçin (`taskPackage: continuation`).
2. `ai-project-engine-proje-durumu` yeteneğini çağırtın.
3. Ajan, güncel `PROJECT-STATE.md` belgesini önce okur; sonra açık işleri ve sonraki somut
   adımı yazar. `MASTER-RULES` bu sırayı zorunlu kılar.

### Teknik araştırma

1. `taskPackage: research` seçin.
2. Ajan araştırmayı `RESEARCH-RULES` kaynak önceliğine göre yapar ve doğrulama adımlarını
   atlamaz.

### Sunucu/DevOps işi

1. `taskPackage: devops` seçin (`SAFETY` + `RESEARCH` + `DEVELOPMENT` birlikte).
2. `SAFETY-RULES` gereği L3 riskli işlemler için onay istenir; eklenti bu onayı kendisi
   vermez veya atlamaz.

## 5. Sık sorulanlar

**Kurallar kendiliğinden uygulanır mı?**
Hayır. Kurallar ajana bağlam olarak verilir; uygulama ajanın davranışına ve Harness'ın araç
izinlerine bağlıdır. Eklenti kural ihlalini engellemez, ölçmez veya raporlamaz.

**Bir kuralı geçici olarak kapatabilir miyim?**
Evet, yapılandırmadan (`research: false` gibi) veya `taskPackage` ile. Bkz.
[CONFIGURATION.md](CONFIGURATION.md).

**Kurallar Türkçe; başka dilde çalışan bir ajanla kullanılabilir mi?**
Kurallar Türkçe metin olarak verilir; ajan Türkçe anlıyorsa uygulanabilir. İngilizce kural
seti bu sürümde yoktur, bu bilinen bir sınırlamadır.

**Eklenti proje dosyalarımı değiştirir mi?**
Hayır. Eklenti yalnız sistem istemi bölümü, yetenek ve komut kaydı yapar; dosya yazmaz,
komut çalıştırmaz, ağa çıkmaz.

**Kural metnini kendim değiştirebilir miyim?**
Paket içindeki `kodlama/kurallari/*.md` dosyaları kaynak projedeki metinlerin birebir
kopyasıdır. Değişiklik yaparsanız bu artık kaynakla aynı olmaz; `test/consistency.mjs`
bunu `FAIL` olarak bildirir. Kaynak kuralları güncellemek istiyorsanız önce kaynak projede
değiştirin, sonra pakete kopyalayın.

**Ayar değişikliği ne zaman etkili olur?**
Eklenti yeniden yüklendiğinde. En kesin yol Harness'ı yeniden başlatmaktır.

## 6. Tanılama

Sorun giderme sırası:

1. `/proje` — eklenti yüklü mü, sürüm ne?
2. `/proje-kurallari` — belgeler okunuyor mu, hangileri kapalı?
3. Harness günlüğü — `ai-project-engine` satırları; eksik servis bildirimleri burada.
4. Yapılandırma — `cordis.patch.yml` içindeki `config` bloğu geçerli mi?
