# Numeroloji — etkileşimli kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; kurs ile araç arasındaki farkı açıklar ve NumeroLogIA'ya bağlantı verir · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Numeroloji (Pisagor, Keldani ve Kabalist sistemleri) üzerine, yerel bir hesaplayıcıyla birlikte tek bir HTML dosyasında Rumence bir kurs.

**Canlı uygulama:** https://chiuta.github.io/Numerologie/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Sembolik bir gelenek olarak numeroloji üzerine etkileşimli bir kurs: tarih, dört düzey (temel sayılar, isim numerolojisi, karşılaştırmalı sistemler, döngüler ve uyumlar), alıştırmalar, karşılaştırmalı bir ek, sözlük, günlük, öz değerlendirme ve kurstaki kuralları uygulayan bir hesaplayıcı. Numeroloji, bilimsel bir doğrulaması olmayan bir gelenek ve eğlence olarak sunulur.

## Özellikler

Bölümler: Giriş, Tarih, dört düzey, Pratik uygulamalar, Hesaplayıcı, Karşılaştırmalı gelenekler, Sözlük, Günlük, Öz değerlendirme.

Kodda doğrulandı ve tarayıcıda test edildi:
- Yerel hesaplayıcı: Yaşam Yolu Sayısı, Kişisel Yıl, İfade Sayısı, Ruh Arzusu (sesli harfler) ve Kişilik (sessiz harfler). Pisagor A–Z tablosu (A,J,S=1 … I,R=9), tarih ve isim indirgenirken 11/22/33 usta sayıları korunur, Kişisel Yıl 1–9'a indirgenir. Rumen aksanlı harfleri temel harf olarak hesaplanır (ă, â → A; î → I; ș, ț → S, T; ve sedilli varyantlar); Y sessiz harftir. Hesaplayıcı kullanılan harfleri ve değerleri gösterir ve gün/ay/yılın ayrı ayrı indirgenmesi yönteminin farklı bir sonuç verdiğini belirtir.
- Hesaplayıcı Doğum Günü Sayısını (gün indirgenir, 11, 22'de durur) ve Olgunluk Sayısını (Yaşam Yolu + İfade, 11, 22, 33'te durur) ekler — ölçüm değil, geleneksel kurallar; "Sonuçları kopyala" ve "Günlüğe ekle" düğmeleri (yalnızca sayısal sonuçlar, isim ve tarih olmadan) sayfada kalır.
- Hesaplayıcı, ismin Keldani sistemindeki değerini (sese dayalı geleneksel tablo, 9 rakamı olmadan; bileşik toplam → indirgenmiş) ekler; harflerin ayrıntısıyla birlikte Pisagor İfade Sayısının yanında gösterilir.
- Otomatik karanlık mod (`prefers-color-scheme: dark`; yazdırırken açık renk paletine döner).
- Aksan duyarsız arama; bölümlere doğrudan bağlantı (`#calculator`, `#quiz`).
- Günlük `.txt` olarak indirilebilir; cevap sırası karıştırılan 10 soruluk test (Fisher–Yates).
- Yazdırma (geçerli bölüm), bağlantıyı paylaşma/kopyalama, tam ekran, ekranı açık tutma (tarayıcının desteklediği yerlerde).

## Kullanım kılavuzu

1. Menüden bir bölüm seçin (mobilde ☰ simgesine dokunun).
2. Düzeyleri ve alıştırmaları gözden geçirin.
3. "Hesaplayıcı" bölümünde adı ve/veya doğum tarihini girin (tarih biçimi seçiciden veya `gün.ay.yıl`), Kişisel Yıl için yılı kontrol edin ve "Hesapla"ya basın.
4. Gözlemlerinizi "Günlük"e yazın ve sayfayı kapatmadan önce `.txt` olarak indirin.
5. "Öz değerlendirme"yi yapın; "Testi yeniden yap" cevapları karıştırır.

## Gizlilik ve ağ

- Depolama: `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz. Hesaplayıcıya girilen ad ve tarih sayfada kalır, gönderilmez ve kaydedilmez.
- Ağ: harici istek yok (yazı tipi, betik, görsel, analitik yok). CSP `default-src 'none'` bağlantıları engeller. Harici bağlantı yoktur.
- İzinler: yüklenirken hiçbir şey istemez; düğmelere bastığınızda tam ekran, wake lock, pano (bağlantı kopyalama) ve test sırasında mobilde titreşim kullanılabilir.

## Sınırlar ve uyarılar

- Numeroloji, düşünme ve eğlence için kullanılan sembolik bir gelenektir. İsmin veya doğum tarihinin karakteri, ilişkileri veya kaderi belirlediğine dair bilimsel bir kanıt yoktur.
- İçerik tıbbi, psikolojik, hukuki veya mali tavsiyenin yerini tutmaz; sağlık, para, ilişkiler veya iş hakkındaki kararları bir hesaplamaya dayanarak vermeyin.
- Tek bir hesaplama kuralı yoktur; diğer kaynaklar farklı sonuçlar verebilir (Y'nin, aksanlı harflerin ve indirgeme sırasının ele alınışı).
- Keldani sisteminin Babil kökeni ve Pisagor'un modern sistemle doğrudan bağlantısı geleneksel atıflardır, doğrulanmış tarihsel gerçekler değildir; Rumen uygulayıcılardan söz edilmesi bilgilendiricidir, değerlendirme içermez.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın; internetsiz çalışır.

## Numerologie ve NumeroLogIA: kurs ve araç (2026-10-27)

Girişteki kısa bir not (8 dilde) farkı açıklar ve kardeş uygulamaya bağlantı verir: **Numerologie bir kurstur** (hesaplayıcısı eğitseldir), **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) ise bir araçtır**; tam bir sayısal portre için (döngüler, uyum, BaZi ve daha fazlası). Bunlar birbirini tamamlayan, ayrı uygulamalardır: **birleştirilmediler** ve hiçbir içerik kaldırılmadı.

## Lisans

MIT — LICENSE dosyasına bakın.

## Geçmiş / Değişiklik günlüğü

### 1.3.6 — 2026-10-23

Denetim: hesaplayıcıda sesli harfi olmayan (veya sessiz harfi olmayan) bir isim, Ruh Arzusu / Kişilik 0 sayısının anlamı olarak ham "m0" anahtarını gösteriyordu; artık 8 dilin hepsinde çevrilmiş bir not gösteriyor (makine çevirisi, anadili konuşanlarca denetlenmedi).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.3.2 — 2026-10-22
- Tarayıcının yerel confirm()/prompt() kutuları, 8 dile çevrilmiş kendi iletişim kutularıyla değiştirildi (günlüğü temizleme, bağlantının ve sonuçların elle kopyalanması).

### 1.2.0 — 2026-10-19
- İsteğe bağlı "NumeroLogIA'da genişletilmiş analiz" bağlantısı (yeni sekme, `rel="noopener noreferrer"`), yalnızca açık bir tıklamayla: ad ve doğum tarihi NumeroLogIA adresinin `#` parçasında yer alır (ağ üzerinden gönderilmezler ancak tarayıcı geçmişinde kalırlar); bağlantının yanında görünür bir not. "Hiçbir yere gönderilmez" ifadesi buna göre değiştirildi.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (alt bilgi).

### 11 Ekim 2026 (7. tur)
- Yeni: karanlık mod (palet `--ink` değerini arka plan olarak da kullanıyordu; sabit arka planlar `--navy`'ye taşındı ve yazdırma açık paleti zorlar); 13 bölümün tümünde, açık ve koyu düzenlerde, 1280 ve 360 px'te axe-core ile test edildi.
- Yeni: hesaplayıcıda ismin Keldani değeri.
- Düzeltildi: "Pratik uygulamalar" bölümünde başlık sırası (h2 → h4; axe `heading-order`).

### 11 Ekim 2026 (6. tur)
- Güvenlik: tek betiğin sha256 özetiyle CSP `script-src`, betikler için `'unsafe-inline'` olmadan.
- Eklendi: hesaplayıcıda Doğum Günü Sayısı ve Olgunluk Sayısı; sonuçları kopyalama ve Günlüğe ekleme.

### 11 Ekim 2026
- Düzeltildi: sayfanın artık ana alanında birinci düzey bir başlığı var (mobilde yan menü gizlidir, bu yüzden menüdeki başlık artık sayılmıyordu); menüdeki başlık aynı görünüme sahip dekoratif bir öğedir. 1280 ve 360 px'te 0 axe-core ihlali.
- Doğrulandı: hesaplayıcı dinamik olarak hesaplanan geçerli yılı kullanır (11.10.2026'da Kişisel Yıl 2026).

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Numeroloji (Pisagor, Keldani, Kabalist gelenekleri) üzerine, yaşam yolu, kişisel yıl ve isim sayıları (ifade, ruh arzusu, kişilik) için yerel bir hesaplayıcıya sahip, usta sayıları ve Rumen aksanlı harfleri ele alan, tek dosyalı, çevrimdışı Rumence bir kurs. Depolama yok, harici istek yok, telemetri yok. Bilimsel doğrulaması olmayan bir gelenek ve eğlence olarak sunulur; profesyonel tavsiyenin yerini tutmaz. Lisans: MIT (LICENSE dosyasına bakın).
