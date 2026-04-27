# Anleitung für die Website von Claudia Tiesler

Diese Anleitung erklärt, wie die Website angepasst und gepflegt werden kann.

## Inhalte anpassen

### Texte ändern

Die Texte der Website befinden sich in den jeweiligen Dateien unter dem Verzeichnis `src/app/`. Hier sind die wichtigsten Dateien:

- `src/app/page.tsx` - Startseite
- `src/app/ueber-mich/page.tsx` - Über mich Seite
- `src/app/leistungen/page.tsx` - Leistungen/Therapieangebote Übersicht
- `src/app/kontakt/page.tsx` - Kontaktseite
- `src/app/leistungen/naturheilverfahren/page.tsx` - Detailseite für Naturheilverfahren

Um Texte zu ändern, öffnen Sie die entsprechende Datei und passen Sie die Inhalte nach Bedarf an.

### Bilder austauschen

Alle Bilder befinden sich im Verzeichnis `public/images/`. Um ein Bild auszutauschen, ersetzen Sie einfach die entsprechende Datei mit einem neuen Bild mit dem gleichen Dateinamen.

Die Liste der benötigten Bilder finden Sie in der Datei `public/images/placeholders.txt`.

### Kontaktdaten aktualisieren

Ihre Kontaktdaten erscheinen an mehreren Stellen auf der Website:

1. Im Header und Footer (Telefon, E-Mail)
2. Auf der Kontaktseite (Adresse, Telefon, E-Mail, Öffnungszeiten)
3. In der "Über mich" Seite (Kontaktbox)

Um diese Daten zu aktualisieren, müssen Sie folgende Dateien bearbeiten:

- `src/app/layout.tsx` - Header und Footer
- `src/app/kontakt/page.tsx` - Kontaktseite
- `src/app/ueber-mich/page.tsx` - Über mich Seite

### Therapieangebote anpassen

Die Therapieangebote werden in der Datei `src/app/leistungen/page.tsx` definiert. Um ein Angebot hinzuzufügen, zu entfernen oder zu ändern, bearbeiten Sie das Array `therapies` in dieser Datei.

Für jedes Therapieangebot sollte auch eine eigene Detailseite erstellt werden, ähnlich wie `src/app/leistungen/naturheilverfahren/page.tsx`.

## Website starten

Um die Website lokal zu starten und Änderungen zu testen:

1. Terminal öffnen
2. In das Projektverzeichnis navigieren
3. Folgenden Befehl ausführen:

```bash
npm run dev
```

Die Website ist dann unter `http://localhost:3000` erreichbar.

## Website veröffentlichen

Um die Website zu veröffentlichen, können Sie einen der folgenden Befehle ausführen:

### Für eine Veröffentlichung bei Vercel:

```bash
npm run build
vercel
```

### Für eine Veröffentlichung bei Netlify:

```bash
npm run build
netlify deploy
```

### Für eine statische Veröffentlichung:

```bash
npm run build
npm run export
```

Die Website wird dann im Verzeichnis `out` erstellt und kann auf einen beliebigen Webserver hochgeladen werden.

## Unterstützung

Bei Fragen oder Problemen mit der Website wenden Sie sich bitte an den Entwickler. 