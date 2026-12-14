/**
 * Rehberlik Servisi - YKS Çalışma Programı Sayfası Betiği
 * İnteraktif Program Sihirbazı, 50/10 Odak Saati & UI Kontrolleri
 */

// Müfredat ve Şablon Veritabanı
const RS_TEMPLATES = {
  sayisal: {
    temel: [
      { day: "Pazartesi", lessons: [{ name: "TYT Matematik", topic: "Temel Kavramlar & Sayı Basamakları", q: 60, time: "2 Blok" }, { name: "TYT Türkçe", topic: "Sözcükte ve Cümlede Anlam", q: 40, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "TYT Matematik", topic: "Bölünebilme & Asal Çarpanlar", q: 50, time: "2 Blok" }, { name: "TYT Fizik", topic: "Fizik Bilimine Giriş & Madde-Özkütle", q: 40, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Matematik", topic: "Rasyonel Sayılar & Basit Eşitsizlik", q: 50, time: "2 Blok" }, { name: "TYT Kimya", topic: "Kimya Disiplinleri & Atom Modelleri", q: 40, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "TYT Matematik", topic: "Mutlak Değer & Üslü İfadeler", q: 50, time: "2 Blok" }, { name: "TYT Biyoloji", topic: "Canlıların Ortak Özellikleri & İnorganik Maddeler", q: 40, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "TYT Türkçe", topic: "Ses Bilgisi & Yazım Kuralları", q: 50, time: "2 Blok" }, { name: "TYT Fizik", topic: "Kuvvet, Hareket ve Newton Yasaları", q: 40, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT GENEL DENEME", topic: "Gerçek Sınav Saatiyle Süreli Prova (165 dk)", q: 120, time: "3 Blok" }, { name: "DENEME ANALİZİ", topic: "Yanlış Soru Analizi & Eksik Haritası", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE & TELAFİ", topic: "Hafta İçi Çözülemeyen Yanlışların Çözümü", q: 40, time: "2 Blok" }, { name: "MENTAL DİNLENME", topic: "Zihinsel Yenilenme & Serbest Zaman (Tükenmişlik Önleme)", q: 0, time: "Ödül" }] }
    ],
    orta: [
      { day: "Pazartesi", lessons: [{ name: "AYT Matematik", topic: "Fonksiyonlar & Polinomlar Derinleşme", q: 70, time: "3 Blok" }, { name: "AYT Fizik", topic: "Vektörler, Bağıl Hareket & Tork-Denge", q: 50, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Matematik", topic: "İkinci Dereceden Denklemler & Eşitsizlikler", q: 60, time: "3 Blok" }, { name: "AYT Kimya", topic: "Modern Atom Teorisi & Periyodik Özellikler", q: 50, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Branş Maratonu", topic: "1 Türkçe + 1 Matematik Branş Denemesi", q: 80, time: "3 Blok" }, { name: "AYT Biyoloji", topic: "Sinir Sistemi & İmpuls İletimi", q: 50, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "AYT Matematik", topic: "Trigonometri: Birim Çember & Esas Ölçü", q: 70, time: "3 Blok" }, { name: "AYT Fizik", topic: "Kuvvet ve Hareket (Atışlar & İş-Güç-Enerji)", q: 50, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "AYT Kimya", topic: "Gaz Yasaları & Gaz Karışımları", q: 60, time: "2 Blok" }, { name: "AYT Biyoloji", topic: "Endokrin Sistem & Duyu Organları", q: 50, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT GENEL DENEME", topic: "Tam Kapsamlı Süreli Deneme", q: 120, time: "165 dk" }, { name: "DETAYLI ANALİZ", topic: "Hata Defteri Doldurma & Çözüm İnceleme", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Haftalık Boş ve Yanlış Soruların Tekrarı", q: 50, time: "2 Blok" }, { name: "SERBEST ZAMAN", topic: "Akşam Molası ve Yeni Hafta Planı", q: 0, time: "Ödül" }] }
    ],
    ileri: [
      { day: "Pazartesi", lessons: [{ name: "AYT Matematik", topic: "Limit, Türev ve İntegral İleri Soru Tipleri", q: 80, time: "3 Blok" }, { name: "AYT Fizik", topic: "Elektrik ve Manyetizma İleri Analiz", q: 60, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Matematik", topic: "Trigonometri & Diziler Apotemi/Orijinal", q: 70, time: "3 Blok" }, { name: "AYT Kimya", topic: "Kimyasal Denge & Sulu Çözeltilerde Asit-Baz", q: 60, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "AYT Biyoloji", topic: "Genden Proteine & Fotosentez-Solunum", q: 70, time: "2 Blok" }, { name: "AYT Fizik", topic: "Düzgün Çembersel Hareket & Harmonik Hareket", q: 60, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "TYT Branş Maratonu", topic: "1 Türkçe + 1 Mat + 1 Fen Branş Denemesi", q: 100, time: "3 Blok" }, { name: "AYT Kimya", topic: "Elektrokimya & Organik Kimya Giriş", q: 60, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "AYT Matematik", topic: "40 Soruluk Tam AYT Branş Denemesi", q: 40, time: "80 dk" }, { name: "Eksik Taraması", topic: "Fen ve Matematik Nokta Atışı Tekrar", q: 50, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT + AYT DENEME", topic: "Tam Maraton Gerçek Sınav Simülasyonu", q: 200, time: "300 dk" }, { name: "DERİN ANALİZ", topic: "Tüm Boş ve Yanlışların Çözümünün Öğrenilmesi", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "ÖSYM Çıkmış Sorular & Telafi Blokları", q: 50, time: "2 Blok" }, { name: "MENTAL DİNLENME", topic: "Motivasyon ve Sosyal Dinlenme", q: 0, time: "Ödül" }] }
    ]
  },
  esitagirlik: {
    temel: [
      { day: "Pazartesi", lessons: [{ name: "TYT Matematik", topic: "Temel Kavramlar & Sayı Basamakları", q: 60, time: "2 Blok" }, { name: "TYT Türkçe", topic: "Sözcük ve Cümle Anlamı", q: 40, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "TYT Matematik", topic: "Bölünebilme & EBOB-EKOK", q: 50, time: "2 Blok" }, { name: "AYT Edebiyat", topic: "Güzel Sanatlar ve Şiir Bilgisi", q: 40, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Matematik", topic: "Rasyonel Sayılar & Basit Eşitsizlik", q: 50, time: "2 Blok" }, { name: "Tarih", topic: "Tarih Bilimi & İlk Çağ Uygarlıkları", q: 40, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "TYT Matematik", topic: "Mutlak Değer & Üslü Sayılar", q: 50, time: "2 Blok" }, { name: "Coğrafya", topic: "Doğa ve İnsan & Harita Bilgisi", q: 40, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "TYT Türkçe", topic: "Sözcük Türleri (İsim, Sıfat, Zamir)", q: 50, time: "2 Blok" }, { name: "AYT Edebiyat", topic: "Edebi Sanatlar & Nazım Şekilleri", q: 40, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT GENEL DENEME", topic: "Süreli Deneme Provası", q: 120, time: "165 dk" }, { name: "DENEME ANALİZİ", topic: "Eksik Konu Tespiti ve Not Çıkarma", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE & TELAFİ", topic: "Haftalık Soru Tekrarı", q: 40, time: "2 Blok" }, { name: "DİNLENME", topic: "Serbest Zaman & Kafa Boşaltma", q: 0, time: "Ödül" }] }
    ],
    orta: [
      { day: "Pazartesi", lessons: [{ name: "AYT Matematik", topic: "Polinomlar & 2. Dereceden Denklemler", q: 70, time: "3 Blok" }, { name: "AYT Edebiyat", topic: "İslamiyet Öncesi & Geçiş Dönemi Edebiyatı", q: 50, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Matematik", topic: "Parabol & İkinci Dereceden Eşitsizlikler", q: 60, time: "3 Blok" }, { name: "AYT Tarih", topic: "İlk ve Orta Çağlarda Türk Dünyası", q: 50, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Branş Maratonu", topic: "1 Türkçe + 1 Mat Branş Denemesi", q: 80, time: "3 Blok" }, { name: "AYT Coğrafya", topic: "Ekosistemler ve Biyoçeşitlilik", q: 40, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "AYT Matematik", topic: "Trigonometri Temel Özdeşlikler", q: 70, time: "3 Blok" }, { name: "AYT Edebiyat", topic: "Divan Edebiyatı Nazım Şekilleri & Şairler", q: 60, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "AYT Matematik", topic: "Logaritma & Diziler Giriş", q: 60, time: "2 Blok" }, { name: "AYT Tarih", topic: "Osmanlı Devleti Kuruluş ve Yükselme", q: 50, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT GENEL DENEME", topic: "Gerçek Sınav Simülasyonu", q: 120, time: "165 dk" }, { name: "DETAYLI ANALİZ", topic: "Hata Defteri Kayıtları", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Eksik Kapatma & Yanlış Havuzu Çözümü", q: 50, time: "2 Blok" }, { name: "DİNLENME", topic: "Akşam Molası", q: 0, time: "Ödül" }] }
    ],
    ileri: [
      { day: "Pazartesi", lessons: [{ name: "AYT Matematik", topic: "Türev ve İntegral İleri Seviye", q: 80, time: "3 Blok" }, { name: "AYT Edebiyat", topic: "Tanzimat ve Servetifünun Karşılaştırmalı Analiz", q: 60, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Matematik", topic: "Trigonometri ve Logaritma Zor Kaynaklar", q: 70, time: "3 Blok" }, { name: "AYT Tarih", topic: "20. Yy Başlarında Osmanlı & Kurtuluş Savaşı", q: 50, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "AYT Edebiyat", topic: "Cumhuriyet Dönemi Şiir ve Roman", q: 70, time: "2 Blok" }, { name: "AYT Coğrafya", topic: "Türkiye'nin Ekonomi Coğrafyası & Bölgeler", q: 50, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "TYT Branş Maratonu", topic: "Türkçe + Matematik + Sosyal Branş Denemesi", q: 100, time: "3 Blok" }, { name: "AYT Matematik", topic: "Tam AYT Matematik Branş Denemesi", q: 40, time: "80 dk" }] },
      { day: "Cuma", lessons: [{ name: "AYT Edebiyat-Sosyal", topic: "Edebiyat-Sosyal-1 Branş Denemesi (40 Soru)", q: 40, time: "50 dk" }, { name: "Nokta Atışı Tekrar", topic: "Eksik Konu Taraması", q: 50, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT + AYT DENEME", topic: "Tam Maraton Prova", q: 200, time: "300 dk" }, { name: "DENEME ANALİZİ", topic: "Tüm Boş ve Yanlışların İncelenmesi", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "ÖSYM Çıkmış Sorular & Telafi", q: 50, time: "2 Blok" }, { name: "MENTAL YENİLENME", topic: "Dinlenme ve Motivasyon", q: 0, time: "Ödül" }] }
    ]
  },
  sozel: {
    temel: [
      { day: "Pazartesi", lessons: [{ name: "TYT Türkçe", topic: "Paragraf Taktikleri & Cümle Anlamı", q: 60, time: "2 Blok" }, { name: "Tarih", topic: "Tarih ve Zaman & İlk Çağ Uygarlıkları", q: 40, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "Edebiyat", topic: "Şiir Bilgisi & Edebi Sanatlar", q: 50, time: "2 Blok" }, { name: "Coğrafya", topic: "Harita Bilgisi & İklim Elemanları", q: 40, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Matematik", topic: "Temel Kavramlar & Dört İşlem Pratiği", q: 40, time: "2 Blok" }, { name: "Felsefe", topic: "Felsefeyi Tanıma & Bilgi Felsefesi", q: 40, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "Edebiyat", topic: "İslamiyet Öncesi ve Halk Edebiyatı", q: 50, time: "2 Blok" }, { name: "Tarih", topic: "İslam Tarihi & İlk Türk-İslam Devletleri", q: 40, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "TYT Türkçe", topic: "Ses Bilgisi & Noktalama İşaretleri", q: 50, time: "2 Blok" }, { name: "Coğrafya", topic: "Türkiye'nin Yer Şekilleri", q: 40, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT GENEL DENEME", topic: "Süreli Deneme Provası", q: 120, time: "165 dk" }, { name: "ANALİZ", topic: "Hata Defteri Kayıtları", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE & TELAFİ", topic: "Haftalık Soru Tekrarı", q: 40, time: "2 Blok" }, { name: "DİNLENME", topic: "Zihinsel Dinlenme", q: 0, time: "Ödül" }] }
    ],
    orta: [
      { day: "Pazartesi", lessons: [{ name: "AYT Edebiyat", topic: "Divan Edebiyatı Şairler ve Eserler", q: 60, time: "3 Blok" }, { name: "AYT Tarih 1-2", topic: "Osmanlı Kültür ve Medeniyeti", q: 50, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Coğrafya 1-2", topic: "Ekosistem & Doğadaki Ekstrem Olaylar", q: 50, time: "2 Blok" }, { name: "Felsefe Grubu", topic: "Mantık ve Psikoloji Temelleri", q: 50, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "TYT Branş Denemesi", topic: "1 Türkçe + 1 Sosyal Denemesi", q: 60, time: "2 Blok" }, { name: "AYT Edebiyat", topic: "Tanzimat ve Servetifünun Edebiyatı", q: 50, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "AYT Tarih", topic: "Milli Mücadele Dönemi", q: 60, time: "2 Blok" }, { name: "AYT Coğrafya", topic: "Türkiye'de Tarım ve Hayvancılık", q: 50, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "Felsefe Grubu & Din", topic: "Sosyoloji Temel Kavramlar & İslam Ahlakı", q: 50, time: "2 Blok" }, { name: "AYT Edebiyat", topic: "Milli Edebiyat & Cumhuriyet Giriş", q: 50, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT + SÖZEL AYT", topic: "Tam Prova Deneme", q: 160, time: "240 dk" }, { name: "DENEME ANALİZİ", topic: "Yapılamayan Soruların Çözümü", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Yanlış Soru Havuzu Çözümü", q: 50, time: "2 Blok" }, { name: "DİNLENME", topic: "Serbest Zaman", q: 0, time: "Ödül" }] }
    ],
    ileri: [
      { day: "Pazartesi", lessons: [{ name: "AYT Edebiyat", topic: "Cumhuriyet Dönemi Roman-Tiyatro-Şiir Akımları", q: 70, time: "3 Blok" }, { name: "AYT Tarih 1-2", topic: "Atatürkçülük ve Türk İnkılabı İleri Düzey", q: 60, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "AYT Coğrafya 1-2", topic: "Küresel Ticaret & Çevre Politikaları", q: 60, time: "2 Blok" }, { name: "Felsefe Grubu", topic: "Klasik ve Sembolik Mantık Karma Test", q: 60, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "AYT Edebiyat Branş", topic: "2 Branş Denemesi (48 Soru)", q: 48, time: "60 dk" }, { name: "AYT Tarih Branş", topic: "2 Branş Denemesi (40 Soru)", q: 40, time: "50 dk" }] },
      { day: "Perşembe", lessons: [{ name: "TYT Branş Maratonu", topic: "Türkçe + Sosyal Branş Denemeleri", q: 60, time: "70 dk" }, { name: "AYT Coğrafya & Felsefe", topic: "Branş Denemeleri", q: 40, time: "50 dk" }] },
      { day: "Cuma", lessons: [{ name: "ÖSYM Çıkmış Sorular", topic: "Son 6 Yılın Edebiyat ve Sosyal Soruları", q: 80, time: "3 Blok" }, { name: "Eksik Taraması", topic: "Hata Defteri Taraması", q: 40, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT + AYT TAM DENEME", topic: "Derece Seviyesi Genel Deneme", q: 200, time: "300 dk" }, { name: "DERİN ANALİZ", topic: "Tüm Boş ve Yanlışların Çözümü", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Haftalık Telafi Blokları", q: 40, time: "2 Blok" }, { name: "ÖDÜL ZAMANI", topic: "Dinlenme ve Motivasyon", q: 0, time: "Ödül" }] }
    ]
  },
  dil: {
    temel: [
      { day: "Pazartesi", lessons: [{ name: "YDT İngilizce", topic: "Tenses & Pronouns Practice", q: 60, time: "2 Blok" }, { name: "TYT Türkçe", topic: "Paragraf Anlam Bilgisi", q: 40, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "YDT İngilizce", topic: "Modals & Passive Voice", q: 60, time: "2 Blok" }, { name: "TYT Temel Mat", topic: "Dört İşlem & Temel Kavramlar", q: 30, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "YDT Okuma & Kelime", topic: "Academic Vocabulary & 3 Reading Passages", q: 50, time: "2 Blok" }, { name: "TYT Sosyal", topic: "Tarih ve Coğrafya Kavramları", q: 30, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "YDT İngilizce", topic: "Conjunctions & Clauses", q: 60, time: "2 Blok" }, { name: "TYT Türkçe", topic: "Dil Bilgisi", q: 40, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "YDT Soru Tipleri", topic: "Sentence Completion & Cloze Test", q: 60, time: "2 Blok" }, { name: "TYT Temel Mat", topic: "Basit Problemler", q: 30, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "YDT + TYT DENEME", topic: "Genel Deneme Provası", q: 160, time: "240 dk" }, { name: "DENEME ANALİZİ", topic: "Bilinmeyen Kelime Defteri", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE & TELAFİ", topic: "Haftalık Kelime ve Yanlış Tekrarı", q: 40, time: "2 Blok" }, { name: "DİNLENME", topic: "Zihinsel Dinlenme", q: 0, time: "Ödül" }] }
    ],
    orta: [
      { day: "Pazartesi", lessons: [{ name: "YDT Gramer Tarama", topic: "Relative Clauses & Noun Clauses", q: 70, time: "2 Blok" }, { name: "YDT Reading", topic: "5 Uzun Okuma Parçası Analizi", q: 30, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "YDT Soru Tipleri", topic: "Dialogue & Restatement Soruları", q: 60, time: "2 Blok" }, { name: "TYT Türkçe / Mat", topic: "1 Türkçe Branş Denemesi + Temel Mat", q: 60, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "YDT Soru Tipleri", topic: "Paragraph Completion & Irrelevant Sentence", q: 60, time: "2 Blok" }, { name: "YDT Phrasal Verbs", topic: "Preposition & Phrasal Verb Test", q: 50, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "YDT Branş Denemesi", topic: "Tam YDT Branş Denemesi (80 Soru)", q: 80, time: "120 dk" }, { name: "Deneme Analizi", topic: "Bilinmeyen Kelimeler & Cümle Çözümlemesi", q: 0, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "TYT Branş Maratonu", topic: "Türkçe + Sosyal Branş Denemesi", q: 60, time: "70 dk" }, { name: "YDT Çeviri", topic: "English - Turkish Translation Practice", q: 40, time: "2 Blok" }] },
      { day: "Cumartesi", lessons: [{ name: "TYT + YDT DENEME", topic: "Gerçek Sınav Saatiyle Simülasyon", q: 200, time: "285 dk" }, { name: "DETAYLI ANALİZ", topic: "Hata Defteri Doldurma", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Haftalık Telafi & Kelime Quiz", q: 40, time: "2 Blok" }, { name: "SERBEST ZAMAN", topic: "Yabancı Dizi/Film (Altyazısız) & Dinlenme", q: 0, time: "Ödül" }] }
    ],
    ileri: [
      { day: "Pazartesi", lessons: [{ name: "YDT Deneme", topic: "80 Soruluk YDT Branş Denemesi", q: 80, time: "100 dk" }, { name: "Vocab & Analysis", topic: "Akademik Kelime Kartları & Yanlışlar", q: 0, time: "2 Blok" }] },
      { day: "Salı", lessons: [{ name: "TYT Maratonu", topic: "Türkçe + Matematik Branş Denemesi", q: 80, time: "2.5 Saat" }, { name: "YDT İleri Reading", topic: "The Economist / Guardian Makale Çevirisi", q: 30, time: "2 Blok" }] },
      { day: "Çarşamba", lessons: [{ name: "YDT Master", topic: "Çelişkili Paragraf ve Anlam Bütünlüğü Soruları", q: 70, time: "2 Blok" }, { name: "TYT Sosyal & Fen", topic: "Nokta Atışı TYT Sosyal/Fen Tekrarı", q: 40, time: "2 Blok" }] },
      { day: "Perşembe", lessons: [{ name: "YDT Deneme 2", topic: "Tam YDT Denemesi (80 Soru)", q: 80, time: "100 dk" }, { name: "Eksik Taraması", topic: "Zor Soru Tiplerine Özel Testler", q: 40, time: "2 Blok" }] },
      { day: "Cuma", lessons: [{ name: "ÖSYM Çıkmış YDT", topic: "Son Yılların YDT/LYS-5 Sınavları", q: 80, time: "120 dk" }, { name: "TYT Türkçe", topic: "Türkçe Branş Denemesi (40 Soru)", q: 40, time: "40 dk" }] },
      { day: "Cumartesi", lessons: [{ name: "TAM MARATON", topic: "TYT + YDT Tam Prova", q: 200, time: "285 dk" }, { name: "DERİN ANALİZ", topic: "Tüm Boş ve Yanlışların Öğrenilmesi", q: 0, time: "2 Blok" }] },
      { day: "Pazar", isRest: true, lessons: [{ name: "ZİRVE GÜNÜ", topic: "Kelime Defteri Revizyonu & Telafi", q: 40, time: "2 Blok" }, { name: "DİNLENME", topic: "Zihinsel Yenilenme", q: 0, time: "Ödül" }] }
    ]
  }
};

// ==============================================================
// PROGRAM OLUŞTURUCU VE ÇİZİCİ
// ==============================================================
function renderGeneratedSchedule() {
  const track = document.getElementById("toolTrack").value;
  const level = document.getElementById("toolLevel").value;
  const studentName = document.getElementById("toolStudentName").value || "YKS Adayı";
  const container = document.getElementById("daysScheduleContainer");
  const titleElem = document.getElementById("scheduleDisplayTitle");
  const metaElem = document.getElementById("scheduleDisplayMeta");

  const trackNames = { sayisal: "Sayısal (MF)", esitagirlik: "Eşit Ağırlık (TM)", sozel: "Sözel (TS)", dil: "Yabancı Dil (DİL)" };
  const levelNames = { temel: "Temel Faz (<50 Net)", orta: "Gelişim Fazı (50-75 Net)", ileri: "Derece Fazı (75+ Net)" };

  if (titleElem) {
    titleElem.textContent = `Haftalık Çalışma Programı: ${trackNames[track]} (${levelNames[level]})`;
  }
  if (metaElem) {
    metaElem.textContent = `Öğrenci: ${studentName} • Rehberlik Servisi Bilimsel YKS Sistemi`;
  }

  const daysData = RS_TEMPLATES[track] ? RS_TEMPLATES[track][level] : RS_TEMPLATES.sayisal.orta;
  if (!container) return;

  container.innerHTML = "";

  daysData.forEach(d => {
    const isRest = d.isRest || false;
    const box = document.createElement("div");
    box.className = `day-box ${isRest ? "is-rest" : ""}`;

    let lessonsHtml = "";
    if (d.lessons && d.lessons.length > 0) {
      d.lessons.forEach(l => {
        lessonsHtml += `
          <div class="day-lesson-entry">
            <div class="dle-head">
              <strong>${l.name}</strong>
              <span class="dle-time">${l.time || "2 Blok"}</span>
            </div>
            <div class="dle-topic">${l.topic}</div>
            ${l.q > 0 ? `<div class="dle-target">🎯 Hedef: ${l.q} Soru</div>` : `<div class="dle-target" style="color: #d97706;">☕ Telafi & Mola</div>`}
          </div>
        `;
      });
    }

    box.innerHTML = `
      <div class="day-box-header">
        <strong>${d.day}</strong>
        <span class="day-tag ${isRest ? "tag-rest" : "tag-study"}">${isRest ? "🛡️ Zirve & Dinlenme" : "2 Ana Ders"}</span>
      </div>
      <div class="day-box-content">
        ${!isRest ? `
          <div class="box-section-lbl">Sabah Değişmez Rutinleri:</div>
          <div class="routines-pill-row">
            <span class="routine-pill">📖 Paragraf (20)</span>
            <span class="routine-pill">🧩 Problem (15)</span>
            <span class="routine-pill">📐 Geometri (10)</span>
          </div>
          <div class="box-section-lbl">Günün Ana Dersleri:</div>
        ` : `
          <div class="box-section-lbl">Haftalık Kapanış & Toparlama:</div>
        `}
        <div class="lessons-wrap">
          ${lessonsHtml}
        </div>
      </div>
    `;

    container.appendChild(box);
  });
}

// ==============================================================
// KENAR ÇUBUĞU 50/10 BLOK ODAK SAYACI (POMODORO)
// ==============================================================
let timerSeconds = 50 * 60;
let timerRunning = false;
let timerInterval = null;
let isWorkMode = true;
let completedBlocks = 0;

let audioCtx = null;
function playTone() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.15);
    osc.frequency.setValueAtTime(783.99, now + 0.3);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
    osc.start(now);
    osc.stop(now + 0.6);
  } catch (e) {
    console.log("Audio not supported", e);
  }
}

function updateWidgetTimerUI() {
  const digits = document.getElementById("wTimerDigits");
  const status = document.getElementById("wTimerStatus");
  const blockCount = document.getElementById("wBlockCount");

  const m = Math.floor(timerSeconds / 60);
  const s = timerSeconds % 60;
  if (digits) {
    digits.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  if (status) {
    status.textContent = isWorkMode ? "🔥 DERS ÇALIŞMA BLOĞU (50 DK)" : "☕ DİNLENME MOLASI (10 DK)";
    status.style.color = isWorkMode ? "var(--primary)" : "var(--success)";
  }
  if (blockCount) {
    blockCount.textContent = completedBlocks.toString();
  }
}

function startWidgetTimer() {
  if (timerRunning) return;
  timerRunning = true;
  document.getElementById("wStartBtn").style.display = "none";
  document.getElementById("wPauseBtn").style.display = "inline-flex";

  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateWidgetTimerUI();
    } else {
      // Süre bitti
      clearInterval(timerInterval);
      timerRunning = false;
      playTone();

      if (isWorkMode) {
        completedBlocks++;
        isWorkMode = false;
        timerSeconds = 10 * 60;
        alert("🎉 Tebrikler! 50 dakikalık odaklanma bloğunu tamamladınız.\nŞimdi 10 dakikalık mola zamanı. Sosyal medyaya bakmayın, su için ve dinlenin!");
      } else {
        isWorkMode = true;
        timerSeconds = 50 * 60;
        alert("⚡ Mola bitti! Yeni bir çalışma bloğu için hazırsınız.");
      }

      document.getElementById("wStartBtn").style.display = "inline-flex";
      document.getElementById("wPauseBtn").style.display = "none";
      updateWidgetTimerUI();
    }
  }, 1000);
}

function pauseWidgetTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  document.getElementById("wStartBtn").style.display = "inline-flex";
  document.getElementById("wPauseBtn").style.display = "none";
}

function resetWidgetTimer() {
  pauseWidgetTimer();
  isWorkMode = true;
  timerSeconds = 50 * 60;
  updateWidgetTimerUI();
}

// ==============================================================
// MOBİL MENÜ VE SSS ACCORDION
// ==============================================================
function initUIEvents() {
  // Mobil Menü
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.toggle("open");
    });
    // Linke tıklayınca menüyü kapat
    drawer.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => drawer.classList.remove("open"));
    });
  }

  // SSS Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question");
    if (btn) {
      btn.addEventListener("click", () => {
        item.classList.toggle("active");
      });
    }
  });

  // Sihirbaz Tetikleyicileri
  const generateBtn = document.getElementById("toolGenerateBtn");
  const printBtn = document.getElementById("toolPrintBtn");
  const trackSelect = document.getElementById("toolTrack");
  const levelSelect = document.getElementById("toolLevel");

  if (generateBtn) generateBtn.addEventListener("click", renderGeneratedSchedule);
  if (trackSelect) trackSelect.addEventListener("change", renderGeneratedSchedule);
  if (levelSelect) levelSelect.addEventListener("change", renderGeneratedSchedule);

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Pomodoro Kontrolleri
  const startBtn = document.getElementById("wStartBtn");
  const pauseBtn = document.getElementById("wPauseBtn");
  const resetBtn = document.getElementById("wResetBtn");

  if (startBtn) startBtn.addEventListener("click", startWidgetTimer);
  if (pauseBtn) pauseBtn.addEventListener("click", pauseWidgetTimer);
  if (resetBtn) resetBtn.addEventListener("click", resetWidgetTimer);
}

// Başlatıcı
document.addEventListener("DOMContentLoaded", () => {
  initUIEvents();
  renderGeneratedSchedule();
  updateWidgetTimerUI();
});
