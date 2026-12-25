# VE-Teacher

Wirtualny nauczyciel matematyki po polsku. Cała aplikacja to jeden plik `index.html`, bez budowania i zależności. Obok są tylko pliki do instalacji na telefonie (`sw.js`, `manifest.webmanifest`, ikony, `.htaccess`).

- Testy: `node testy/uruchom.js`, jedna grupa: `--tylko=trening`, zrzuty: `--zrzuty`. Uruchamiaj po każdej zmianie, bezpośrednio, bez agenta. Wymagają Playwright.
- Wersja: `node narzedzia/wersja.js`. Paczka na hosting: `node narzedzia/paczka.js` (sama uruchamia testy), wynik to `pobierz/ve-teacher.zip`, trzymany w repozytorium.
- Po każdej nowej wersji zrób paczkę i daj użytkownikowi od razu zip oraz stały link: https://github.com/czwartynski/ve-teacher/raw/main/pobierz/ve-teacher.zip
- Postać aplikacji to ołówek w okularach. Bez sowy, bo kojarzy się z Duolingo.
- `index.html` jest długi: szukaj po komentarzach `/* ---------- nazwa ---------- */` i czytaj fragmenty, nie całość.
- Widoki: Rozwiąż, Zeszyt, Nauka, Trening, Zapisane, przełączane przez `#rozwiaz`, `#zeszyt`, `#nauka`, `#trening`, `#zapisane`.
- Nauka działa bez AI i bez sieci. Lekcje są w `LEK`, zadania w `GEN[id](trudność 0-2)`, prostsze wyjaśnienia w `PROSTO`, wyjaśnienia kroków kalkulatora w `WHY`. Nowa lekcja musi mieć wpis w `LEK`, `GEN` i `PROSTO`. Wielomiany liczone są na dokładnych ułamkach (BigInt), nie na liczbach zmiennoprzecinkowych.
- Nauka ma trzy tryby (`mode`): `5` dla dziecka (dział `maluch`, obrazki, wybór z przycisków, a trudne tematy tylko przez `PROSTO`), `s` powoli (odsłanianie po jednym kroku, łatwiejsze zadania), `l` liceum. Postęp każdego trybu jest osobny (`nkey`).
- Zakres matury rozszerzonej według podstawy programowej i CKE, z brakami: `testy/zakres.md` (tam są źródła). Kolejność działów ustala `MOD`. Aktualizuj po dodaniu lekcji.
- Menu pod prawym przyciskiem lub przytrzymaniem palca: „Skąd to się wzięło?” i „Nie rozumiem”. W Nauce odpowiada aplikacja (`unroll`, `expandBack`), w zadaniach od AI pyta AI o ten fragment.
- W stronie na claude.ai działa tylko Claude (`claude.use`). Gemini, DeepSeek i OpenRouter działają wyłącznie poza nią.
- Wzory od AI to zwykły tekst (`x^2`, `sqrt(x)`, `(a)/(b)`), nie LaTeX. Ten sam parser je wyświetla, liczy i rysuje. Opis zapisu dla AI jest w `WZ`.
- Wszystko, co pochodzi od AI, to tekst: `textContent`, `rich`, `formula` albo `esc`.
- Zapisane zadania i klucze są w `localStorage` pod `wn-`. Nowa wersja musi czytać stare zapisy.
- Repozytorium jest publiczne. Klucze API nie mogą trafić do plików.

Agenci (`.claude/agents`): `tester` (ćwiczy lekcje i kalkulator jak uczeń, pilnuje zakresu liceum, szuka przyczyn błędów), `dokumentacja` (strony o API), `proste-slowa` (proste wyjaśnienia dla całego działu naraz), `recenzent` (przegląd większych zmian), `wersje` (numer i lista zmian), `wysylka` (paczka i GitHub, tylko na prośbę). Małe zmiany rób bez agentów, bo każdy zaczyna od zera i też zużywa limit. `tester` i `recenzent` tylko przy większych zmianach, jeden naraz i z wąskim zakresem. Kolejność wydania: testy, recenzent, wersje, wysylka.
