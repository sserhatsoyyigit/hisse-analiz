"""
BIST Hisse Analiz Uygulaması - Örnek Kullanımlar
"""

from hisse_analiz import HisseAnaliz

def ornek1_basit_analiz():
    """Basit analiz örneği"""
    print("\n" + "="*60)
    print("ÖRNEK 1: Basit Analiz")
    print("="*60 + "\n")
    
    # Aselsan hissesini analiz et
    analiz = HisseAnaliz("ASELS.IS", gun=365)
    
    # Veri indir
    if analiz.veri_indir():
        # Teknik göstergeler hesapla
        analiz.teknik_gostergeler_hesapla()
        
        # Sonuçları göster
        analiz.son_bilgiler()


def ornek2_grafik_ile_analiz():
    """Grafik çizimi ile analiz"""
    print("\n" + "="*60)
    print("ÖRNEK 2: Grafik ile Analiz")
    print("="*60 + "\n")
    
    # Türk Hava Yolları hissesini analiz et
    analiz = HisseAnaliz("THYAO.IS", gun=365)
    
    if analiz.veri_indir():
        analiz.teknik_gostergeler_hesapla()
        analiz.son_bilgiler()
        
        # Grafik çiz
        analiz.grafik_ciz("thyao_analiz.png")


def ornek3_rapor_olustur():
    """Analiz raporu oluşturma"""
    print("\n" + "="*60)
    print("ÖRNEK 3: Rapor Oluşturma")
    print("="*60 + "\n")
    
    # Koç Holding hissesini analiz et
    analiz = HisseAnaliz("KCHOL.IS", gun=365)
    
    if analiz.veri_indir():
        analiz.teknik_gostergeler_hesapla()
        analiz.son_bilgiler()
        
        # Grafik ve rapor kaydet
        analiz.grafik_ciz("kchol_analiz.png")
        analiz.analiz_ozetini_kaydet("kchol_rapor.txt")


def ornek4_kisa_vadeli_analiz():
    """Kısa vadeli (30 gün) analiz"""
    print("\n" + "="*60)
    print("ÖRNEK 4: Kısa Vadeli Analiz (30 gün)")
    print("="*60 + "\n")
    
    # Akbank hissesi - son 30 günü analiz et
    analiz = HisseAnaliz("AKBNK.IS", gun=30)
    
    if analiz.veri_indir():
        analiz.teknik_gostergeler_hesapla()
        analiz.son_bilgiler()


def ornek5_uzun_vadeli_analiz():
    """Uzun vadeli (2 yıl) analiz"""
    print("\n" + "="*60)
    print("ÖRNEK 5: Uzun Vadeli Analiz (2 yıl)")
    print("="*60 + "\n")
    
    # Garanti hissesi - son 2 yılı analiz et
    analiz = HisseAnaliz("GARAN.IS", gun=730)
    
    if analiz.veri_indir():
        analiz.teknik_gostergeler_hesapla()
        analiz.son_bilgiler()


def ornek6_cesitli_hisseler():
    """Birden fazla hissenin analizi"""
    print("\n" + "="*60)
    print("ÖRNEK 6: Birden Fazla Hissenin Analizi")
    print("="*60 + "\n")
    
    hisseler = ["ASELS.IS", "THYAO.IS", "KCHOL.IS", "AKBNK.IS", "GARAN.IS"]
    
    for hisse in hisseler:
        print(f"\n{'='*60}")
        print(f"Analiz: {hisse}")
        print('='*60)
        
        analiz = HisseAnaliz(hisse, gun=365)
        
        if analiz.veri_indir():
            analiz.teknik_gostergeler_hesapla()
            analiz.son_bilgiler()


def ornek7_veri_tablosunu_goruntule():
    """Ham veri tablosunu görüntüleme"""
    print("\n" + "="*60)
    print("ÖRNEK 7: Ham Veri Tablosunu Görüntüleme")
    print("="*60 + "\n")
    
    analiz = HisseAnaliz("ASELS.IS", gun=30)
    
    if analiz.veri_indir():
        # İlk 10 satırı göster
        print("İlk 10 gün:")
        print(analiz.veri.head(10))
        
        # Son 5 satırı göster
        print("\n\nSon 5 gün:")
        print(analiz.veri.tail(5))
        
        # İstatistikler
        print("\n\nİstatistikler:")
        print(analiz.veri.describe())


def ornek8_fiyat_degisimini_analiz():
    """Fiyat değişim analizi"""
    print("\n" + "="*60)
    print("ÖRNEK 8: Fiyat Değişim Analizi")
    print("="*60 + "\n")
    
    analiz = HisseAnaliz("ASELS.IS", gun=365)
    
    if analiz.veri_indir():
        # Günlük değişim yüzdesini hesapla
        analiz.veri['Gunluk_Degisim_%'] = (
            (analiz.veri['Close'] - analiz.veri['Close'].shift(1)) / 
            analiz.veri['Close'].shift(1) * 100
        )
        
        print(f"Ortalama Günlük Değişim: {analiz.veri['Gunluk_Degisim_%'].mean():.2f}%")
        print(f"Standart Sapma: {analiz.veri['Gunluk_Degisim_%'].std():.2f}%")
        print(f"En Yüksek Günlük Artış: {analiz.veri['Gunluk_Degisim_%'].max():.2f}%")
        print(f"En Yüksek Günlük Düşüş: {analiz.veri['Gunluk_Degisim_%'].min():.2f}%")
        
        # Volatilite
        volatilite = analiz.veri['Gunluk_Degisim_%'].std()
        print(f"\nVolatilite (Oynaklık): {volatilite:.2f}%")


if __name__ == "__main__":
    print("\n" + "🚀 "*30)
    print("BIST HİSSE ANALİZ UYGULAMASI - ÖRNEK KULLANIMLAR")
    print("🚀 "*30)
    
    # Hangi örneği çalıştırmak istediğinizi seçin
    print("\n📋 Mevcut Örnekler:")
    print("1. Basit Analiz")
    print("2. Grafik ile Analiz")
    print("3. Rapor Oluşturma")
    print("4. Kısa Vadeli Analiz (30 gün)")
    print("5. Uzun Vadeli Analiz (2 yıl)")
    print("6. Birden Fazla Hissenin Analizi")
    print("7. Ham Veri Tablosunu Görüntüleme")
    print("8. Fiyat Değişim Analizi")
    print("0. Çık")
    
    secim = input("\nLütfen bir örneği seçin (0-8): ")
    
    if secim == "1":
        ornek1_basit_analiz()
    elif secim == "2":
        ornek2_grafik_ile_analiz()
    elif secim == "3":
        ornek3_rapor_olustur()
    elif secim == "4":
        ornek4_kisa_vadeli_analiz()
    elif secim == "5":
        ornek5_uzun_vadeli_analiz()
    elif secim == "6":
        ornek6_cesitli_hisseler()
    elif secim == "7":
        ornek7_veri_tablosunu_goruntule()
    elif secim == "8":
        ornek8_fiyat_degisimini_analiz()
    else:
        print("Çıkılıyor...")
