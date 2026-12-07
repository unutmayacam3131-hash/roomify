# ROOMIFY iOS PWA — başlangıç sürümü

Bu proje, iPhone Safari'de açılıp Ana Ekrana eklenebilecek mobil öncelikli ROOMIFY arayüzüdür.

## Şu anda çalışanlar
- Mobil uyumlu ana sayfa ve alt navigasyon
- Fotoğraf seçme / iPhone'da kamera ile çekme (`capture="environment"`)
- Dosya türü ve 12 MB boyut kontrolü
- Fotoğraf kayıtlarını tarayıcının localStorage alanında tutma (fotoğraf önizlemesi geçici object URL'dir; kalıcı dosya depolaması değildir)
- Örnek GLB modellerini `<model-viewer>` ile 3D inceleme
- Model paylaşım menüsü / bağlantı kopyalama
- USDZ adresi tanımlı modele AR Quick Look başlatma altyapısı
- PWA manifest ve temel service worker

## Henüz tamamlanmamış / dış servis gerektirenler
- Fotoğraftan gerçek AI 3D üretimi: bağlı değil. Sahte üretim yapılmaz.
- Kalıcı kullanıcı hesabı ve bulut depolama: Supabase yapılandırması gerekli.
- Kullanıcılar arası gerçek paylaşım: backend ve herkese açık model URL'leri gerekli.
- GLB → USDZ dönüştürme: sunucu tarafı dönüştürme servisi gerekli.
- Örnek modellerin çevrimdışı kullanımı: GLB dosyaları şu an uzaktaki demo adreslerinden yüklenir.
- AR Quick Look gerçek iPhone cihazında ayrıca test edilmelidir.

## Bilgisayarda çalıştırma
Node.js 20 veya üstünü kur:
```bash
npm install
npm run dev
```
Terminalde verilen yerel adresi aç.

## iPhone'da çalıştırma
iPhone Safari, bilgisayardaki `localhost` adresine erişemez. Uygulamayı HTTPS destekleyen bir hosta yayınla (ör. GitHub Pages uygun yapılandırma ile, Netlify veya Vercel).

1. Projeyi GitHub'a yükle.
2. Netlify veya Vercel ile projeyi yayınla. Build komutu `npm run build`, çıktı klasörü `dist`.
3. Yayınlanan HTTPS adresini iPhone'da Safari ile aç.
4. Paylaş düğmesi → Ana Ekrana Ekle.
5. Ana ekrandaki Roomify simgesinden başlat.

## iOS notları
- PWA kurulumunu Safari üzerinden yap.
- AR Quick Look için geçerli, erişilebilir HTTPS `.usdz` dosyası gerekir.
- iOS Safari'de `rel="ar"` bağlantısı ile Quick Look açılır; tüm modellerin otomatik USDZ dönüşümü yapılmaz.
- Kamera ve fotoğraf seçimi için HTTPS gerekir.
- Service worker yalnızca aynı origin'deki uygulama kabuğunu önbelleğe alır; uzaktaki 3D dosyalarının çevrimdışı olacağını garanti etmez.

## Sonraki teknik aşama
Supabase projesi oluşturulup `.env` değerleri sağlandığında Authentication, Storage, RLS ve paylaşım backend'i bağlanabilir. AI 3D üretimi için ücretsiz ve sürekli kullanılabilir GPU servisi varsayılmamıştır; uygun model/çalıştırma ortamı ayrıca kurulmalıdır.
