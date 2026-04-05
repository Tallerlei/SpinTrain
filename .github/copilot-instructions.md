# GitHub Copilot Instructions für SpinTrain

## Übungsdokumentation aktuell halten

Wenn Änderungen an der Datei `src/data/exercises.ts` vorgenommen werden – also wenn Übungen hinzugefügt, entfernt oder inhaltlich verändert werden – **muss die Datei `docs/exercises.md` entsprechend aktualisiert werden**.

Die Datei `docs/exercises.md` spiegelt alle Übungen der Anwendung in menschenlesbarer Form wider. Sie enthält für jede Übung:
- Name und Icon
- Kategorie
- ID
- Alle Stufen mit Name und Beschreibung

### Regel

> Jede Änderung an `src/data/exercises.ts` erfordert eine synchrone Aktualisierung von `docs/exercises.md`.

### Struktur von `docs/exercises.md`

Die Übungen sind nach Kategorien gegliedert:
1. Konzentration
2. Rückruf
3. Impulskontrolle
4. Entspannung
5. Gymtricks
6. Leinenführigkeit

Jede Übung wird als Markdown-Abschnitt mit einer Tabelle der Stufen dargestellt.
