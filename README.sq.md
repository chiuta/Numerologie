# Numerologjia — kurs interaktiv

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësuar për herë të fundit:** 2026-11-22

**Statusi:** i qëndrueshëm; shpjegon dallimin kurs/mjet dhe lidh me NumeroLogIA · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kurs në gjuhën rumune mbi numerologjinë (sistemet pitagorian, kaldeas dhe kabalistik), me një kalkulator lokal, në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/Numerologie/

![Pamja e ekranit](screenshot.en.png)

## Çfarë është

Një kurs interaktiv mbi numerologjinë si traditë simbolike: historia, katër nivele (numrat bazë, numerologjia e emrit, sistemet e krahasuara, ciklet dhe pajtueshmëritë), ushtrime, një shtojcë krahasuese, fjalor, ditar, vetëvlerësim dhe një kalkulator që zbaton rregullat e kursit. Numerologjia paraqitet si traditë dhe argëtim, pa vlerësim shkencor.

## Funksionet

Seksionet: Hyrje, Historia, katër nivelet, Zbatime praktike, Kalkulatori, Traditat e krahasuara, Fjalori, Ditari, Vetëvlerësimi.

Verifikuar në kod dhe testuar në shfletues:
- Kalkulator lokal: Numri i Rrugës së Jetës, Viti Personal, Numri i Shprehjes, Dëshira e Shpirtit (zanoret) dhe Personaliteti (bashkëtingëlloret). Tabela pitagoriane A–Z (A,J,S=1 … I,R=9), numrat master 11/22/33 ruhen gjatë reduktimit të datës dhe të emrit, Viti Personal reduktohet në 1–9. Diakritikët rumunë llogariten si shkronja bazë (ă, â → A; î → I; ș, ț → S, T; dhe variantet me cedilje); Y është bashkëtingëllore. Kalkulatori shfaq shkronjat dhe vlerat e përdorura dhe sinjalizon kur metoda me reduktim të ndarë të ditës/muajit/vitit jep rezultat tjetër.
- Kalkulatori shton Numrin e Ditëlindjes (dita e reduktuar, duke u ndalur te 11, 22) dhe Numrin e Pjekurisë (Rruga e Jetës + Shprehja, duke u ndalur te 11, 22, 33) — konventa tradicionale, jo matje; butonat "Kopjo rezultatet" dhe "Shto në ditar" (vetëm rezultate numerike, pa emër apo datë) mbeten në faqe.
- Kalkulatori shton vlerën e emrit në sistemin kaldeas (tabelë tradicionale e bazuar te tingulli, pa shifrën 9; totali i përbërë → i reduktuar), e shfaqur pranë Shprehjes pitagoriane, me shkronjat e detajuara.
- Modalitet i errët automatik (`prefers-color-scheme: dark`; gjatë printimit kthehet te paleta e çelët).
- Kërkim i pandjeshëm ndaj diakritikëve; lidhje e drejtpërdrejtë te seksionet (`#calculator`, `#quiz`).
- Ditar i shkarkueshëm si `.txt`; kuiz me 10 pyetje me renditje të përzier të përgjigjeve (Fisher–Yates).
- Printim (seksioni aktual), ndarje/kopjim i lidhjes, ekran i plotë, mbajtje e ekranit zgjuar (aty ku shfletuesi i mbështet).

## Udhëzues përdorimi

1. Zgjidhni një seksion nga menyja (në celular, prekni ☰).
2. Kaloni nëpër nivelet dhe ushtrimet.
3. Te "Kalkulatori" shkruani emrin dhe/ose datëlindjen (formati i datës nga përzgjedhësi ose `dita.muaji.viti`), kontrolloni vitin për Vitin Personal dhe shtypni "Llogarit".
4. Shkruani vëzhgimet tuaja në "Ditar" dhe shkarkojini si `.txt` përpara se të mbyllni faqen.
5. Bëni "Vetëvlerësimin"; "Ribëj testin" përzien përgjigjet.

## Privatësia dhe rrjeti

- Ruajtja: nuk përdor `localStorage`, `sessionStorage`, IndexedDB apo cookies. Emri dhe data e futur në kalkulator qëndrojnë në faqe dhe nuk dërgohen as ruhen.
- Rrjeti: pa kërkesa të jashtme (pa fonte, skripte, imazhe, analitikë). CSP `default-src 'none'` bllokon lidhjet. Nuk ka lidhje të jashtme.
- Lejet: nuk kërkon asgjë gjatë ngarkimit; kur shtypni butonat, mund të përdoren ekrani i plotë, wake lock, clipboard (kopjimi i lidhjes) dhe dridhja në celular gjatë kuizit.

## Kufizime dhe paralajmërime

- Numerologjia është traditë simbolike, e përdorur për reflektim dhe argëtim. Nuk ka asnjë dëshmi shkencore që emri apo data e lindjes përcakton karakterin, marrëdhëniet ose fatin.
- Përmbajtja nuk zëvendëson këshillën mjekësore, psikologjike, juridike apo financiare; mos merrni vendime për shëndetin, paratë, marrëdhëniet apo punësimin mbi bazën e një llogaritjeje.
- Nuk ka një konventë të vetme llogaritjeje; burime të tjera mund të japin rezultate të ndryshme (trajtimi i Y-së, i diakritikëve, rendi i reduktimit).
- Origjina babilonase e sistemit kaldeas dhe lidhja e drejtpërdrejtë e Pitagorës me sistemin modern janë atribuime tradicionale, jo fakte historike të konfirmuara; përmendja e praktikuesve rumunë është informuese, pa vlerësim.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` dhe hapeni në shfletues; funksionon pa internet.

## Numerologie kundrejt NumeroLogIA: kurs kundrejt mjeti (2026-10-27)

Një shënim i shkurtër në hyrje (8 gjuhë) shpjegon dallimin dhe lidh me aplikacionin motër: **Numerologie është një kurs** (kalkulatori i tij është edukativ), ndërsa **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) është një mjet** për një portret të plotë numerik (cikle, pajtueshmëri, BaZi dhe më shumë). Janë aplikacione plotësuese, të veçanta: **nuk u bashkuan** dhe nuk u hoq asnjë përmbajtje.

## Licenca

MIT — shihni skedarin LICENSE.

## Historiku / Regjistri i ndryshimeve

### 1.3.6 — 2026-10-23

Auditim: në kalkulator, një emër pa zanore (ose pa bashkëtingëllore) shfaqte çelësin e papërpunuar "m0" si kuptim të numrit 0 të Dëshirës së Shpirtit / Personalitetit; tani shfaq një shënim të përkthyer në të 8 gjuhët (përkthim automatik, jo i kontrolluar nga folës amtarë).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: zona prekëse dhe madhësia minimale e tekstit; zonat prekëse dhe madhësia e tekstit u korrigjuan.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600,000 iteracione, mbrojtje kundër clickjacking

### 1.3.2 — 2026-10-22
- Kutitë native të shfletuesit confirm()/prompt() u zëvendësuan me dialogë të vetë, të përkthyer në 8 gjuhët (pastrimi i ditarit, kopjimi manual i lidhjes dhe i rezultateve).

### 1.2.0 — 2026-10-19
- Lidhje opsionale "Analizë e zgjeruar në NumeroLogIA" (skedë e re, `rel="noopener noreferrer"`), vetëm me klikim të qartë: emri dhe data e lindjes shfaqen në fragmentin `#` të adresës së NumeroLogIA (nuk dërgohen nëpër rrjet, por mbeten në historikun e shfletuesit); një shënim i dukshëm pranë lidhjes. Deklarata "nuk dërgohet askund" u ndryshua në përputhje.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundfaqja).

### 11 tetor 2026 (raundi 7)
- E re: modaliteti i errët (paleta përdorte `--ink` edhe si sfond; sfondet fikse u zhvendosën te `--navy`, dhe printimi detyron paletën e çelët); testuar me axe-core në të 13 seksionet, në skema të çelët dhe të errët, në 1280 dhe 360 px.
- E re: vlera kaldease e emrit në kalkulator.
- Rregulluar: rendi i titujve në "Zbatime praktike" (h2 → h4; axe `heading-order`).

### 11 tetor 2026 (raundi 6)
- Siguria: CSP `script-src` me hash sha256 të skriptit të vetëm, pa `'unsafe-inline'` për skriptet.
- Shtuar: Numri i Ditëlindjes dhe Numri i Pjekurisë në kalkulator; kopjimi i rezultateve dhe shtimi i tyre në Ditar.

### 11 tetor 2026
- Rregulluar: faqja ka tani një titull të nivelit 1 në zonën kryesore (në celular menyja anësore është e fshehur, kështu që titulli në meny nuk numërohej më); titulli në meny është element dekorativ me të njëjtin pamje. 0 shkelje axe-core në 1280 dhe 360 px.
- Verifikuar: kalkulatori përdor vitin aktual të llogaritur dinamikisht (Viti Personal 2026 më 11.10.2026).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Një kurs në një skedar të vetëm, offline, në gjuhën rumune mbi numerologjinë (traditat pitagoriane, kaldease, kabalistike) me një kalkulator lokal për rrugën e jetës, vitin personal dhe numrat e emrit (shprehja, dëshira e shpirtit, personaliteti), që trajton numrat master dhe diakritikët rumunë. Pa ruajtje, pa kërkesa të jashtme, pa telemetri. Paraqitet si traditë dhe argëtim pa vlerësim shkencor; nuk zëvendëson këshillën profesionale. Licenca: MIT (shihni skedarin LICENSE).
