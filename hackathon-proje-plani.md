# Proaktif Yangın Önleme ve Ekosistem Koruma Sistemi

Bu proje, atık alanlarındaki risklerin analizinden başlayarak, olası bir yangın anındaki müdahale lojistiğini ve yangın sonrası ekosistemdeki ikincil kirlilikleri simüle eden uçtan uca bir çözüm sunar.

## 🚀 Proje Aşamaları

### 1. Aşama: Risk Analizi ve Erken Uyarı (Kıvılcım Öncesi)
Yangın henüz gerçekleşmeden, riskli bölgeleri tespit etmeye odaklanır.
* **Atık Analizi:** Cam ve metan gazı birikimi olan alanların risk haritalandırılması.
* **Puanlandırma Sistemi:** Sıcaklık, nem ve su verileri kullanılarak dinamik bir risk skoru oluşturulması.
* **Kurumsal Bildirim:** Risk skoru belirli bir eşiği geçtiğinde ilgili kurumlara (belediye, itfaiye) otomatik uyarı gönderilmesi.

### 2. Aşama: Aktif Müdahale ve Lojistik Yönetimi (Yangın Anı)
Yangının çıktığı durumda, söndürme kaynaklarının optimizasyonunu sağlar.
* **Akıllı Yönlendirme:** En yakın su kaynaklarının (barajlar, göletler, depolar) ve doluluk oranlarının tespiti.
* **Hava ve Kara Desteği:** İtfaiye ve hava araçlarının su kaynaklarına en hızlı rota üzerinden yönlendirilmesi.
* **Stratejik Hazırlık:** Bir sonraki aşama için su havzalarına olan mesafelerin ve kritik tampon bölgelerin hesaplanması.

### 3. Aşama: Ekosistem Koruma ve Kirlilik Simülasyonu (Yangın Sonrası)
Yangın sonrası küllerin ve zehirli maddelerin su kaynaklarına karışmasını engellemeyi hedefler.
* **Topografik Analiz:** Dijital Yükseklik Modelleri (DEM) kullanılarak arazi eğiminin tespiti.
* **Akış Simülasyonu:** Yağış tahmini verileriyle, topraktaki zehirli maddelerin ilk yağmurda hangi su havzasına veya baraja akacağının modellenmesi.
* **Önleyici Tedbir:** Kirlilik rotası üzerindeki kritik noktalara bariyer veya temizleme önerilerinin sunulması.

## 🛠 Önerilen Teknoloji Yığını

| Alan | Teknoloji |
| :--- | :--- |
| **Programlama** | react-js|
| **Veri Analizi** | Pandas, Scikit-learn, XGBoost |
| **GIS / Haritalama** | GeoPandas, Rasterio, Leaflet/Mapbox |
| **Veri Kaynakları** | OpenWeatherAPI, NASA POWER|
| **Backend / API** | FastAPI, PostgreSQL + PostGIS |
| **Altyapı** |FastAPI + WebSockets|

## 📊 Beklenen Çıktılar
1.  **Dinamik Risk Haritası:** Şehir bazlı yangın risk bölgeleri.
2.  **Lojistik Panel:** İtfaiye ekipleri için su kaynağı rotasyon sistemi.
3.  **Kirlilik Projeksiyonu:** Yağmur sonrası su kalitesi değişim tahminleri.
