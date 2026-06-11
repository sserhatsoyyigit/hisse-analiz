# 📊 BIST Hisse Analiz Uygulaması

Python ile yazılmış, BIST (Borsa İstanbul) hisseleri için teknik analiz yapan kapsamlı bir uygulama.

## 🎯 Özellikler

✅ **Hisse Fiyat Verisi** - BIST hisselerinin gerçek zamanlı fiyat verileri
✅ **Hareketli Ortalamalar (MA)** - 20 ve 50 günlük hareketli ortalamalar
✅ **RSI Göstergesi** - Relative Strength Index (Aşırı alındı/satıldı tespiti)
✅ **MACD Göstergesi** - Moving Average Convergence Divergence (Trend analizi)
✅ **Grafikler** - Profesyonel görselleştirme
✅ **Analiz Raporu** - Sonuçları metin dosyasına kaydetme

## 📋 Teknik Göstergeler Açıklaması

### Moving Average (MA)
- **MA20**: Son 20 günün kapanış fiyatlarının ortalaması
- **MA50**: Son 50 günün kapanış fiyatlarının ortalaması
- **Yorum**: Fiyat MA20'nin üstündeyse yükseliş, altındaysa düşüş sinyali

### RSI (Relative Strength Index)
- **Değer Aralığı**: 0-100
- **Aşırı Satıldı**: < 30 (🟢 Satın alma sinyali)
- **Aşırı Alındı**: > 70 (🔴 Satma sinyali)
- **Nötr**: 30-70 arası

### MACD (Moving Average Convergence Divergence)
- **MACD Hattı**: 12 ve 26 günlük EMA'nın farkı
- **Signal Hattı**: MACD'nin 9 günlük EMA'sı
- **Histogram**: MACD ve Signal arasındaki fark
- **Sinyal**: MACD > Signal ise satın alma, MACD < Signal ise satma

## 🚀 Kurulum

### 1. Gerekli Paketleri Yükle
```bash
pip install -r requirements.txt
```

### 2. Uygulamayı Çalıştır
```bash
python hisse_analiz.py
```

## 💻 Kullanım

Uygulamayı çalıştırdığınızda şu adımları izleyin:

```
1. Hisse kodunu girin (ör: ASELS.IS, THYAO.IS, KCHOL.IS)
2. Uygulama verileri indirecek
3. Teknik göstergeler hesaplanacak
4. Son bilgiler ekranda gösterilecek
5. Grafik çizmek istiyor musunuz? (e/h)
6. Analiz özetini kaydetmek istiyor musunuz? (e/h)
```

## 📊 Popüler BIST Hisseleri

| Kod | Şirket | Sektor |
|-----|--------|--------|
| ASELS.IS | Aselsan | Savunma |
| THYAO.IS | Turkish Airlines | Havacılık |
| KCHOL.IS | Koç Holding | Holding |
| AKBNK.IS | Akbank | Bankacılık |
| GARAN.IS | Garanti | Bankacılık |
| SISE.IS | Şişe cam | İmalat |
| TOASO.IS | Tofaş | Otomotiv |
| ARCLK.IS | Arçelik | Beyaz Eşya |

## 📈 Çıktılar

Uygulama şu dosyaları oluşturur:

### Grafik Dosyası
```
ASELS.IS_analiz_20240115_143022.png
```
3 panel grafik:
- Kapanış fiyatı + Hareketli ortalamalar
- RSI göstergesi
- MACD göstergesi

### Analiz Özeti
```
ASELS.IS_ozet_20240115_143022.txt
```
Tüm analiz sonuçlarının metin dosyası

## ⚠️ ÖNEMLI UYARILAR

### ⛔ Bu Uygulama:
- **YATIRıM TAVSIYESI VERMEz**
- Kişisel finansal kararlarınıza temel oluşmamalıdır
- Yalnızca eğitim ve bilgi amaçlıdır

### ✅ Yapmanız Gereken:
1. Kendi araştırmanızı yapın
2. Finansal danışmanla konuşun
3. Risk toleransınızı değerlendirin
4. Yalnızca kaybetmeyi göze alabileceğiniz parayla yatırım yapın

## 🔧 Teknik Detaylar

### Kullanılan Kütüphaneler
- **yfinance**: Yahoo Finance'den veri indirme
- **pandas**: Veri işleme
- **numpy**: Matematiksel işlemler
- **matplotlib**: Grafik çizimi
- **ta**: Teknik analiz göstergeleri

### Veri Kaynağı
Yahoo Finance API (BIST hisseleri)

### Zaman Dilimi
Varsayılan olarak son 1 yıl (365 gün) verisi kullanılır

## 📝 Örnek Kullanım

```python
from hisse_analiz import HisseAnaliz

# Hisse analiz nesnesi oluştur
analiz = HisseAnaliz("ASELS.IS", gun=365)

# Veri indir
analiz.veri_indir()

# Teknik göstergeler hesapla
analiz.teknik_gostergeler_hesapla()

# Son bilgileri göster
analiz.son_bilgiler()

# Grafik çiz
analiz.grafik_ciz("asels_analiz.png")

# Özet kaydet
analiz.analiz_ozetini_kaydet("asels_ozet.txt")
```

## 🐛 Sorun Giderme

### "Veri bulunamadı" hatası
- Hisse kodunun doğru olduğundan emin olun (ör: ASELS.IS)
- İnternet bağlantısını kontrol edin
- Yahoo Finance'in erişilebilir olduğundan emin olun

### Grafik gösterilmiyor
- matplotlib'i yeniden yükleyin: `pip install --upgrade matplotlib`
- Backend ayarlarını kontrol edin

## 📞 İletişim & Katkı

Hata bulduysanız veya önerileriniz varsa lütfen issue açın.

## 📄 Lisans

Bu proje eğitim amaçlıdır ve **olduğu gibi** sunulur.

---

**Son Güncelleme**: 2024
**Python Versiyonu**: 3.8+
