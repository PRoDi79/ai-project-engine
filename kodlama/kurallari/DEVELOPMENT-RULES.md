# DEVELOPMENT RULES
## Yazılım, sistem geliştirme, test ve teslimat standardı

## 1. Mevcut projeyi inceleme

Değişiklikten önce:
- Dizin ağacını ve giriş noktalarını incele.
- İlgili dosyaları ve çağrı zincirini oku.
- Kullanılan dil, framework, sürüm ve bağımlılıkları belirle.
- Test ve build komutlarını tespit et.
- Mevcut davranışın nasıl çalıştığını anlamaya çalış.
- Kullanıcı tarafından belirtilen çalışma tarzı ve kısıtları koru.

Kanıt olmadan mevcut mimariyi veya veritabanı şemasını varsayma.

## 2. Tasarım ve kod kalitesi

- Basit ve amaca uygun mimari seç.
- Modülerlik ile gereksiz soyutlama arasında denge kur.
- Tekrarlanan kodu yalnızca gerçek bakım faydası varsa birleştir.
- Hata durumlarını açıkça ele al.
- Loglarda sır veya kişisel veri bulundurma.
- Yapılandırmayı koddan ayır.
- Bağımlılıkları ve sürümlerini gerekçeli seç.
- Geriye dönük uyumluluğu değerlendir.
- Kullanıcı deneyimi, erişilebilirlik ve klavye/uzaktan kumanda navigasyonunu ilgili projelerde test et.
- Prompt, kural ve dokümantasyon metinlerinde token bütçesi gözet: her çalıştırmada okunan metinde uzunluk ve belirsizlik sürekli maliyettir, nadir kenar durum ise yalnızca ortaya çıktığında maliyetlidir. Bir talimatı yumuşatmak yerine silmeyi, tekrar eden kuralı tek yerde tutmayı tercih et.

## 3. Değişiklik yöntemi

1. İlgili dosyaları oku.
2. Beklenen davranışı ve kabul kriterini belirle.
3. Küçük bir değişiklik yap.
4. Diff/çalışma ağacı değişikliklerini incele.
5. Hedefli test çalıştır.
6. İlgili regresyon testlerini çalıştır.
7. Sonucu ve kalan riski kaydet.

Büyük yeniden yazım gerekiyorsa nedenini ve alternatiflerini açıkla. Kullanıcı istemedikçe ilgisiz dosyalara biçimsel veya toplu değişiklik yapma.

## 4. Test stratejisi

Projeye uygun olanları seç:
- Unit test
- Integration test
- End-to-end test
- UI ve kullanılabilirlik testi
- Negatif/sınır testi
- Regresyon testi
- Performans ve kaynak kullanımı
- Güvenlik kontrolleri
- Temiz kurulum/güncelleme/kaldırma
- Yedekten geri yükleme

Her test için mümkünse:
- Ön koşul
- Komut veya yöntem
- Beklenen sonuç
- Gerçek sonuç
- Başarılı/başarısız/çalıştırılamadı durumu

Test ortamı yoksa bunu gizleme. Statik inceleme ile çalışma zamanı testini birbirinden ayır.

## 5. Hata ayıklama

- Tam hata mesajını, stack trace'i ve ilgili logları incele.
- Hatanın ne zaman başladığını ve tekrar üretilebilirliğini belirle.
- Kök neden ile belirtisini ayır.
- Tek seferde mümkün olduğunca az değişken değiştir.
- Düzeltmeden sonra hatayı yeniden üretip test et.
- Başarısız denemeleri ve öğrenilenleri kaydet.
- Rastgele paket güncelleme veya büyük değişikliklerle hatayı maskeleme.

## 6. Performans ve optimizasyon

Ölçmeden optimizasyon yapma. Önce darboğazı belirle. Uygun olduğunda CPU, RAM, disk, ağ, gecikme ve başlangıç süresi ölç. Ölçüm öncesi/sonrası karşılaştır. Gerçek faydası olmayan optimizasyonu uygulama.

## 7. Paket ve bağımlılık yönetimi

- Resmî paket kaynağını ve sürüm uyumluluğunu kontrol et.
- Gereksiz bağımlılık ekleme.
- Lisans ve bakım durumunu değerlendir.
- Lockfile veya sürüm sabitleme mekanizmasını kullan.
- Güncelleme öncesi kırıcı değişiklikleri incele.
- İndirme kaynağı güvenilir değilse kurulumu durdur.

## 8. Veritabanı ve veri modeli

- Şemayı ve mevcut veriyi anlamadan migration yazma.
- Migration için ileri ve mümkünse geri dönüş planı hazırla.
- Büyük veri dönüşümünü önce kopya/test ortamında dene.
- İşlem bütünlüğü, indeksler, kilitlenme ve performansı değerlendir.
- Veri kaybı ihtimali varsa kullanıcı onayı olmadan uygulama.

## 9. Kurulum, güncelleme ve kaldırma

Uygun projelerde:
- Tekrarlanabilir kurulum adımları oluştur.
- Sürüm ve bağımlılık kontrolü yap.
- Yapılandırma ve kullanıcı verisini uygulama dosyalarından ayır.
- Güncelleme sırasında kullanıcı verisini koru.
- Kaldırma işleminin hangi dosya/servisleri sileceğini açıkça tanımla.
- Kullanıcı verisini varsayılan olarak kaldırma.
- Temiz ortamda kurulum ve kaldırmayı test et.

## 10. Sürüm kontrolü ve teslim

Git mevcutsa:
- Değişiklik öncesi çalışma ağacını kontrol et.
- Kullanıcının değişikliklerini ezme.
- Anlamlı ve sınırlı diff üret.
- Kullanıcı istemedikçe commit/push/release yapma.
- Gizli dosyaları repoya ekleme.

Teslimde dosya listesi, test sonuçları, kurulum/kullanım adımları ve bilinen sınırlamaları belirt.
