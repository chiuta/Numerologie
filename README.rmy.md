# Numerologia — interaktivno kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Applicimos agorutno:** 2026-11-22

**Stari:** stabilno; sicavel so si o kurso thaj so si o instrumento thaj del lil katar NumeroLogIA · **Offline:** sasto (bi rrețeaua)

Čhiba e interfațakiri: **Rumunikani, Englezikani, Frențuzikani, Italikani, Spaniolikani, Portugalikani (PT), Nemțikani, Ungrikani**

Kurso rumunikane čhibasa pe numerologia (sistemurja Pitagorakere, Haldeakere thaj Kabalistikane), gadalesa kalkulatorosa sar kotor ando jekh HTML file.

**Aplicația live:** https://chiuta.github.io/Numerologie/

![Fotografia e ekranosqiri](screenshot.en.png)

## So si

Interaktivno kurso pe numerologia sar simbolikano traditsia: istoria, štar nivelurja (importanto numre, numerologia e anavesqiri, sistemurja ke pe lên sar jekh pe aver, ciklurja thaj kompatibilitatsi), exercițiurja, jekh anexa te le pe pe aver, glosaro, jurnalo, pes-evaluarea thaj jekh kalkulatoro so lelpe e regulen katar o kurso. E numerologia si sikadi sar traditsia thaj amuzamentos, bi sientifikano dovada.

## Funcții

Sekțiunea: Introducerea, Istoria, o štar nivelurja, Aplicații practike, Kalkulatoro, Traditsii ke pe lên sar jekh pe aver, Glosaro, Jurnalo, Pes-evaluarea.

Verificimo ando kodo thaj testimo ando brauzeros:
- Kalkulatoro lokalno: Numro e Dromesqo e Dživipnaskoro, Berš Personalo, Numro e Expresiakoro, Dori e Duhosqiri (vokale) thaj Personalitatea (konsoane). Tabela pitagorikani A–Z (A,J,S=1 … I,R=9), numre master 11/22/33 phandade kana kerel pes redukția e datakiri thaj e anavesqiri, Berš Personalo redusimo ke 1–9. Diakritikurja rumunikane si kalkulime sar e litera bazika (ă, â → A; î → I; ș, ț → S, T; thaj e variantura le sedilasa); Y si konsoana. O kalkulatoro sikavel e literen thaj e valorile so use lele thaj sikavel kana e metoda e separate redukciasa e dzesqiri/čhonesqiri/beršesqiri del aver rezultato.
- O kalkulatoro čhivel o Numro e Bijandimasqoro (o dzes redusimo, ažukerel ke 11, 22) thaj o Numro e Maturitatiakoro (Dromo e Dživipnaskoro + Expresia, ažukerel ke 11, 22, 33) — konvenții traditsionale, na masuri; e butonurja "Kopiaza e rezultatura" thaj "Čhiv ando jurnalo" (numa rezultatura numerike, bi anav thaj data) ačhon ando them.
- O kalkulatoro čhivel e valoria e anavesqiri ando sistemo Haldeakoro (tabela traditsionali pe sunetura, bi cifra 9; suma kompusa → redusimi), sikadi pašo Expresia pitagorikani, le literenqe detaliurja.
- Mod kalo automatiko (`prefers-color-scheme: dark`; kana printil, boldel pes pe paleta sviće).
- Rodipen bi diakritikurja; link direkto ke sekțiunea (`#calculator`, `#quiz`).
- Jurnalo save-isardo sar `.txt`; kviz le 10 pučhipnenqe le ordinosa e dendipnenqoro amestekato (Fisher–Yates).
- Printil (e sekțiunea aktuali), diel/kopiil o link, ekrano sasto, ekrano ververdo ačhado (kaj o brauzeros sikavel).

## Ghidosko e kheralesqo

1. Alosar jekh sekțiunea ando meniu (pe mobilo, thab ☰).
2. Dža prekal e nivelurja thaj e exercițiurja.
3. Ando "Kalkulatoro" ghiv o anav thaj/vaj e data e bijandimasqiri (formato e datakoro katar o selektori vaj `dzes.čhon.berš`), dikh o berš pale Berš Personalo thaj thab "Kalkuliz".
4. Ramo ande "Jurnalo" so dikhes thaj save-isar len sar `.txt` angla te phandes e pagina.
5. Ker "Pes-evaluarea"; "Pale kerav o test" amestekel e dendipnen.

## Privatitatea thaj rrețeaua

- Stocarea: na lel `localStorage`, `sessionStorage`, IndexedDB vaj cookie. O anav thaj e data ghide ando kalkulatoro ačhon ando them thaj na si bičhade thaj na si ikade.
- Rrețeaua: bi pučhipna anglal (bi fonturi, bi skriptura, bi fotografie, bi analitika). CSP `default-src 'none'` phandel e kontaktura. Nane linkuri anglal.
- Permisii: na mangel khanči kana lel pes; kana thabes e butonurja, ekrano sasto, wake lock, clipboard (kopiimos e linkosqo) thaj vibria pe mobilo ande o kviz šaj lelpe.

## Limiturja thaj ažukeripena

- E numerologia si simbolikano traditsia, le-i pale gândipe thaj amuzamentos. Nane sientifikane dovade kaj o anav vaj e data e bijandimasqiri hotărăl o karakteri, e relații vaj o bakht.
- O kontinuto na ladžarel e konsilio medikalo, psihologikano, juridikano vaj financiaro; ma ker hotărîri pale sastipe, love, relații vaj buti pe bazna jekha kalkulosqi.
- Nane jekh konvenția e kalkulosqi; aver surse šaj del aver rezultatura (tretimos e Y, e diakritikurenqo, e ordinosqo e redukciakoro).
- O orizin babilonikano e sistemosqo Haldeakoro thaj e direkto legătura e Pitagorasqi le sistemosa modernosa si atribuții traditsionale, na istorikane faktura konfirmime; o phenimos e praktikantenqoro rumunikane si informativo, bi evaluarea.

## Kerav lokalno / offline

Save-isar `index.html` thaj putar les ando brauzeros; kerel buti bi internetosko.

## Numerologie vs. NumeroLogIA: kurso vs. instrumento (2026-10-27)

Jekh cîni notă ando introducerea (8 čhiba) sicavel e diferența thaj del link pe e phrala aplicația: **Numerologie si kurso** (lesqo kalkulatoro si edukativno), kana **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) si instrumento** vash jekh portreto numerikano sasto (ciklurja, kompatibilitatea, BaZi thaj aver). Si aplicații komplementare, separate: **na si lenge ađunime** thaj ni jekh kontinuto na si ikado.

## Licența

MIT — dikh o file LICENSE.

## Istoria / Lista e ineđarimasqiri

### 1.3.6 — 2026-10-23

Audito: ando kalkulatoro, jekh anav bi vokale (vaj bi konsoane) sikada o mulo kheiv "m0" sar o sicipen e Dori e Duhosqiri / Personalitatea 0; akana sikavel jekh notă prelukrime ande sa e 8 čhiba (prelukrimos mašinako, na verificimo katar manuša so vorbin la čhiba sar dajaki).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: ținte tactile thaj minimum mărimea e textosqiri; ținte tactile thaj mărimea e textosqiri koriđime.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, apărare kontra clickjacking

### 1.3.2 — 2026-10-22
- E kutii nativa confirm()/prompt() e brauzerosqe si bolde le dialogurjenqe pesqe prelukrime ande 8 čhiba (čistimos e jurnalosqo, kopiimos manualo e linkosqo thaj e rezultatenqo).

### 1.2.0 — 2026-10-19
- Link opțional "Analiza lungită ande NumeroLogIA" (tab nevo, `rel="noopener noreferrer"`), numa pe klik expliciti: o anav thaj e data e bijandimasqiri ikljon ando fragmento `#` e adresakoro NumeroLogIA (na si bičhade pe rrețeaua, ama ačhon ando istoria e brauzerosqiri); jekh notă vizibilo paše o link. O phenimos "na si bičhado khate" si ađukerdo.

### 1.1.0 — 2026-10-14
- Backup thaj etichetarea e datenqiri (fff-kit).

### 1.0.0 — 2026-10-12
- E versia thaj e data e agoruni actualizarea si sikade ande aplicația (ando footer).

### 11 oktombri 2026 (runda 7)
- Nevo: mod kalo (e paleta lelas `--ink` thaj sar fondo; e fondurja fikse si mutate pe `--navy`, thaj o printil mukhel e paleta sviće); testimo le axe-core pe sa e 13 sekțiunea, ande schemi sviće thaj kale, la 1280 thaj 360 px.
- Nevo: e valoria Haldeakeri e anavesqiri ando kalkulatoro.
- Koriđimo: ordinos e titlurenqo ande "Aplicații practike" (h2 → h4; axe `heading-order`).

### 11 oktombri 2026 (runda 6)
- Siguranța: CSP `script-src` pala hash-i sha256 e jekhe skriptosqo, bi `'unsafe-inline'` vash skriptura.
- Čhivdo: Numro e Bijandimasqoro thaj Numro e Maturitatiakoro ando kalkulatoro; kopiimos e rezultatenqo thaj čhivimos len ando Jurnalo.

### 11 oktombri 2026
- Koriđimo: i pagina si akana le titlo nivelosqo 1 ando than e baro (pe mobilo o meniu laterali si garuvdo, ađi o titlo andar o meniu na bešelas ando kalkulo); o titlo andar o meniu si element dekorativo le ađi dikhipnaha. 0 violații axe-core la 1280 thaj 360 px.
- Verificimo: o kalkulatoro lel o berš aktualo kalkulimo dinamikano (Berš Personalo 2026 pe 11.10.2026).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Kurso rumunikane čhibasa, ande jekh file, offline, pe numerologia (traditsii Pitagorakere, Haldeakere, Kabalistikane) kalkulatorosa lokalno vash o dromo e dživipnaskoro, o berš personalo thaj e numre e anavesqe (expresia, dori e duhosqiri, personalitatea), so lel e numre master thaj e diakritikurja rumunikane. Bi stocarea, bi pučhipna anglal, bi telemetria. Sikado sar traditsia thaj amuzamentos bi sientifikano dovada; na ladžarel o konsilio profesionalo. Licența: MIT (dikh o file LICENSE).
