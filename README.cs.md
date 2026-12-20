# Numerologie — interaktivní kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní; vysvětluje rozdíl mezi kurzem a nástrojem a odkazuje na NumeroLogIA · **Offline:** úplně (bez síťových požadavků)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurz numerologie v rumunštině (pythagorejský, chaldejský a kabalistický systém) s lokální kalkulačkou v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/Numerologie/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Interaktivní kurz numerologie jako symbolické tradice: historie, čtyři úrovně (základní čísla, numerologie jména, srovnání systémů, cykly a kompatibility), cvičení, srovnávací příloha, slovník pojmů, deník, sebehodnocení a kalkulačka, která uplatňuje pravidla z kurzu. Numerologie je prezentována jako tradice a zábava, bez vědeckého ověření.

## Funkce

Sekce: Úvod, Historie, čtyři úrovně, Praktické aplikace, Kalkulačka, Srovnání tradic, Slovník pojmů, Deník, Sebehodnocení.

Ověřeno v kódu a otestováno v prohlížeči:
- Lokální kalkulačka: číslo životní cesty (Life Path Number), osobní rok, číslo vyjádření, touha duše (samohlásky) a osobnost (souhlásky). Pythagorejská tabulka A–Z (A,J,S=1 … I,R=9), hlavní čísla 11/22/33 se při redukci data a jména zachovávají, osobní rok se redukuje na 1–9. Rumunská diakritika se počítá jako základní písmeno (ă, â → A; î → I; ș, ț → S, T; a varianty s cedillou); Y je souhláska. Kalkulačka zobrazuje použitá písmena a hodnoty a upozorňuje, když metoda se samostatnou redukcí dne/měsíce/roku dává jiný výsledek.
- Kalkulačka přidává číslo narozenin (den zredukovaný se zastavením na 11, 22) a číslo zralosti (životní cesta + vyjádření, se zastavením na 11, 22, 33) — tradiční konvence, nikoli měření; tlačítka „Kopírovat výsledky“ a „Přidat do deníku“ (pouze číselné výsledky, bez jména a data) zůstávají na stránce.
- Kalkulačka přidává hodnotu jména v chaldejském systému (tradiční tabulka založená na zvuku, bez číslice 9; složený součet → zredukovaný), zobrazenou vedle pythagorejského čísla vyjádření, s podrobně rozepsanými písmeny.
- Automatický tmavý režim (`prefers-color-scheme: dark`; při tisku se vrací ke světlé paletě).
- Vyhledávání nezávislé na diakritice; přímý odkaz na sekce (`#calculator`, `#quiz`).
- Deník ke stažení jako `.txt`; kvíz s 10 otázkami s náhodným pořadím odpovědí (Fisher–Yates).
- Tisk (aktuální sekce), sdílení/kopírování odkazu, celá obrazovka, udržení obrazovky zapnuté (kde to prohlížeč podporuje).

## Uživatelská příručka

1. Vyberte sekci z nabídky (v mobilu klepněte na ☰).
2. Projděte úrovně a cvičení.
3. V „Kalkulačce“ zadejte jméno a/nebo datum narození (formát data z výběru nebo `den.měsíc.rok`), zkontrolujte rok pro osobní rok a stiskněte „Vypočítat“.
4. Své postřehy zapište do „Deníku“ a před zavřením stránky je stáhněte jako `.txt`.
5. Absolvujte „Sebehodnocení“; „Opakovat test“ zamíchá odpovědi.

## Soukromí a síť

- Úložiště: nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies. Jméno a datum zadané v kalkulačce zůstávají na stránce a nejsou ani odesílány, ani ukládány.
- Síť: žádné externí požadavky (žádná písma, skripty, obrázky, analytika). CSP `default-src 'none'` blokuje připojení. Neexistují žádné externí odkazy.
- Oprávnění: při načtení nic nežádá; při stisku tlačítek mohou být použity celá obrazovka, wake lock, schránka (kopírování odkazu) a vibrace v mobilu během kvízu.

## Omezení a upozornění

- Numerologie je symbolická tradice, používaná k zamyšlení a pro zábavu. Neexistuje vědecký důkaz, že jméno nebo datum narození určuje charakter, vztahy nebo osud.
- Obsah nenahrazuje lékařskou, psychologickou, právní ani finanční radu; nečiňte rozhodnutí o zdraví, penězích, vztazích nebo zaměstnání na základě výpočtu.
- Neexistuje jediná výpočetní konvence; jiné zdroje mohou dávat odlišné výsledky (zacházení s Y, s diakritikou, pořadí redukce).
- Babylonský původ chaldejského systému a přímá souvislost Pythagora s moderním systémem jsou tradiční připisování, nikoli potvrzená historická fakta; zmínka o rumunských prakticích je informativní, bez hodnocení.

## Lokální / offline spuštění

Stáhněte si `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Numerologie vs. NumeroLogIA: kurz vs. nástroj (2026-10-27)

Krátká poznámka v úvodu (8 jazyků) vysvětluje rozdíl a odkazuje na sourozeneckou aplikaci: **Numerologie je kurz** (její kalkulačka je vzdělávací), zatímco **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) je nástroj** pro úplný číselný portrét (cykly, kompatibilita, BaZi a další). Jsou to doplňující se, samostatné aplikace: **nebyly sloučeny** a žádný obsah nebyl odstraněn.

## Licence

MIT — viz soubor LICENSE.

## Historie / Seznam změn

### 1.3.6 — 2026-10-23

Audit: v kalkulačce jméno bez samohlásek (nebo bez souhlásek) zobrazovalo jako význam čísla 0 pro touhu duše / osobnost surový klíč „m0“; nyní zobrazuje přeloženou poznámku ve všech 8 jazycích (strojový překlad, nekontrolovaný rodilými mluvčími).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy a velikost textu opraveny.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.3.2 — 2026-10-22
- Nativní okna prohlížeče confirm()/prompt() nahrazena vlastními dialogy přeloženými do 8 jazyků (vymazání deníku, ruční kopírování odkazu a výsledků).

### 1.2.0 — 2026-10-19
- Volitelný odkaz „Rozšířená analýza v NumeroLogIA“ (nová karta, `rel="noopener noreferrer"`), pouze po výslovném kliknutí: jméno a datum narození se objeví ve fragmentu `#` adresy NumeroLogIA (neposílají se po síti, ale zůstávají v historii prohlížeče); vedle odkazu je viditelná poznámka. Tvrzení „nikam se neodesílá“ bylo odpovídajícím způsobem upraveno.

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 1.0.0 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (patička).

### 11. října 2026 (kolo 7)
- Nové: tmavý režim (paleta používala `--ink` i jako pozadí; pevná pozadí přesunuta na `--navy` a tisk vynucuje světlou paletu); testováno pomocí axe-core na všech 13 sekcích, ve světlém i tmavém schématu, při 1280 a 360 px.
- Nové: chaldejská hodnota jména v kalkulačce.
- Opraveno: pořadí nadpisů v „Praktických aplikacích“ (h2 → h4; axe `heading-order`).

### 11. října 2026 (kolo 6)
- Bezpečnost: CSP `script-src` pomocí hashe sha256 jediného skriptu, bez `'unsafe-inline'` pro skripty.
- Přidáno: číslo narozenin a číslo zralosti v kalkulačce; kopírování výsledků a jejich přidání do Deníku.

### 11. října 2026
- Opraveno: stránka má nyní nadpis první úrovně v hlavní oblasti (v mobilu je boční nabídka skrytá, takže nadpis v nabídce se již nepočítal); nadpis v nabídce je dekorativní prvek se stejným vzhledem. 0 porušení axe-core při 1280 a 360 px.
- Ověřeno: kalkulačka používá aktuální rok vypočítaný dynamicky (osobní rok 2026 dne 11.10.2026).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Offline kurz numerologie v jediném souboru v rumunštině (pythagorejská, chaldejská, kabalistická tradice) s lokální kalkulačkou čísla životní cesty, osobního roku a čísel jména (vyjádření, touha duše, osobnost), která zpracovává hlavní čísla a rumunskou diakritiku. Bez ukládání, bez externích požadavků, bez telemetrie. Prezentována jako tradice a zábava bez vědeckého ověření; nenahrazuje odbornou radu. Licence: MIT (viz soubor LICENSE).
