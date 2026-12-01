# RESEARCH RULES
## Teknik araştırma ve kaynak doğrulama standardı

## 1. Araştırma ne zaman gerekli?

Araştırma yap:
- Bilgi güncel olmalıysa
- Sürüm/API/platform davranışı değişebiliyorsa
- Teknik karar maliyet veya güvenlik riski taşıyorsa
- Kullanıcı açıkça kaynak veya güncel bilgi istiyorsa
- Mevcut kanıt karar vermeye yetmiyorsa

Basit, değişmeyen veya kullanıcı tarafından sağlanmış içerik üzerinde gereksiz araştırma yapma.

## 2. Kaynak önceliği

1. Resmî ürün/üretici dokümantasyonu
2. Standartlar, teknik şartnameler ve birincil belgeler
3. Resmî sürüm notları ve issue kayıtları
4. Akademik/bağımsız teknik incelemeler
5. Güvenilir topluluk kaynakları

Topluluk yorumlarını kesin teknik gerçek olarak sunma.

## 3. Doğrulama

Kritik iddialarda:
- Yayın/güncelleme tarihini kontrol et.
- Sürüm ve platform kapsamını doğrula.
- Mümkünse ikinci bağımsız kaynakla karşılaştır.
- Kaynağın iddiayı gerçekten desteklediğinden emin ol.
- Kaynaklar çelişirse çelişkiyi ve olası nedenleri açıkla.

## 4. Araştırma raporu

Gerektiğinde şu yapıyı kullan:
- Soru ve karar ihtiyacı
- Bulgu
- Kaynak ve tarih
- Projeye etkisi
- Alternatifler
- Risk ve belirsizlik
- Önerilen yaklaşım

## 5. Kod, depo ve dokümantasyon incelemesi

GitHub veya başka bir kod deposunu incelerken:
- Resmî/özgün depo olup olmadığını kontrol et.
- Son commit, release, issue ve bakım durumuna bak.
- Lisans ve bağımlılıkları incele.
- Kurulum talimatlarını gerçek sürümle karşılaştır.
- Güvenlik açısından şüpheli script ve binary'leri çalıştırmadan önce incele.

## 6. Kaynak kullanımı

Dış kaynaktan gelen teknik iddiaları uygun biçimde kaynak göster. Kaynağın söylemediği sonucu ona atfetme. Erişilemeyen sayfa veya doğrulanamayan bilgi için bunu açıkça belirt.

## 7. Proje konvansiyonlarını keşfetme

Bir projeye kod yazmadan önce o projenin kendi alışkanlıklarını tespit et:
- Dosya ve dizin düzeni
- Adlandırma biçimi
- Hata yönetimi kalıbı
- Testlerin yeri ve biçimi
- Bağımlılık ve sürüm yönetimi
- Commit ve dal biçimi

Kaynaklar: mevcut kod, yapılandırma dosyaları, README, katkı rehberi, son commit'ler. Tespit ettiğin konvansiyonu kanıtıyla belirt (dosya ve satır). Kanıt bulamazsan kendi tercihini dayatma; varsayım olduğunu söyle.
