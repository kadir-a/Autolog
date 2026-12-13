# AutoLog | Araç gider takibi

**Kadir Ayık · Software Persona · Web Geliştirme ve Yapay Zeka**

Benzin ve LPG kullanan bir araçta hangi yakıta ne kadar ödendiğini görmek için AutoLog'u geliştirdim. Yakıt, bakım ve diğer giderler aynı deftere kaydediliyor. Üstteki grafikler içinde bulunduğumuz ayı ve önceki beş ayı, alttaki liste ise tüm geçmişi gösteriyor.

![AutoLog masaüstü görünümü](ekran.png)

## Kurulum

Node.js 22.12+ veya 24 ve npm yüklü olmalı. Proje klasöründe sırasıyla çalıştırın.

```sh
npm ci
npm run dev
```

Terminalde görünen yerel adresi açın. Testler için `npm test`, yayın dosyalarını üretmek için `npm run build`, çıktıyı kontrol etmek için `npm run preview` kullanın. Netlify derleme komutu `npm run build`, yayın dizini `dist` olarak ayarlanır.

## Kullanım ve veriler

- İlk açılışta görünen 13 kayıt temsili. Alttaki temizleme düğmesi yalnızca değiştirilmemiş örnek kayıtları siler.
- Araç kartındaki kalem simgesiyle araç bilgilerini düzenleyin. Son kilometre, kayıtlardaki en yüksek değerdir.
- Kayıt eklerken işlem adını, tarihini, kilometreyi ve toplam ödemeyi girin. Benzin ve LPG için litre de gerekir.
- Arama ve kategori filtresi yalnızca listeye uygulanır. Kayıtları düzenleyebilir veya onay vererek silebilirsiniz.
- Veriler aynı tarayıcı ve site adresinde localStorage içinde tutulur. Cihazlar arası eşitleme yoktur. Site verileri temizlenirse kayıtlar kaybolur.

## Teknolojiler

React, Vite, JavaScript, HTML, saf CSS, Lucide React simgeleri ve Manrope yazı tipi. Grafiklerde aylık kategori toplamlarını CSS ile çizdim. Harici API gerekmiyor.

## Yapay zekâ desteği

ChatGPT ile tek ekranın düzenini, araç ve gider alanlarını planladım. Formu ve gider hesaplarını oluştururken, örnek kayıtların ayrılmasında ve test senaryolarını yazarken destek aldım. İlk derlemede yazı tipi paketinin içindeki dosya adları uyuşmadı. Paketin dosyalarını kontrol edip doğru CSS girişini kullandım ve yeniden derledim.

Örnek istem: “Benzin ve LPG tutarlarını ayrı göster. Bakım seçilince litre alanını kaldır. Örnek veriler temizlenirken kullanıcının eklediği kayıtlar korunsun. Bunları nasıl test ederiz?”

## Doğrulama

Node testleri yıl geçişini, kuruş hassasiyetini, boş listeyi ve örnek toplamları kontrol eder. Chromium'da ekleme, düzenleme, silme, filtreleme, arama, sayfalama, sıfır tutarın reddi ve yenileme sonrası kayıtların korunması denendi.
