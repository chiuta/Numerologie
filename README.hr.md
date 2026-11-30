# Numerologija — interaktivni tečaj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna; objašnjava razliku između tečaja i alata te upućuje na NumeroLogIA · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tečaj numerologije na rumunjskom jeziku (pitagorejski, kaldejski i kabalistički sustav) s lokalnim kalkulatorom, u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/Numerologie/

![Snimka zaslona](screenshot.en.png)

## Što je to

Interaktivni tečaj o numerologiji kao simboličkoj tradiciji: povijest, četiri razine (temeljni brojevi, numerologija imena, usporedba sustava, ciklusi i kompatibilnosti), vježbe, usporedni dodatak, pojmovnik, dnevnik, samoprocjena i kalkulator koji primjenjuje pravila iz tečaja. Numerologija je predstavljena kao tradicija i zabava, bez znanstvene potvrde.

## Značajke

Odjeljci: Uvod, Povijest, četiri razine, Praktične primjene, Kalkulator, Usporedba tradicija, Pojmovnik, Dnevnik, Samoprocjena.

Provjereno u kodu i testirano u pregledniku:
- Lokalni kalkulator: broj životnog puta (Life Path Number), osobna godina, broj izražavanja, želja duše (samoglasnici) i osobnost (suglasnici). Pitagorejska tablica A–Z (A,J,S=1 … I,R=9), glavni brojevi 11/22/33 zadržavaju se pri svođenju datuma i imena, osobna godina svodi se na 1–9. Rumunjski dijakritički znakovi računaju se kao osnovno slovo (ă, â → A; î → I; ș, ț → S, T; i varijante s cedilom); Y je suglasnik. Kalkulator prikazuje upotrijebljena slova i vrijednosti te upozorava kada metoda s odvojenim svođenjem dana/mjeseca/godine daje drukčiji rezultat.
- Kalkulator dodaje broj rođendana (dan sveden, uz zaustavljanje na 11, 22) i broj zrelosti (životni put + izražavanje, uz zaustavljanje na 11, 22, 33) — tradicionalne konvencije, a ne mjerenja; tipke „Kopiraj rezultate” i „Dodaj u dnevnik” (samo brojčani rezultati, bez imena i datuma) ostaju na stranici.
- Kalkulator dodaje vrijednost imena u kaldejskom sustavu (tradicionalna tablica temeljena na zvuku, bez znamenke 9; složeni zbroj → sveden), prikazanu uz pitagorejski broj izražavanja, s detaljno prikazanim slovima.
- Automatski tamni način (`prefers-color-scheme: dark`; pri ispisu vraća se na svijetlu paletu).
- Pretraživanje neosjetljivo na dijakritike; izravna poveznica na odjeljke (`#calculator`, `#quiz`).
- Dnevnik koji se može preuzeti kao `.txt`; kviz od 10 pitanja s promiješanim redoslijedom odgovora (Fisher–Yates).
- Ispis (trenutnog odjeljka), dijeljenje/kopiranje poveznice, cijeli zaslon, održavanje zaslona uključenim (gdje to preglednik podržava).

## Korisnički vodič

1. Odaberite odjeljak iz izbornika (na mobitelu dodirnite ☰).
2. Prođite razine i vježbe.
3. U „Kalkulatoru” unesite ime i/ili datum rođenja (format datuma iz birača ili `dan.mjesec.godina`), provjerite godinu za osobnu godinu i pritisnite „Izračunaj”.
4. Svoja zapažanja zapišite u „Dnevnik” i preuzmite ih kao `.txt` prije zatvaranja stranice.
5. Riješite „Samoprocjenu”; „Ponovi test” miješa odgovore.

## Privatnost i mreža

- Pohrana: ne koristi `localStorage`, `sessionStorage`, IndexedDB ni kolačiće. Ime i datum uneseni u kalkulator ostaju na stranici i nisu ni poslani ni spremljeni.
- Mreža: nema vanjskih zahtjeva (nema fontova, skripti, slika, analitike). CSP `default-src 'none'` blokira veze. Nema vanjskih poveznica.
- Dozvole: pri učitavanju ništa ne traži; kada pritisnete tipke, mogu se koristiti cijeli zaslon, wake lock, međuspremnik (kopiranje poveznice) i vibracija na mobitelu tijekom kviza.

## Ograničenja i upozorenja

- Numerologija je simbolička tradicija, koja se koristi za promišljanje i zabavu. Ne postoje znanstveni dokazi da ime ili datum rođenja određuju karakter, odnose ili sudbinu.
- Sadržaj ne zamjenjuje medicinski, psihološki, pravni ili financijski savjet; ne donosite odluke o zdravlju, novcu, odnosima ili zaposlenju na temelju izračuna.
- Ne postoji jedinstvena konvencija izračuna; drugi izvori mogu dati drukčije rezultate (tretman slova Y, dijakritika, redoslijed svođenja).
- Babilonsko podrijetlo kaldejskog sustava i izravna povezanost Pitagore s modernim sustavom tradicionalne su atribucije, a ne potvrđene povijesne činjenice; spominjanje rumunjskih praktičara informativno je, bez ocjenjivanja.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Numerologie naspram NumeroLogIA: tečaj naspram alata (2026-10-27)

Kratka napomena u uvodu (8 jezika) objašnjava razliku i upućuje na srodnu aplikaciju: **Numerologie je tečaj** (njegov kalkulator je edukativan), dok je **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) alat** za potpuni brojčani portret (ciklusi, kompatibilnost, BaZi i više). To su komplementarne, zasebne aplikacije: **nisu spojene** i nijedan sadržaj nije uklonjen.

## Licencija

MIT — pogledajte datoteku LICENSE.

## Povijest / Popis promjena

### 1.3.6 — 2026-10-23

Revizija: u kalkulatoru je ime bez samoglasnika (ili bez suglasnika) kao značenje broja 0 za želju duše / osobnost prikazivalo sirovi ključ „m0”; sada prikazuje prevedenu napomenu na svih 8 jezika (strojni prijevod, nije provjeren od izvornih govornika).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; dodirne površine i veličina teksta ispravljene.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.3.2 — 2026-10-22
- Izvorni okviri preglednika confirm()/prompt() zamijenjeni vlastitim dijalozima prevedenima na 8 jezika (brisanje dnevnika, ručno kopiranje poveznice i rezultata).

### 1.2.0 — 2026-10-19
- Neobavezna poveznica „Proširena analiza u NumeroLogIA” (nova kartica, `rel="noopener noreferrer"`), samo na izričit klik: ime i datum rođenja pojavljuju se u `#` fragmentu adrese NumeroLogIA (ne šalju se mrežom, ali ostaju u povijesti preglednika); uz poveznicu je vidljiva napomena. Tvrdnja „nigdje se ne šalje” u skladu s time je izmijenjena.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 2026-10-12
- Verzija i datum zadnjeg ažuriranja prikazani su u aplikaciji (podnožje).

### 11. listopada 2026. (krug 7)
- Novo: tamni način (paleta je koristila `--ink` i kao pozadinu; fiksne pozadine premještene su na `--navy`, a ispis nameće svijetlu paletu); testirano pomoću axe-core na svih 13 odjeljaka, u svijetloj i tamnoj shemi, pri 1280 i 360 px.
- Novo: kaldejska vrijednost imena u kalkulatoru.
- Ispravljeno: redoslijed naslova u „Praktičnim primjenama” (h2 → h4; axe `heading-order`).

### 11. listopada 2026. (krug 6)
- Sigurnost: CSP `script-src` putem sha256 hasha jedine skripte, bez `'unsafe-inline'` za skripte.
- Dodano: broj rođendana i broj zrelosti u kalkulatoru; kopiranje rezultata i dodavanje u Dnevnik.

### 11. listopada 2026.
- Ispravljeno: stranica sada ima naslov prve razine u glavnom području (na mobitelu je bočni izbornik skriven, pa se naslov u izborniku više nije računao); naslov u izborniku dekorativni je element istog izgleda. 0 povreda axe-core pri 1280 i 360 px.
- Provjereno: kalkulator koristi tekuću godinu izračunatu dinamički (osobna godina 2026. na 11.10.2026.).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Izvanmrežni tečaj u jednoj datoteci na rumunjskom jeziku o numerologiji (pitagorejska, kaldejska, kabalistička tradicija) s lokalnim kalkulatorom za životni put, osobnu godinu i brojeve imena (izražavanje, želja duše, osobnost), koji obrađuje glavne brojeve i rumunjske dijakritičke znakove. Bez pohrane, bez vanjskih zahtjeva, bez telemetrije. Predstavljena kao tradicija i zabava bez znanstvene potvrde; ne zamjenjuje stručni savjet. Licencija: MIT (pogledajte datoteku LICENSE).
