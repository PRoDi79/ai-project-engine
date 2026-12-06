# Kurulum, Güncelleme ve Kaldırma

Bu belge AI Project Engine eklentisinin bir DeepSeek Harness (DSH) profiline nasıl
kurulacağını, güncelleneceğini ve kaldırılacağını adım adım anlatır. Her adım geri
alınabilir; eklenti hiçbir kalıcı kullanıcı verisi yazmaz.

- Eklenti adı: `ai-project-engine`
- Sürüm: `1.1.1`
- Gereken DSH: `>=0.2.1-rc.3 <0.3.0`
- Doğrulandığı sürüm: `0.2.2-rc.5` (masaüstü profili)

---

## 1. Gereksinim denetimi

Kurulumdan önce:

| Denetim | Nasıl |
|---|---|
| DSH sürümü uygun mu? | Harness → Hakkında. `0.2.1-rc.3` ile `0.3.0` arası olmalı. |
| Profil klasörü yazılabilir mi? | Profil yolu genellikle `C:\Users\<kullanıcı>\.dsh\profiles\<profil>`. |
| Paket dosyaları tam mı? | `package.json`, `cordis.patch.yml`, `src/`, `kodlama/` bulunmalı. |
| Yedek gerekiyor mu? | Yalnız `package.json` ve `cordis.patch.yml` değişir; yine de kopyasını alın. |

Profildeki iki dosyanın yedeğini almak yeterlidir:

```powershell
Copy-Item "$env:USERPROFILE\.dsh\profiles\desktop\package.json"    "$env:USERPROFILE\Desktop\package.json.bak"
Copy-Item "$env:USERPROFILE\.dsh\profiles\desktop\cordis.patch.yml" "$env:USERPROFILE\Desktop\cordis.patch.yml.bak"
```

## 2. Kurulum — Eklenti yöneticisi veya CLI (önerilen)

### Doğrudan GitHub üzerinden

1. Harness'ta **Eklentiler** görünümünü açın.
2. **Paket kur** / **Install bundle** alanına aşağıdakilerden birini girin:
   - GitHub adresi: `https://github.com/PRoDi79/ai-project-engine`
   - GitHub kısa adı: `github:PRoDi79/ai-project-engine`
   - veya Release arşivi URL'si: `https://github.com/PRoDi79/ai-project-engine/releases/latest/download/ai-project-engine-1.1.1.tgz`
3. İstenen onayı verin. Harness eklentiyi kurar, profil paket listesine ekler ve yükler.

Komut satırından kurmak için:

```powershell
# Web profili
dsh plugin --profile web add github:PRoDi79/ai-project-engine

# Desktop profili (Harness Desktop tamamen kapalıyken)
dsh plugin --profile desktop add github:PRoDi79/ai-project-engine
```

### Yerel klasör veya `.tgz` dosyasından

1. Harness'ta **Eklentiler** görünümünü açın.
2. **Paket kur** alanına paketin **mutlak** yolunu girin:
   - klasör olarak: `<paket klasörünün tam yolu>`
   - veya dağıtım arşivi olarak: `C:\İndirilenler\ai-project-engine-1.1.1.tgz`
3. İstenen onayı verin.
4. Harness eklentiyi kurar, profil paket listesine ekler ve yükler.

> **Göreli yol kabul edilmez.** `AI-Project-Engine` gibi bir yol hata verir; tam yol yazın.
> `file:` ve `link:` önekleri kabul edilir.

## 3. Kurulum — profil dosyasından (elle)

Eklenti yöneticisi kullanılamıyorsa:

1. Profil klasöründeki `package.json` dosyasını açın.
2. `dependencies` bölümüne eklenti yolunu ekleyin:

   ```json
   "ai-project-engine": "file:C:\\yol\\AI-Project-Engine"
   ```

3. Aynı dosyadaki `dsh.profile.bundles` dizisine adı ekleyin:

   ```json
   "dsh": { "profile": { "bundles": [ "...", "ai-project-engine" ] } }
   ```

4. Profil klasöründe paketleri yeniden kurun (Harness kapalıyken):

   ```powershell
   Set-Location "$env:USERPROFILE\.dsh\profiles\desktop"
   pnpm install
   ```

5. Harness'ı yeniden başlatın.

## 4. Kurulum sonrası doğrulama

Sırayla denetleyin; üçü de geçerse kurulum tamamdır.

1. **Liste:** Eklentiler görünümünde `AI Project Engine` satırı görünür ve açıklaması
   Türkçe/İngilizce gelir.
2. **Komut:** Yeni bir oturumda `/proje` yazın. Beklenen çıktı: sürüm, etkin kural bölümü
   sayısı ve görev paketi.
3. **Bağlam:** Yeni bir oturumda `/proje-kurallari` yazın. Beş belgenin hepsi `[ETKİN]`
   görünmeli, `OKUNAMADI` satırı olmamalı.

Kurulum başarısızsa Harness günlüğünde `ai-project-engine` satırlarını arayın; eklenti
eksik servislerde çökmez, günlüğe bilgi yazar ve kalan yeteneklerle çalışır.

## 5. Güncelleme

1. Yeni sürümü aynı yolla kurun (yönetici veya elle).
2. Profil `cordis.patch.yml` içindeki `config` bloğunuz **korunur**; yeni sürüm yeni bir
   anahtar getirdiyse varsayılanıyla çalışır.
3. Sürüm notlarını [CHANGELOG.md](../CHANGELOG.md) dosyasından okuyun.
4. Güncelleme sonrası 4. bölümdeki üç denetimi tekrar çalıştırın.

## 6. Geri dönüş (rollback)

1. Önceki sürümün `.tgz` paketini (veya klasörünü) yeniden kurun.
2. Harness'ı yeniden başlatın.
3. `/proje` çıktısındaki sürüm numarası beklenen sürüme döndüyse geri dönüş tamamdır.

Eklenti diskte yalnız kendi paket klasörünü kullanır; geri dönüşte temizlenecek ek durum
yoktur. Yapılandırma anahtarları sürümler arasında korunur.

## Kaldırma

1. **Eklentiler** görünümünde `AI Project Engine` satırındaki kaldırma işlemini kullanın.
2. Elle kaldırma için `package.json` içinden `ai-project-engine` satırını `dependencies` ve
   `dsh.profile.bundles` listelerinden silin, sonra profil klasöründe `pnpm install`
   çalıştırıp Harness'ı yeniden başlatın.
3. Silinenler: profildeki paket kaydı ve eklentinin kendi paket klasörü.
4. **Silinmeyenler:** kullanıcı dosyaları. Eklenti hiçbir kullanıcı dosyası, ayar veya oturum
   kaydı oluşturmadığı için kaldırılacak kullanıcı verisi yoktur. Projelerinizde
   AI Project Engine şablonlarıyla oluşturduğunuz `PROJECT-STATE.md` benzeri dosyalar sizin
   dosyalarınızdır ve kaldırma sırasında **silinmez**.
5. Kaldırma sonrası `/proje` komutu kaybolur; bu beklenen davranıştır.

Kaldırma sonrası geri dönüş gerekirse aynı paketi yeniden kurmak yeterlidir.

## 7. Sorun giderme

| Belirti | Olası neden | Çözüm |
|---|---|---|
| Eklenti listede görünmüyor | Profil `bundles` listesine eklenmemiş | 3. bölümdeki adımları izleyin. |
| "already-installed" hatası | Paket adı profilde zaten kayıtlı | Önce kaldırın, sonra kurun. |
| `dsh` sürüm uyarısı | DSH sürümü `engines.dsh` aralığının dışında | DSH'ı güncelleyin veya uyumlu bir sürüm kullanın. |
| `/proje` çalışmıyor | `commands` servisi yok veya `config.commands: false` | Yapılandırmayı denetleyin; kural bölümleri yine çalışır. |
| Kural bölümü boş | Belge dosyası eksik veya okunamıyor | `/proje-kurallari` çıktısındaki `OKUNAMADI` satırına bakın; paketi yeniden kurun. |
| Simge görünmüyor | `icon.svg` paketlenmemiş | `package.json` → `files` içinde `icon.svg` var mı denetleyin. |
