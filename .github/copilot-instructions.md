# Copilot Instructions – SpinTrain

## Übungsinhalte synchron halten

Wann immer Änderungen an Übungsinhalten in `src/data/exercises.ts` vorgenommen werden (z. B. neue Übungen hinzufügen, bestehende Übungen bearbeiten oder entfernen, Stufen ändern), **muss** die Datei `docs/exercises.md` entsprechend aktualisiert werden.

Die Datei `docs/exercises.md` spiegelt alle Übungen mit ihren vollständigen Inhalten (Name, Icon, Kategorie, Stufen und Beschreibungen) exakt so wider, wie sie in der App angezeigt werden. Sie dient als menschenlesbare Referenz und muss stets mit `src/data/exercises.ts` übereinstimmen.

### Regeln

- **Neue Übung hinzugefügt** → Übung mit allen Stufen in den richtigen Kategorieabschnitt in `docs/exercises.md` einfügen.
- **Übung entfernt** → Übung vollständig aus `docs/exercises.md` entfernen.
- **Stufe oder Beschreibung geändert** → Entsprechenden Abschnitt in `docs/exercises.md` aktualisieren.
- **Kategorie geändert** → Übung in den richtigen Abschnitt in `docs/exercises.md` verschieben.
- **Reihenfolge geändert** → Reihenfolge in `docs/exercises.md` anpassen.
