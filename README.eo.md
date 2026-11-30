# Numerologio — interaga kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; klarigas la diferencon kurso/ilo kaj ligas al NumeroLogIA · **Eksterrete:** plena (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurso en la rumana pri numerologio (pitagorea, kaldea kaj kabalisma sistemoj), kun loka kalkulilo, en unu sola HTML-dosiero.

**Retejo vive:** https://chiuta.github.io/Numerologie/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Interaga kurso pri numerologio kiel simbola tradicio: historio, kvar niveloj (bazaj nombroj, numerologio de nomoj, komparo de sistemoj, cikloj kaj kongruoj), ekzercoj, kompara apendico, vortareto, taglibro, mem-taksado kaj kalkulilo, kiu aplikas la regulojn de la kurso. Numerologio estas prezentata kiel tradicio kaj amuzo, sen scienca validigo.

## Funkcioj

Sekcioj: Enkonduko, Historio, la kvar niveloj, Praktikaj aplikoj, Kalkulilo, Komparo de tradicioj, Vortareto, Taglibro, Mem-taksado.

Kontrolite en la kodo kaj testite en la retumilo:
- Loka kalkulilo: Vojnombro de la vivo, Persona Jaro, Esprima Nombro, Animdeziro (vokaloj) kaj Personeco (konsonantoj). Pitagorea tabelo A–Z (A,J,S=1 … I,R=9), ĉefaj nombroj 11/22/33 konservataj dum la redukto de la dato kaj de la nomo, Persona Jaro reduktata al 1–9. Rumanaj diakritaĵoj estas kalkulataj kiel la baza litero (ă, â → A; î → I; ș, ț → S, T; kaj la variantoj kun cedilo); Y estas konsonanto. La kalkulilo montras la uzitajn literojn kaj valorojn kaj avertas, kiam la metodo kun aparta redukto de tago/monato/jaro donas alian rezulton.
- La kalkulilo aldonas la Naskiĝtagan Nombron (la tago reduktita, haltante ĉe 11, 22) kaj la Matureco-Nombron (Vojnombro + Esprimo, haltante ĉe 11, 22, 33) — tradiciaj konvencioj, ne mezuroj; la butonoj "Kopii rezultojn" kaj "Aldoni al taglibro" (nur nombraj rezultoj, sen nomo aŭ dato) restas sur la paĝo.
- La kalkulilo aldonas la valoron de la nomo en la kaldea sistemo (tradicia tabelo bazita sur sono, sen la cifero 9; kunmetita sumo → reduktita), montratan apud la pitagorea Esprimo, kun detalaj literoj.
- Aŭtomata malhela reĝimo (`prefers-color-scheme: dark`; dum presado ĝi revenas al la hela paletro).
- Serĉado ne sentema al diakritaĵoj; rekta ligilo al sekcioj (`#calculator`, `#quiz`).
- Taglibro elŝutebla kiel `.txt`; kvizo kun 10 demandoj kun miksita ordo de la respondoj (Fisher–Yates).
- Presado (la nuna sekcio), kunhavigo/kopiado de la ligilo, plena ekrano, maldormigo de la ekrano (kie la retumilo subtenas ilin).

## Uzogvidilo

1. Elektu sekcion el la menuo (en poŝtelefono, tuŝu ☰).
2. Trairu la nivelojn kaj la ekzercojn.
3. En "Kalkulilo" enigu la nomon kaj/aŭ la naskiĝdaton (dataformato el la elektilo aŭ `tago.monato.jaro`), kontrolu la jaron por la Persona Jaro kaj premu "Kalkuli".
4. Skribu viajn rimarkojn en la "Taglibro" kaj elŝutu ilin kiel `.txt` antaŭ ol fermi la paĝon.
5. Faru la "Mem-taksadon"; "Refari la teston" miksas la respondojn.

## Privateco kaj reto

- Konservado: ĝi ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn. La nomo kaj la dato enigitaj en la kalkulilo restas sur la paĝo kaj estas nek sendataj nek konservataj.
- Reto: neniuj eksteraj petoj (neniuj tiparoj, skriptoj, bildoj, analizo). CSP `default-src 'none'` blokas konektojn. Ne ekzistas eksteraj ligiloj.
- Permesoj: ĝi petas nenion dum ŝargo; kiam vi premas butonojn, povas esti uzataj plena ekrano, wake lock, poŝo (kopiado de la ligilo) kaj vibrado en poŝtelefono dum la kvizo.

## Limoj kaj avertoj

- Numerologio estas simbola tradicio, uzata por pripensado kaj amuzo. Ne ekzistas scienca pruvo, ke la nomo aŭ la naskiĝdato determinas karakteron, rilatojn aŭ destinon.
- La enhavo ne anstataŭas medicinan, psikologian, juran aŭ financan konsilon; ne prenu decidojn pri sano, mono, rilatoj aŭ dungado surbaze de kalkulo.
- Ne ekzistas unu sola kalkul-konvencio; aliaj fontoj povas doni malsamajn rezultojn (traktado de Y, de diakritaĵoj, ordo de redukto).
- La babilona deveno de la kaldea sistemo kaj la rekta ligo de Pitagoro kun la moderna sistemo estas tradiciaj atribuoj, ne konfirmitaj historiaj faktoj; la mencio de rumanaj praktikantoj estas informa, sen taksado.

## Lokan / eksterrete funkciigo

Elŝutu `index.html` kaj malfermu ĝin en la retumilo; ĝi funkcias sen interreto.

## Numerologie kontraŭ NumeroLogIA: kurso kontraŭ ilo (2026-10-27)

Mallonga noto en la enkonduko (8 lingvoj) klarigas la diferencon kaj ligas al la gefrata aplikaĵo: **Numerologie estas kurso** (ĝia kalkulilo estas eduka), dum **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) estas ilo** por plena nombra portreto (cikloj, kongruo, BaZi kaj pli). Ili estas komplementaj, apartaj aplikaĵoj: **ili ne estis kunfanditaj** kaj neniu enhavo estis forigita.

## Licenco

MIT — vidu la dosieron LICENSE.

## Historio / Ŝanĝoprotokolo

### 1.3.6 — 2026-10-23

Revizio: en la kalkulilo, nomo sen vokaloj (aŭ sen konsonantoj) montris la krudan ŝlosilon "m0" kiel signifon de la nombro 0 de Animdeziro / Personeco; nun ĝi montras tradukitan noton en ĉiuj 8 lingvoj (maŝintradukado, ne kontrolita de denaskaj parolantoj).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: tuŝareoj kaj minimuma teksta grandeco; tuŝareoj kaj teksta grandeco korektitaj.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.3.2 — 2026-10-22
- Denaskaj retumilaj skatoloj confirm()/prompt() anstataŭitaj per propraj dialogoj tradukitaj en 8 lingvojn (forigo de la taglibro, mana kopiado de la ligilo kaj de rezultoj).

### 1.2.0 — 2026-10-19
- Nedeviga ligilo "Plilarĝigita analizo en NumeroLogIA" (nova langeto, `rel="noopener noreferrer"`), nur per eksplicita alklako: la nomo kaj la naskiĝdato aperas en la fragmento `#` de la adreso de NumeroLogIA (ili ne estas senditaj tra la reto, sed restas en la retumila historio); videbla noto apud la ligilo. La aserto "ne sendata ien" estis korektita laŭe.

### 1.1.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedlinio).

### 11 oktobro 2026 (7-a rondo)
- Nova: malhela reĝimo (la paletro uzis `--ink` ankaŭ kiel fonon; fiksaj fonoj movitaj al `--navy`, kaj presado trudas la helan paletron); testite per axe-core en ĉiuj 13 sekcioj, en helaj kaj malhelaj skemoj, je 1280 kaj 360 px.
- Nova: la kaldea valoro de la nomo en la kalkulilo.
- Riparita: ordo de la titoloj en "Praktikaj aplikoj" (h2 → h4; axe `heading-order`).

### 11 oktobro 2026 (6-a rondo)
- Sekureco: CSP `script-src` per sha256-haketo de la sola skripto, sen `'unsafe-inline'` por skriptoj.
- Aldonita: Naskiĝtaga Nombro kaj Matureco-Nombro en la kalkulilo; kopiado de rezultoj kaj aldono al la Taglibro.

### 11 oktobro 2026
- Riparita: la paĝo nun havas titolon de nivelo 1 en la ĉefa areo (en poŝtelefono la flanka menuo estas kaŝita, do la titolo en la menuo ne plu kalkuliĝis); la titolo en la menuo estas dekora elemento kun sama aspekto. 0 malobservoj de axe-core je 1280 kaj 360 px.
- Kontrolita: la kalkulilo uzas la nunan jaron kalkulitan dinamike (Persona Jaro 2026 je 11.10.2026).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Unu-dosiera, eksterreta kurso en la rumana pri numerologio (pitagorea, kaldea, kabalisma tradicioj) kun loka kalkulilo por vojnombro de la vivo, persona jaro kaj nomaj nombroj (esprimo, animdeziro, personeco), kiu traktas ĉefajn nombrojn kaj rumanajn diakritaĵojn. Neniu konservado, neniuj eksteraj petoj, neniu telemetrio. Prezentita kiel tradicio kaj amuzo sen scienca validigo; ne anstataŭas profesian konsilon. Licenco: MIT (vidu la dosieron LICENSE).
