# AI Project Engine

Aynı mühendislik disiplinini her oturumda, her makinede yeniden kurmak zorunda kalmayın.

AI Project Engine, proje analizi; araştırma; kodlama; test; hata ayıklama; güvenlik ve proje
hafızası için yazılmış kural belgelerini tek bir Harness paketinde toplar ve ajanın sistem
istemine ekler.

## Neden

Bir ajanla çalışırken en çok kaybedilen şey bilgi değil, **disiplindir**:

- kanıt ile tahmin karışır,
- "yapıldı" denilen iş aslında doğrulanmamıştır,
- riskli bir işlem onay alınmadan yapılır,
- ikinci oturumda projenin nerede kaldığı bilinmez.

Bu eklenti, bu dört sorunu kurallara bağlar: kanıt etiketleri, kabul kriteri mantığı,
risk seviyeleri ve onay kaydı, proje hafızası düzeni.

## Ne getirir

**Beş kural belgesi** ayrı sistem istemi bölümleri olarak eklenir; her biri tek tek açılıp
kapatılabilir:

| Belge | Getirdiği disiplin |
|---|---|
| `MASTER-RULES` | Kanıt etiketleri, gereksinim dönüşümü, planlama, nihai denetim |
| `SAFETY-RULES` | L1/L2/L3 risk seviyeleri, açık onay, veri koruma, kimlik bilgileri |
| `DEVELOPMENT-RULES` | Mevcut projeyi inceleme, değişiklik yöntemi, test stratejisi |
| `RESEARCH-RULES` | Kaynak önceliği, doğrulama zorunlulukları, araştırma raporu |
| `MODEL-ADAPTERS` | Modele göre yetenek denetimi, kural yükleme sırası, görev paketleri |

**İki proje şablonu** çağrılabilir yetenek olarak gelir: proje tanımı ve proje durumu.
Şablonlar sistem istemini şişirmez; yalnız ihtiyaç anında çağrılır.

**Üç komut:** `/proje` durum, `/proje-kurallari` kural envanteri, `/proje-sablonu` tam
şablon metni.

## Nasıl çalışır

1. Kurulduğunda eklenti kural belgelerini paketin içinden okur.
2. Her belge ayrı bir sistem istemi bölümü olarak kaydedilir.
3. Kuralların **platform kurallarının altında** çalıştığını söyleyen kısa bir başlık bölümü
   eklenir.
4. Şablonlar yetenek, durum sorguları komut olarak kaydedilir.

Kurallar bağlamdır; kilit değildir. Ajanın bunları izlemesi modele ve platformun araç
izinlerine bağlıdır. Eklenti uyumu ölçmez veya zorlamaz.

## Sınırlar

- Ağ çağrısı yok, dosya yazımı yok, kabuk komutu yok.
- Platformun güvenlik politikası, onay mekanizması veya izin modeli değiştirilmez;
  kurallar onları gevşetmez.
- Kural metinleri Türkçedir.
- Eklenti kendi başına hiçbir proje dosyası oluşturmaz; şablonu doldurup dosyaya yazmak
  ajanın ve sizin işinizdir.

## Kime uygun

- Ajanıyla uzun soluklu proje yürüten ve **nerede kaldığını** kaybetmek istemeyenlere,
- "yapıldı" demeden önce **kanıt** isteyenlere,
- riskli işlemlerde **onay sınırı** arayanlara,
- aynı çalışma disiplinini birden çok makinede ve oturumda korumak isteyenlere.

## Yapılandırma

Tüm ayarlar isteğe bağlıdır. Tek satırla görev paketi seçilebilir:

```yaml
- id: ai-project-engine
  config:
    taskPackage: development
```

Ayrıntılı anahtar listesi ve örnekler için `docs/CONFIGURATION.md` dosyasına bakın.

## Kurulum

Eklentiler görünümünde **Paket kur** alanına paketin mutlak klasör yolunu (veya `.tgz`
dosyasının tam yolunu) yazın. Kurulumdan sonra yeni bir oturumda `/proje` yazarak
doğrulayın.

Kaldırma, profil kaydını ve paket klasörünü siler; **kullanıcı verisi silinmez** — çünkü
eklenti hiçbir kullanıcı verisi oluşturmaz.

## Lisans

MIT.
