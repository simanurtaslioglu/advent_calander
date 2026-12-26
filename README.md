<div align="center">

<img src="assets/lancome-kis-satosu-banner.svg" alt="Lancôme Kış Şatosu — 25 günlük güzellik sürprizi" width="100%">

# ❄️ Lancôme Kış Şatosu

### 25 günlük interaktif güzellik sürprizi

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-Design-8aa9d6?style=for-the-badge" alt="Responsive design">
</p>

**Kış atmosferinde tasarlanmış, 25 çekmeceli dijital bir güzellik takvimi.**
Şatonun kapılarını aç, günlerin çekmecelerini keşfet ve ürünlerini kendi koleksiyon rafında biriktir.

</div>

---

## ✨ Proje Hakkında

**Lancôme Kış Şatosu**, klasik yılbaşı geri sayım takvimini web deneyimine dönüştüren bir konsept çalışmasıdır. Kullanıcı, şato kapılarını açtıktan sonra numaraları karışık yerleştirilmiş 25 çekmeceyi keşfedebilir. Her çekmecede bir güzellik ürünü ve kısa ürün açıklaması bulunur.

> Bu çalışma bağımsız bir konsept / arayüz denemesidir. Lancôme'un resmî web sitesi veya resmî bir Lancôme projesi değildir. Marka ve ürün adları konsept sunumunda kullanılmıştır; çizimler temsili SVG illüstrasyonlarıdır.

## 🎁 Öne Çıkan Özellikler

- 🏰 **Etkileşimli şato kapıları:** Şato kapılarını açıp yeniden kapatma.
- 🗓️ **25 sürpriz çekmecesi:** Karışık sırada konumlandırılmış, farklı şekil ve renklerde kutular.
- 💄 **Ürün kartları:** Her çekmecede ürün çizimi, adı ve açıklaması.
- 🧺 **Koleksiyon rafı:** Açılan ürünleri biriktirme ve tekrar görüntüleme.
- 💾 **Otomatik kayıt:** Açılan çekmeceler ve koleksiyon bilgisi `localStorage` ile tarayıcıda saklanır.
- 🔊 **Ses efektleri:** Harici ses dosyası kullanmadan Web Audio API ile oluşturulan efektler.
- ❄️ **Kar ve ışıltı animasyonları:** Canvas tabanlı görsel efektler.
- ♿ **Hareket azaltma desteği:** `prefers-reduced-motion` tercihi dikkate alınır.
- 📱 **Uyumlu arayüz:** Farklı ekran genişliklerine uyum sağlayan düzen.

## 🖥️ Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| HTML5 | Sayfa yapısı ve erişilebilir arayüz öğeleri |
| CSS3 | Şato görünümü, çekmece animasyonları ve responsive düzen |
| JavaScript (Vanilla) | Etkileşimler, ürün verileri, kayıt ve animasyon mantığı |
| SVG | Ürünlerin temsili vektörel çizimleri |
| Canvas API | Kar ve ışıltı parçacıkları |
| Web Audio API | Tarayıcıda oluşturulan ses efektleri |
| localStorage | Kullanıcı ilerlemesini tarayıcıda saklama |

## 🚀 Nasıl Çalıştırılır?

Projeyi bilgisayarında çalıştırmak için:

1. Depoyu bilgisayarına klonla:

   ```bash
   git clone https://github.com/KULLANICI-ADIN/REPO-ADI.git
   ```

2. Proje klasörüne gir:

   ```bash
   cd REPO-ADI
   ```

3. `index.html` dosyasını tarayıcıda aç.

> İstersen VS Code üzerinde **Live Server** eklentisiyle de çalıştırabilirsin. Projenin mevcut hâli için ayrıca bir paket kurulumu veya sunucu tarafı yapılandırması gerekmez.

## 📂 Proje Dosya Yapısı

```text
lancome-kis-satosu/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   └── lancome-kis-satosu-banner.svg
└── README.md
```

## ⚙️ Özelleştirme

### Ürünleri değiştirme

Ürün bilgileri `script.js` dosyasındaki `URUNLER` dizisinde tutulur. Her ürün şu alanlardan oluşur:

```javascript
[ ürün adı, çizim tipi, renk, açıklama ]
```

Yeni ürün eklerken veya mevcut ürünü değiştirirken bu sırayı koruyabilirsin. Çekmece sayısı ve koleksiyon mantığı 25 ürün üzerinden hazırlanmıştır.

### Tarih kilidini açma

`script.js` dosyasının en üstündeki ayar:

```javascript
const TARIH_KILIDI = false;
```

- `false`: Bütün çekmeceler istenen zamanda açılabilir.
- `true`: Çekmeceler yalnızca Aralık ayında kendi gününde veya sonrasında açılabilir.

### İlerlemeyi sıfırlama

Koleksiyon bilgisi tarayıcının `localStorage` alanında `lancomeKisSatosu` anahtarıyla tutulur. İlerlemeyi sıfırlamak için tarayıcı geliştirici araçlarından bu anahtarı silebilirsin.

## 🎮 Kullanım

1. **Kapıları aç** alanına tıklayarak şatoyu aç.
2. İstediğin numaralı çekmeceye tıkla.
3. Açılan ürün kartındaki bilgileri incele.
4. **Rafa koy** ile kartı kapat; ürün koleksiyon rafında kalır.
5. **Sırayla geri kapat** ile açılmış çekmeceleri ters sırayla kapat.
6. Ses efektlerini açıp kapatmak için ses düğmesini kullan.

---

## 🌟 Geliştirme Fikirleri

- Gerçek ürün fotoğraflarıyla temsili SVG çizimlerini değiştirme.
- Açılma tarihine göre günlük sürpriz sistemi ekleme.
- Koleksiyon ilerlemesini paylaşılabilir hâle getirme.
- Yeni tema ve renk seçenekleri oluşturma.

## 📌 Not

Bu proje portföy ve öğrenme amacıyla hazırlanmış bir ön yüz geliştirme çalışmasıdır. Ürün açıklamaları ve çizimleri temsilidir; resmî ürün tanıtımı veya satış amacı taşımaz.

---

<div align="center">

**Made with ❄️, HTML, CSS & JavaScript**

</div>
**S|Code**
