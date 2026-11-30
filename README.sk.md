# Numerológia — interaktívny kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; vysvetľuje rozdiel medzi kurzom a nástrojom a odkazuje na NumeroLogIA · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurz numerológie v rumunčine (pytagorejský, chaldejský a kabalistický systém) s lokálnou kalkulačkou v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/Numerologie/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Interaktívny kurz numerológie ako symbolickej tradície: história, štyri úrovne (základné čísla, numerológia mena, porovnanie systémov, cykly a kompatibility), cvičenia, porovnávacia príloha, slovník pojmov, denník, sebahodnotenie a kalkulačka, ktorá uplatňuje pravidlá z kurzu. Numerológia je prezentovaná ako tradícia a zábava, bez vedeckého overenia.

## Funkcie

Sekcie: Úvod, História, štyri úrovne, Praktické uplatnenie, Kalkulačka, Porovnanie tradícií, Slovník pojmov, Denník, Sebahodnotenie.

Overené v kóde a otestované v prehliadači:
- Lokálna kalkulačka: číslo životnej cesty (Life Path Number), osobný rok, číslo vyjadrenia, túžba duše (samohlásky) a osobnosť (spoluhlásky). Pytagorejská tabuľka A–Z (A,J,S=1 … I,R=9), hlavné čísla 11/22/33 sa pri redukcii dátumu a mena zachovávajú, osobný rok sa redukuje na 1–9. Rumunské diakritické znamienka sa počítajú ako základné písmeno (ă, â → A; î → I; ș, ț → S, T; a varianty s cedillou); Y je spoluhláska. Kalkulačka zobrazuje použité písmená a hodnoty a upozorňuje, keď metóda so samostatnou redukciou dňa/mesiaca/roka dáva iný výsledok.
- Kalkulačka pridáva číslo narodenín (deň zredukovaný so zastavením na 11, 22) a číslo zrelosti (číslo životnej cesty + číslo vyjadrenia so zastavením na 11, 22, 33) — tradičné konvencie, nie merania; tlačidlá „Kopírovať výsledky“ a „Pridať do denníka“ (iba číselné výsledky, bez mena a dátumu) zostávajú na stránke.
- Kalkulačka pridáva hodnotu mena v chaldejskom systéme (tradičná tabuľka založená na zvuku, bez číslice 9; zložený súčet → zredukovaný), zobrazenú vedľa pytagorejského čísla vyjadrenia, s podrobne rozpísanými písmenami.
- Automatický tmavý režim (`prefers-color-scheme: dark`; pri tlači sa vráti na svetlú paletu).
- Vyhľadávanie nezávislé od diakritiky; priamy odkaz na sekcie (`#calculator`, `#quiz`).
- Denník na stiahnutie ako `.txt`; kvíz s 10 otázkami s náhodným poradím odpovedí (Fisher–Yates).
- Tlač (aktuálnej sekcie), zdieľanie/kopírovanie odkazu, celá obrazovka, ponechanie obrazovky zapnutej (kde to prehliadač podporuje).

## Príručka používateľa

1. Vyberte sekciu z ponuky (v mobile ťuknite na ☰).
2. Prejdite úrovne a cvičenia.
3. V „Kalkulačke“ zadajte meno a/alebo dátum narodenia (formát dátumu z výberu alebo `deň.mesiac.rok`), skontrolujte rok pre osobný rok a stlačte „Vypočítať“.
4. Svoje postrehy zapíšte do „Denníka“ a pred zatvorením stránky ich stiahnite ako `.txt`.
5. Absolvujte „Sebahodnotenie“; „Zopakovať test“ zamieša odpovede.

## Súkromie a sieť

- Úložisko: nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani cookies. Meno a dátum zadané v kalkulačke zostávajú na stránke a nie sú ani odosielané, ani ukladané.
- Sieť: žiadne externé požiadavky (žiadne písma, skripty, obrázky, analytika). CSP `default-src 'none'` blokuje pripojenia. Neexistujú žiadne externé odkazy.
- Oprávnenia: pri načítaní nič nežiada; pri stlačení tlačidiel sa môžu použiť celá obrazovka, wake lock, schránka (kopírovanie odkazu) a vibrácie v mobile počas kvízu.

## Obmedzenia a upozornenia

- Numerológia je symbolická tradícia používaná na zamyslenie a zábavu. Neexistuje vedecký dôkaz, že meno alebo dátum narodenia určuje charakter, vzťahy alebo osud.
- Obsah nenahrádza lekárske, psychologické, právne ani finančné poradenstvo; nerobte rozhodnutia o zdraví, peniazoch, vzťahoch alebo zamestnaní na základe výpočtu.
- Neexistuje jediná výpočtová konvencia; iné zdroje môžu dávať odlišné výsledky (zaobchádzanie s Y, s diakritikou, poradie redukcie).
- Babylonský pôvod chaldejského systému a priama súvislosť Pytagora s moderným systémom sú tradičné pripisovania, nie potvrdené historické fakty; zmienka o rumunských praktikoch je informatívna, bez hodnotenia.

## Lokálne / offline spustenie

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Numerologie vs. NumeroLogIA: kurz vs. nástroj (2026-10-27)

Krátka poznámka v úvode (8 jazykov) vysvetľuje rozdiel a odkazuje na súrodeneckú aplikáciu: **Numerologie je kurz** (jeho kalkulačka je vzdelávacia), zatiaľ čo **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) je nástroj** na úplný číselný portrét (cykly, kompatibilita, BaZi a ďalšie). Sú to doplnkové, samostatné aplikácie: **neboli zlúčené** a žiadny obsah nebol odstránený.

## Licencia

MIT — pozri súbor LICENSE.

## História / Zoznam zmien

### 1.3.6 — 2026-10-23

Audit: v kalkulačke meno bez samohlások (alebo bez spoluhlások) zobrazovalo ako význam čísla 0 pre túžbu duše / osobnosť surový kľúč „m0“; teraz zobrazuje preloženú poznámku vo všetkých 8 jazykoch (strojový preklad, nekontrolovaný rodenými hovorcami).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.3.2 — 2026-10-22
- Natívne okná prehliadača confirm()/prompt() nahradené vlastnými dialógmi preloženými do 8 jazykov (vymazanie denníka, ručné kopírovanie odkazu a výsledkov).

### 1.2.0 — 2026-10-19
- Voliteľný odkaz „Rozšírená analýza v NumeroLogIA“ (nová karta, `rel="noopener noreferrer"`), iba po výslovnom kliknutí: meno a dátum narodenia sa objavia vo fragmente `#` adresy NumeroLogIA (neposielajú sa cez sieť, ale zostávajú v histórii prehliadača); vedľa odkazu je viditeľná poznámka. Tvrdenie „nikam sa neodosiela“ bolo zodpovedajúcim spôsobom upravené.

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta).

### 11. október 2026 (kolo 7)
- Nové: tmavý režim (paleta používala `--ink` aj ako pozadie; pevné pozadia presunuté na `--navy` a tlač vynucuje svetlú paletu); testované pomocou axe-core na všetkých 13 sekciách, v svetlej a tmavej schéme, pri 1280 a 360 px.
- Nové: chaldejská hodnota mena v kalkulačke.
- Opravené: poradie nadpisov v „Praktickom uplatnení“ (h2 → h4; axe `heading-order`).

### 11. október 2026 (kolo 6)
- Bezpečnosť: CSP `script-src` pomocou hashu sha256 jediného skriptu, bez `'unsafe-inline'` pre skripty.
- Pridané: číslo narodenín a číslo zrelosti v kalkulačke; kopírovanie výsledkov a ich pridávanie do Denníka.

### 11. október 2026
- Opravené: stránka má teraz nadpis prvej úrovne v hlavnej oblasti (v mobile je bočná ponuka skrytá, takže nadpis v ponuke sa už nepočítal); nadpis v ponuke je dekoratívny prvok s rovnakým vzhľadom. 0 porušení axe-core pri 1280 a 360 px.
- Overené: kalkulačka používa aktuálny rok vypočítaný dynamicky (osobný rok 2026 dňa 11.10.2026).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Offline kurz numerológie v jedinom súbore v rumunčine (pytagorejská, chaldejská, kabalistická tradícia) s lokálnou kalkulačkou čísla životnej cesty, osobného roka a čísel mena (vyjadrenie, túžba duše, osobnosť), ktorá spracúva hlavné čísla a rumunské diakritické znamienka. Bez ukladania, bez externých požiadaviek, bez telemetrie. Prezentovaná ako tradícia a zábava bez vedeckého overenia; nenahrádza odborné poradenstvo. Licencia: MIT (pozri súbor LICENSE).
