# VE-Teacher

Wirtualny nauczyciel matematyki po polsku. Robisz zdjęcie zadania, a aplikacja rozpisuje rozwiązanie krok po kroku: jak pięciolatkowi, jak w szkole albo na poziomie liceum.

**[Pobierz najnowszą wersję (zip)](https://github.com/czwartynski/ve-teacher/raw/main/pobierz/ve-teacher.zip)**

- **Rozwiąż:** kroki, wykresy i rysunki, podpowiedzi, „Nie rozumiem” przy każdym kroku.
- **Zeszyt:** wskazuje, w której linijce własnego rozwiązania jest błąd.
- **Nauka:** 16 działów i 126 lekcji według zakresu CKE, bez AI i bez internetu, w trzech trybach: dla pięciolatka, powoli i liceum. Kalkulator wielomianów rozpisuje kroki.
- **Trening:** zadania z wybranego działu z dopasowaną trudnością.

## Uruchomienie

Otwórz `index.html` w przeglądarce, kliknij „Wybierz AI” i wklej własny klucz Gemini, DeepSeek albo OpenRouter. Klucz zostaje w przeglądarce.

## Własny hosting

1. Pobierz zip z linku wyżej. Po zmianach w kodzie tworzy go `node narzedzia/paczka.js`.
2. Rozpakuj zawartość do katalogu strony. Nie potrzeba PHP ani bazy danych.
3. Włącz https, inaczej nie zadziała instalacja na telefonie.

## Testy

`node testy/uruchom.js` (Node.js i Playwright). Odpowiedzi AI są podstawione, więc testy nie używają kluczy.

AI czasem się myli. Aplikacja sama sprawdza rachunki i rozwiązania równań, ale nie wszystko da się sprawdzić automatycznie.
