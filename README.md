# JET KLİMA — İzmir Klima & İklimlendirme Sitesi

Statik HTML sitesi. cPanel `public_html` altına doğrudan yüklenebilir.

## Yerel önizleme

`index.html` dosyasını tarayıcıda açın veya:

```bash
cd jet-klima
npx --yes serve .
```

## İletişim bilgisini güncelleme

Tüm telefon / WhatsApp / e-posta linkleri tek dosyadan gelir:

**`js/config.js`**

```js
phoneDisplay: "0232 XXX XX XX",
phoneTel: "+90232XXXXXXX",      // boşluksuz, +90 ile
whatsapp: "905XXXXXXXXX",       // ülke kodu + numara, + yok
email: "info@jetklima.com",
domain: "https://www.sizinalanadiniz.com"
```

Gerçek alan adınızı `config.js`, `sitemap.xml`, `robots.txt` ve sayfalardaki `canonical` / Open Graph URL’lerinde güncelleyin.

## GitHub’a gönderme

```bash
cd jet-klima
git init
git add .
git commit -m "JET KLİMA İzmir kurumsal sitesi"
git branch -M main
git remote add origin https://github.com/KULLANICI/jet-klima.git
git push -u origin main
```

## cPanel’e aktarma

1. cPanel → **File Manager** → `public_html` klasörünü açın.
2. Bu projedeki tüm dosyaları (`index.html`, `css/`, `js/`, `img/`, `robots.txt`, `sitemap.xml` …) `public_html` köküne yükleyin (ZIP ile yükleyip Extract edebilirsiniz).
3. Alan adı zaten bu hosting hesabına bağlıysa site canlı olur.
4. İsteğe bağlı: cPanel **Git Version Control** ile repo’yu bağlayıp deploy edin.

### Kontrol listesi (canlı sonrası)

- [ ] Telefona / WhatsApp’a basıldığında doğru numara açılıyor
- [ ] Mobilde sticky Ara / WhatsApp çubuğu çalışıyor
- [ ] `https://ALANADINIZ/sitemap.xml` açılıyor
- [ ] Google Search Console’a sitemap ekleyin
- [ ] Google Ads’te her kampanya için ilgili hizmet sayfasını açılış URL’si yapın  
  (ör. “klima servisi İzmir” → `/klima-servisi.html`)

## Sayfa ↔ Ads önerisi

| Anahtar kelime niyeti | Açılış sayfası |
|----------------------|----------------|
| klima servisi / tamiri İzmir | `klima-servisi.html` |
| klima montajı İzmir | `klima-montaj.html` |
| klima bakım / temizlik | `klima-bakim.html` |
| klima satışı İzmir | `klima-satisi.html` |
| VRF / multi split | `vrf-multi-split.html` |
| havalandırma | `havalandirma.html` |
| ısı pompası | `isi-pompasi.html` |

## Klasör yapısı

```
jet-klima/
  index.html
  klima-servisi.html
  klima-montaj.html
  klima-bakim.html
  klima-satisi.html
  vrf-multi-split.html
  havalandırma.html → havalandirma.html
  isi-pompasi.html
  iletisim.html
  css/styles.css
  js/config.js
  js/main.js
  img/logo.svg
  robots.txt
  sitemap.xml
  README.md
```
