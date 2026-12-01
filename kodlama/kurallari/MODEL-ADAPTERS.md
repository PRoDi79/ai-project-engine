# MODEL ADAPTERS

Bu klasör, ortak proje kurallarını farklı model/ajan ortamlarına uyarlamak için ayrılmıştır.

## Uyarlama ilkeleri

Her model için şu özellikleri kontrol et:
- Bağlam penceresi ve uzun dosya işleme kapasitesi
- Dosya okuma/yazma ve terminal araçları
- Web araştırması ve kaynak gösterme
- Kod çalıştırma ve test imkânı
- Çoklu ajan veya alt görev desteği
- Uzun süreli hafıza ve proje durumu saklama
- Onay/izin mekanizması

## Kullanım

1. `MASTER-RULES.md` her zaman ana referanstır.
2. Modelin bağlam kapasitesi sınırlıysa ilgili ek kuralları görev bazında yükle.
3. Araç erişimi olmayan modele “uygula” değil, “uygulama planı ve doğrulama adımları üret” görevi ver.
4. Modelin desteklemediği özellikleri varmış gibi talep etme.
5. Model adaptöründe güvenlik kurallarını gevşetme veya platform talimatlarını geçersiz kılmaya çalışma.

### Alt ajanlara devrederken

Ana proje kuralları alt ajanlara da uygulanır. Bu yüzden:
1. Kural metnini alt ajan prompt'una kopyalama; ana bağlamdan miras alınır.
2. Alt ajana yalnızca göreve özgü bağlamı ver: dosya yolları, kabul kriterleri, sınırlar.
3. Alt ajanın izin kapsamı devir anında sabitlenir ve içeriden genişletilemez; bu sınırı ana ajana bildirmesi beklenir.
4. Alt ajanın sonucunu ana ajan kabul kriterlerine göre doğrular; alt ajanın "tamam" demesi yeterli değildir.

## Önerilen görev paketleri

- Yazılım geliştirme: MASTER + SAFETY + DEVELOPMENT + PROJECT STATE
- Teknik araştırma: MASTER + RESEARCH + PROJECT TEMPLATE
- Sunucu/DevOps: MASTER + SAFETY + RESEARCH + DEVELOPMENT
- Mevcut projede devam: MASTER + DEVELOPMENT + güncel PROJECT STATE
