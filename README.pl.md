# Numerologia — interaktywny kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna; wyjaśnia różnicę między kursem a narzędziem i odsyła do NumeroLogIA · **Offline:** pełne (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurs numerologii w języku rumuńskim (system pitagorejski, chaldejski i kabalistyczny) z lokalnym kalkulatorem, w jednym pliku HTML.

**Działająca aplikacja:** https://chiuta.github.io/Numerologie/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Interaktywny kurs numerologii jako tradycji symbolicznej: historia, cztery poziomy (liczby podstawowe, numerologia imienia, porównanie systemów, cykle i kompatybilności), ćwiczenia, aneks porównawczy, słowniczek, dziennik, samoocena oraz kalkulator stosujący zasady z kursu. Numerologia jest przedstawiona jako tradycja i rozrywka, bez naukowego potwierdzenia.

## Funkcje

Sekcje: Wprowadzenie, Historia, cztery poziomy, Zastosowania praktyczne, Kalkulator, Porównanie tradycji, Słowniczek, Dziennik, Samoocena.

Zweryfikowane w kodzie i przetestowane w przeglądarce:
- Lokalny kalkulator: liczba drogi życia (Life Path Number), rok osobisty, liczba wyrazu, pragnienie duszy (samogłoski) i osobowość (spółgłoski). Pitagorejska tabela A–Z (A,J,S=1 … I,R=9), liczby mistrzowskie 11/22/33 są zachowywane przy redukcji daty i imienia, rok osobisty jest redukowany do 1–9. Rumuńskie znaki diakrytyczne są liczone jako litera podstawowa (ă, â → A; î → I; ș, ț → S, T; oraz warianty z cedillą); Y jest spółgłoską. Kalkulator pokazuje użyte litery i wartości oraz sygnalizuje, gdy metoda z oddzielną redukcją dnia/miesiąca/roku daje inny wynik.
- Kalkulator dodaje liczbę urodzin (dzień zredukowany, z zatrzymaniem na 11, 22) i liczbę dojrzałości (droga życia + wyraz, z zatrzymaniem na 11, 22, 33) — tradycyjne konwencje, a nie pomiary; przyciski „Kopiuj wyniki” i „Dodaj do dziennika” (tylko wyniki liczbowe, bez imienia i daty) pozostają na stronie.
- Kalkulator dodaje wartość imienia w systemie chaldejskim (tradycyjna tabela oparta na brzmieniu, bez cyfry 9; suma złożona → zredukowana), pokazaną obok pitagorejskiej liczby wyrazu, ze szczegółowo rozpisanymi literami.
- Automatyczny tryb ciemny (`prefers-color-scheme: dark`; przy drukowaniu wraca do jasnej palety).
- Wyszukiwanie niewrażliwe na znaki diakrytyczne; bezpośredni link do sekcji (`#calculator`, `#quiz`).
- Dziennik do pobrania jako `.txt`; quiz z 10 pytaniami z losową kolejnością odpowiedzi (Fisher–Yates).
- Drukowanie (bieżącej sekcji), udostępnianie/kopiowanie linku, pełny ekran, utrzymywanie włączonego ekranu (tam, gdzie przeglądarka to obsługuje).

## Instrukcja użytkownika

1. Wybierz sekcję z menu (na telefonie dotknij ☰).
2. Przejdź przez poziomy i ćwiczenia.
3. W „Kalkulatorze” wpisz imię i/lub datę urodzenia (format daty z selektora lub `dzień.miesiąc.rok`), sprawdź rok dla roku osobistego i naciśnij „Oblicz”.
4. Zapisz swoje spostrzeżenia w „Dzienniku” i pobierz je jako `.txt` przed zamknięciem strony.
5. Wykonaj „Samoocenę”; „Powtórz test” miesza odpowiedzi.

## Prywatność i sieć

- Przechowywanie: nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie. Imię i data wpisane w kalkulatorze pozostają na stronie i nie są ani wysyłane, ani zapisywane.
- Sieć: brak zewnętrznych żądań (brak czcionek, skryptów, obrazów, analityki). CSP `default-src 'none'` blokuje połączenia. Nie ma zewnętrznych linków.
- Uprawnienia: przy ładowaniu o nic nie prosi; po naciśnięciu przycisków mogą być użyte pełny ekran, wake lock, schowek (kopiowanie linku) i wibracje na telefonie podczas quizu.

## Ograniczenia i ostrzeżenia

- Numerologia jest tradycją symboliczną, używaną do refleksji i rozrywki. Nie ma naukowych dowodów, że imię lub data urodzenia determinuje charakter, relacje czy los.
- Treść nie zastępuje porady medycznej, psychologicznej, prawnej ani finansowej; nie podejmuj decyzji dotyczących zdrowia, pieniędzy, związków czy pracy na podstawie obliczeń.
- Nie istnieje jedna konwencja obliczeń; inne źródła mogą podawać inne wyniki (traktowanie Y, znaków diakrytycznych, kolejność redukcji).
- Babilońskie pochodzenie systemu chaldejskiego i bezpośredni związek Pitagorasa ze współczesnym systemem są tradycyjnymi przypisaniami, a nie potwierdzonymi faktami historycznymi; wzmianka o rumuńskich praktykach ma charakter informacyjny, bez oceny.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Numerologie a NumeroLogIA: kurs a narzędzie (2026-10-27)

Krótka uwaga we wprowadzeniu (8 języków) wyjaśnia różnicę i odsyła do siostrzanej aplikacji: **Numerologie jest kursem** (jego kalkulator ma charakter edukacyjny), natomiast **[NumeroLogIA](https://chiuta.github.io/NumeroLogIA/) jest narzędziem** do pełnego portretu liczbowego (cykle, kompatybilność, BaZi i więcej). Są to uzupełniające się, odrębne aplikacje: **nie zostały połączone** i żadna treść nie została usunięta.

## Licencja

MIT — zobacz plik LICENSE.

## Historia / Dziennik zmian

### 1.3.6 — 2026-10-23

Audyt: w kalkulatorze imię bez samogłosek (lub bez spółgłosek) wyświetlało surowy klucz „m0” jako znaczenie liczby 0 dla pragnienia duszy / osobowości; teraz wyświetla przetłumaczoną uwagę we wszystkich 8 językach (tłumaczenie maszynowe, niesprawdzone przez rodzimych użytkowników).

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; obszary dotykowe i rozmiar tekstu poprawione.

### 1.3.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.3.2 — 2026-10-22
- Natywne okna przeglądarki confirm()/prompt() zastąpiono własnymi oknami dialogowymi przetłumaczonymi na 8 języków (czyszczenie dziennika, ręczne kopiowanie linku i wyników).

### 1.2.0 — 2026-10-19
- Opcjonalny link „Rozszerzona analiza w NumeroLogIA” (nowa karta, `rel="noopener noreferrer"`), tylko po wyraźnym kliknięciu: imię i data urodzenia pojawiają się we fragmencie `#` adresu NumeroLogIA (nie są wysyłane przez sieć, ale pozostają w historii przeglądarki); obok linku widoczna uwaga. Stwierdzenie „nie jest nigdzie wysyłane” zostało odpowiednio zmienione.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i etykietowanie danych (fff-kit).

### 1.0.0 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka).

### 11 października 2026 (runda 7)
- Nowe: tryb ciemny (paleta używała `--ink` także jako tła; stałe tła przeniesiono na `--navy`, a drukowanie wymusza jasną paletę); przetestowano za pomocą axe-core na wszystkich 13 sekcjach, w jasnym i ciemnym schemacie, przy 1280 i 360 px.
- Nowe: chaldejska wartość imienia w kalkulatorze.
- Naprawiono: kolejność nagłówków w „Zastosowaniach praktycznych” (h2 → h4; axe `heading-order`).

### 11 października 2026 (runda 6)
- Bezpieczeństwo: CSP `script-src` za pomocą skrótu sha256 jedynego skryptu, bez `'unsafe-inline'` dla skryptów.
- Dodano: liczbę urodzin i liczbę dojrzałości w kalkulatorze; kopiowanie wyników i dodawanie ich do Dziennika.

### 11 października 2026
- Naprawiono: strona ma teraz nagłówek pierwszego poziomu w obszarze głównym (na telefonie menu boczne jest ukryte, więc nagłówek w menu przestał być liczony); nagłówek w menu jest elementem dekoracyjnym o tym samym wyglądzie. 0 naruszeń axe-core przy 1280 i 360 px.
- Zweryfikowano: kalkulator używa bieżącego roku obliczanego dynamicznie (rok osobisty 2026 w dniu 11.10.2026).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Jednoplikowy kurs offline w języku rumuńskim o numerologii (tradycja pitagorejska, chaldejska, kabalistyczna) z lokalnym kalkulatorem drogi życia, roku osobistego i liczb imienia (wyraz, pragnienie duszy, osobowość), obsługujący liczby mistrzowskie i rumuńskie znaki diakrytyczne. Bez przechowywania, bez zewnętrznych żądań, bez telemetrii. Przedstawiona jako tradycja i rozrywka bez naukowego potwierdzenia; nie zastępuje profesjonalnej porady. Licencja: MIT (zobacz plik LICENSE).
