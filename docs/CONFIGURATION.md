# Yapılandırma

AI Project Engine'in tüm ayarları isteğe bağlıdır. Hiçbir ayar verilmezse eklenti tam
olarak çalışır: beş kural belgesi yüklenir, iki şablon yeteneği ve üç komut kaydedilir.

---

## 1. Ayarlar nerede yapılır

Ayarlar, profilin `cordis.patch.yml` dosyasındaki eklenti satırına `config` bloğu
eklenerek yapılır:

```yaml
- id: ai-project-engine
  config:
    taskPackage: development
    sectionOrder: 40
```

- Bilinmeyen bir anahtar veya yanlış tür **yükleme anında reddedilir**; eklenti varsayılanlarla
  yüklenmez, hata Harness günlüğüne yazılır. Bu bilinçli bir tercihtir: sessizce yanlış
  yapılandırmayla çalışmak yerine hata görünür olur.
- Ayarları Harness'ın **Config** görünümünden de düzenleyebilirsiniz; şema oradaki alanları
  açıklamalarıyla birlikte gösterir.
- Değişiklikten sonra eklentiyi yeniden yükleyin (Harness'ı yeniden başlatmak en kesin yoldur).

## 2. Anahtarlar

| Anahtar | Tür | Varsayılan | Açıklama |
|---|---|---|---|
| `enabled` | boolean | `true` | Eklentiyi tümüyle açar/kapatır. `false` iken hiçbir bölüm, yetenek veya komut eklenmez. |
| `master` | boolean | `true` | `kodlama/kurallari/MASTER-RULES.md` belgesini sistem istemine ekler. |
| `safety` | boolean | `true` | `SAFETY-RULES.md` belgesini ekler. |
| `development` | boolean | `true` | `DEVELOPMENT-RULES.md` belgesini ekler. |
| `research` | boolean | `true` | `RESEARCH-RULES.md` belgesini ekler. |
| `modelAdapters` | boolean | `true` | `MODEL-ADAPTERS.md` belgesini ekler. |
| `taskPackage` | `auto` \| `development` \| `research` \| `devops` \| `continuation` | `auto` | Görev paketi seçimi. |
| `stance` | boolean | `true` | Dayanak/öncelik başlık bölümünü ekler. |
| `sectionOrder` | tam sayı ≥ 0 | `40` | Kural bölümlerinin sistem istemi sırası. |
| `maxSectionChars` | tam sayı ≥ 0 | `0` | Bölüm başına karakter sınırı; `0` sınırsız. |
| `skills` | boolean | `true` | Proje şablonlarını yetenek olarak kaydeder. |
| `commands` | boolean | `true` | `/proje`, `/proje-kurallari`, `/proje-sablonu` komutlarını kaydeder. |

## 3. Görev paketleri

Görev paketleri kaynak `MODEL-ADAPTERS` belgesindeki "Önerilen görev paketleri"
bölümünden alınmıştır. Paket, **hangi belgelerin yükleneceğini** belirler.

| `taskPackage` | Yüklenen belgeler |
|---|---|
| `auto` | Açık olan tüm belgeler (`master`, `safety`, `development`, `research`, `modelAdapters`). Paketi ajan göreve göre seçer. |
| `development` | `MASTER` + `SAFETY` + `DEVELOPMENT` + `MODEL-ADAPTERS` |
| `research` | `MASTER` + `RESEARCH` + `MODEL-ADAPTERS` |
| `devops` | `MASTER` + `SAFETY` + `RESEARCH` + `DEVELOPMENT` + `MODEL-ADAPTERS` |
| `continuation` | `MASTER` + `DEVELOPMENT` + `MODEL-ADAPTERS` (+ güncel `PROJECT-STATE`) |

**Önemli:** Görev paketi, belge bazlı anahtarlarla **kesişim** alır. Örneğin
`taskPackage: research` ile `safety: false` birlikte verilirse `SAFETY` yüklenmez — paket
kullanıcı kararını geri getirmez. Bu davranış bilinçlidir.

## 4. Sistem istemi sırası

`sectionOrder` (varsayılan `40`) kural bölümlerinin sırasını belirler; başlık bölümü
`sectionOrder - 1` sırasına yerleşir, yani kuralların hemen önüne gelir.

Harness'taki yerleşim çıpası `DEPLOYMENT_PERSONA_PREFIX = 0`, `PLAN_POLICY = 500`
aralığıdır. Varsayılan `40`, kuralları kişilik metninin hemen ardında, planlama ve araç
yönergelerinin önünde tutar. Küçük değer bölümü daha öne, büyük değer daha geriye taşır.

## 5. Bölüm sınırı

`maxSectionChars` her kural bölümü için bir üst sınırdır:

- `0` (varsayılan): sınırsız.
- Sınır aşılırsa metin **açık bir kesme notuyla** kısaltılır:
  `[... AI Project Engine: bölüm `maxSectionChars` nedeniyle kesildi; tam metin: kodlama/kurallari/MASTER-RULES.md]`
- Kesme notu hiçbir zaman sessiz değildir; ajan kuralın tam olmadığını görür.
- Çok küçük değerler (ör. `< 800`) kuralın anlamını bozar; bağlam tasarrufu gerekiyorsa
  bunun yerine belge bazlı anahtarları kapatmak daha iyidir.

## 6. Örnek yapılandırmalar

### Yalnız güvenlik ve geliştirme kuralları

```yaml
- id: ai-project-engine
  config:
    master: true
    safety: true
    development: true
    research: false
    modelAdapters: false
```

### Araştırma görevi için hafif paket

```yaml
- id: ai-project-engine
  config:
    taskPackage: research
```

### Bağlam tasarrufu

```yaml
- id: ai-project-engine
  config:
    modelAdapters: false
    research: false
    maxSectionChars: 6000
```

### Komut ve yetenek kapalı, yalnız kurallar

```yaml
- id: ai-project-engine
  config:
    commands: false
    skills: false
```

### Tümüyle kapatma

```yaml
- id: ai-project-engine
  config:
    enabled: false
```

## 7. Doğrulama

Ayarların doğru okunduğunu iki yolla görün:

1. `/proje-kurallari` — her belgenin `[ETKİN]`/`[KAPALI]` durumu, boyutu ve yapılandırma
   anahtarı listelenir.
2. `/proje` — seçili görev paketi ve etkin bölüm sayısı gösterilir.

`config/default-config.json` dosyası varsayılanların okunabilir kopyasıdır; şemayla
eşleştiği `test/consistency.mjs` ile denetlenir. Varsayılanı değiştirmeden önce bu iki
dosyayı birlikte güncelleyin (`src/config.js` ve `config/default-config.json`), aksi
hâlde tutarlılık testi başarısız olur.
