# Numeroloya — interaktiv kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** muvazeneli; kurs ile alet arasındaki farqnı añlata ve NumeroLogIA'ğa bağlantı bere · **Oflayn:** tam (areket talapları yoq)

Interfeys tilleri: **Romen, İngliz, Fransuz, İtalyan, İspan, Portugal (PT), Alman, Macar**

Numeroloya (Pifagor, Haldey ve Kabalist sistemaları) akkında, yerli bir hesaplağıcı ile bir HTML dosyasında Romen tilinde kurs.

**Canlı ilova:** https://chiuta.github.io/Numerologie/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Simvolik bir an'ane olaraq numeroloya akkında interaktiv kurs: tarih, dört seviye (asıl sanlar, isim numerolojisi, sistemalarnıñ qıyaslaması, devirler ve uyğunlıqlar), talimler, qıyaslama zeyli, lugat, güncelik, öz-baalama ve kurstaki qaideleri qullanğan hesaplağıcı. Numeroloya ilmiy tasdiqsız, an'ane ve eglence olaraq taqdim etile.

## İmkânlar

Bölümler: Kirişüv, Tarih, dört seviye, Amelî qullanuvlar, Hesaplağıcı, An'aneler qıyaslaması, Lugat, Güncelik, Öz-baalama.

Kodta doğrulandı ve brauzerde sınaldı:
- Yerli hesaplağıcı: Ömür Yolu Sanı, Şahsiy Yıl, İfade Sanı, Ruh İstegi (ünlüler) ve Şahsiyet (ünsüzler). Pifagor A–Z cedveli (A,J,S=1 … I,R=9), tarih ve isim azaltılğanda 11/22/33 usta sanları saqlanır, Şahsiy Yıl 1–9'ğa azaltıla. Romen diakritik arifleri esas arif olaraq hesaplana (ă, â → A; î → I; ș, ț → S, T; ve sedilli variantlar); Y ünsüzdir. Hesaplağıcı qullanılğan arifler ni ve qıymetlerni kösterir ve kün/ay/yılnıñ ayrı azaltılması usulı başqa netice berse, bunı belgiler.
- Hesaplağıcı Toğğan Kün Sanını (kün azaltıla, 11, 22'de toqtay) ve Yetişkenlik Sanını (Ömür Yolu + İfade, 11, 22, 33'te toqtay) ekler — an'aneviy kelişüvler, ölçüvler degil; "Neticelerni kopiyala" ve "Güncelikke ekle" tüymeleri (faqat sanlı netice, isimsiz ve tarihsiz) saifede qala.
- Hesaplağıcı ismiñ Haldey sistemasındaki qıymetini (sesge esaslanğan an'aneviy cedvel, 9 raqamsız; qoşma cem → azaltılğan) ekler, Pifagor İfade Sanı yanında, arifler tafsilatı ile kösterile.
- Avtomatik qara rejim (`prefers-color-scheme: dark`; basqanda açıq paletağa qayta).
- Diakritikke duyğusız qıdıruv; bölümlerge toğrudan-toğru bağlantı (`#calculator`, `#quiz`).
- Güncelik `.txt` olaraq yüklenebile; cevap sırası qarıştırılğan 10 suallı viktorina (Fisher–Yates).
- Basma (cari bölüm), bağlantını paylaşma/kopiyalama, tam ekran, ekranı açıq tutuv (brauzer desteklegen yerlerde).

## Qullanıcı rehberi

1. Menüden bölüm saylañız (telefonda ☰ ğa basıñız).
2. Seviyelerni ve talimlerni keçiñiz.
3. "Hesaplağıcı"da ismini ve/yaki toğğan tarihini kirsetiñiz (tarih formatı saylağıçtan yaki `kün.ay.yıl`), Şahsiy Yıl içün yılnı teşkeriñiz ve "Hesapla"ğa basıñız.
4. Közetüvlerinizni "Güncelik"ke yazıñız ve saifeni qapatmazdan evel `.txt` olaraq yükleñiz.
5. "Öz-baalama"nı keçiñiz; "Testni tekrarla" cevapnı qarıştıra.

## Mahremlik ve şebeke

- Saqlav: `localStorage`, `sessionStorage`, IndexedDB yaki cookie qullanmay. Hesaplağıcığa kirsetilgen isim ve tarih saifede qala, yollanmay ve saqlanmay.
- Şebeke: haricî talap yoq (şrift, skript, resim, analitika yoq). CSP `default-src 'none'` bağlantılarnı bloklay. Haricî bağlantı yoq.
- İcazetler: yüklengende bir şey talap etmey; tüymelerge basqanda tam ekran, wake lock, panoa (bağlantı kopiyalama) ve viktorina vaqtında telefonda titreşim qullanılabile.

## Sıñırlar ve ihtarlar

- Numeroloya tefekkür ve eglence içün qullanılğan simvolik an'anedir. İsim yaki toğğan tarih fiil, munasebetler yaki qısmetni belgiley dep ilmiy isbat yoq.
- Mazmun tıbbiy, psixologik, yuridik yaki mali keñeşniñ yerini almay; saplıq, aqça, munasebetler yaki iş aqqında qararlarnı hesapqa esaslanıp qabul etmeñiz.
- Bir tek hesaplav qaidesi yoq; başqa menbalar başqa netice berip bilir (Y'nin, diakritiklerniñ ve azaltuv tertibiniñ işlenişi).
- Haldey sistemasınıñ Babil kelip çıqışı ve Pifagorıñ zamanaviy sistema ile toğrudan-toğru bağlılığı an'aneviy nisbetlerdir, tasdiqlanğan tarihiy fakt degil; Romen amelciler añılması malümat içündir, baalamasız.

## Yerli / oflayn açuv

`index.html` dosyasını yükleñiz ve brauzerde açıñız; internetsiz işley.

## Numerologie ve NumeroLogIA: kurs ve alet (2026-10-27)

Kirişüvdeki qısqa not (8 tilde) farqnı añlata ve qardaş ilovağa bağlantı bere: **Numerologie kurstır** (hesaplağıcısı oquv içündir), **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) ise aletdir**, tam sanlı portret içün (devirler, uyğunlıq, BaZi ve daa çoq). Olar bir-birini tamamlağan, ayrı ilovalardır: **birleştirilmedi** ve bir mazmun da çıqarılmadı.

## Lisenziya

MIT — LICENSE dosyasına baqıñız.

## Tarih / Deñişikliklerniñ jurnalı

### 1.3.6 — 2026-10-23

Teşkerüv: hesaplağıcıda ünlüsiz (yaki ünsüzsiz) isim Ruh İstegi / Şahsiyet 0 sanınıñ mânasınıñ yerine işlenmegen "m0" açarını kösterip edi; ente 8 tilniñ episinde tercime etilgen not kösterile (maşina tercimesi, ana tilinde laf etkenler tarafından teşkerilmedi).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: tuşuv maqsatları ve eñ az metin ölçüsi; tuşuv maqsatları ve metin ölçüsi tüzetildi.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ke qarşı qorçalav

### 1.3.2 — 2026-10-22
- Brauzerniñ yerli confirm()/prompt() qutuları 8 tilge tercime etilgen öz diyalog penceleri ile deñiştirildi (güncelikni temizlev, bağlantını ve neticelerni qolnen kopiyalama).

### 1.2.0 — 2026-10-19
- İhtiyariy "NumeroLogIA'da kenişletilgen analiz" bağlantısı (yañı sekme, `rel="noopener noreferrer"`), faqat açıq basuv ile: isim ve toğğan tarih NumeroLogIA adresiniñ `#` parçasında çıqa (şebeke ile yollanmay, amma brauzer tarihında qala); bağlantı yanında körüngen not. "Hiç yerge yollanmay" ifadesi bunıñ ile bilikte deñiştirildi.

### 1.1.0 — 2026-10-14
- Yedeklev ve malümat etiketlev (fff-kit).

### 1.0.0 — 2026-10-12
- Versiya ve soñki yañartma tarihi ilovada kösterile (aşağı kolontitul).

### 11 Ekim 2026 (7-nci tur)
- Yañı: qara rejim (palitra `--ink`ni arqa fon olaraq da qullana edi; sabit fonlar `--navy`ge köçürildi, basuv açıq palitranı mecburen açıla); 13 bölümniñ episinde, açıq ve qara şemalarda, 1280 ve 360 px'te axe-core ile sınaldı.
- Yañı: hesaplağıcıda ismiñ Haldey qıymeti.
- Tüzetildi: "Amelî qullanuvlar"da başlıq tertibi (h2 → h4; axe `heading-order`).

### 11 Ekim 2026 (6-ncı tur)
- Emniyet: bir tek skriptniñ sha256 hash'i ile CSP `script-src`, skriptler içün `'unsafe-inline'` olmadan.
- Ekleñdi: hesaplağıcığa Toğğan Kün Sanı ve Yetişkenlik Sanı; neticelerni kopiyalama ve Güncelikke ekleme.

### 11 Ekim 2026
- Tüzetildi: saifede ente esas yerde birinci seviye başlıq bar (telefonda yan menü gizlidir, onıñ içün menüdeki başlıq ente sayılmay edi); menüdeki başlıq oşağan körünişli dekorativ unsurdır. 1280 ve 360 px'te 0 axe-core buzuv.
- Doğrulandı: hesaplağıcı dinamik olaraq hesaplanğan cari yılnı qullana (11.10.2026'da Şahsiy Yıl 2026).

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

## Hulâsa

Numeroloya (Pifagor, Haldey, Kabalist an'aneleri) akkında, ömür yolu, şahsiy yıl ve isim sanları (ifade, ruh istegi, şahsiyet) içün yerli hesaplağıcılı, usta sanlarnı ve Romen diakritik arifleri işlegen, bir dosyalı, oflayn Romen tilinde kurs. Saqlav yoq, haricî talap yoq, telemetriya yoq. İlmiy tasdiqsız, an'ane ve eglence olaraq taqdim etile; peşekâr keñeşniñ yerini almay. Lisenziya: MIT (LICENSE dosyasına baqıñız).
