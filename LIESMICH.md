# Bustour Düsseldorf – Führungswissen

Eine Website für Gästeführerinnen und Gästeführer. Alle Dateien liegen **flach in einem Verzeichnis**,
es gibt keine Unterordner. Sie können den gesamten Inhalt so, wie er ist, bei GitHub hochladen.

## Hochladen bei GitHub

1. Neues Repository anlegen, zum Beispiel `bustour-duesseldorf`.
2. Auf **Add file → Upload files** klicken.
3. Alle Dateien aus diesem Ordner auswählen und hochladen. Keine Ordner anlegen.
4. Unter **Settings → Pages** als Quelle den Branch `main` und den Ordner `/ (root)` wählen.
5. Nach ein bis zwei Minuten ist die Seite unter `https://IHRNAME.github.io/bustour-duesseldorf/` erreichbar.

Die Startseite heißt `index.html` und wird von GitHub Pages automatisch geöffnet.

## Was liegt hier

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Streckenkarte, Etappenübersicht, Begrüßungstext |
| `vorbereitung.html` | Organisation, Genehmigungen, kritische Verkehrsstellen, Zeitplan |
| `etappe-1-akademie-ehrenhof.html` | Kunstakademie, Ratinger Tor, Hofgarten, Ehrenhof, Fortuna-Büdchen |
| `etappe-2-linksrheinisch.html` | Brückenfamilie, Oberkassel, EKŌ-Haus, Rheinwiesen, Brückenverschub |
| `etappe-3-regierungsviertel.html` | Rheinkniebrücke, Lambertus, Mannesmann, Rheinturm, Landtag, Tunnel |
| `etappe-4-medienhafen.html` | Strukturwandel, WDR, Gehry, Piano, Alsop, Jahn, Maki |
| `etappe-5-innenstadt.html` | Rasengleise, Hamm, Urban Art, Stadttor, Ständehaus, Heine, Hauptbahnhof |
| `etappe-6-japanisches-viertel.html` | Little Tokyo: Geschichte, KAMI-Leuchten, Essen, Popkultur, Kunst |
| `etappe-7-koe-altstadt.html` | Savoy, Königsallee, Burgplatz, Schlossturm, Mühlenstraße, Schluss |
| `zahlen-und-fakten.html` | Kernzahlen, zehn hartnäckige Irrtümer, Prüfliste |
| `spickzettel.html` | Druckoptimierte Kurzfassung für die Jackentasche |
| `stil.css` | Gestaltung |
| `skript.js` | Menü, Bildplatzhalter, Nach-oben-Knopf |
| `Bildprompts_Bustour_Duesseldorf.docx` | Alle 27 Bildmotive mit Prompts für einen Bildgenerator |

Die Word-Datei muss **nicht** hochgeladen werden – sie ist nur für Sie.

## Bilder einsetzen

Auf der Website stehen 27 Bildplatzhalter. Solange ein Bild fehlt, sehen Sie einen gestreiften
Kasten mit dem Titel, einer Motivbeschreibung und dem erwarteten Dateinamen in Rot.

So setzen Sie ein Bild ein:

1. Bild erzeugen oder auswählen.
2. Genau auf den Dateinamen umbenennen, der im roten Feld steht, zum Beispiel `bild-ratinger-tor.jpg`.
3. Die Datei in dasselbe Verzeichnis hochladen wie die HTML-Dateien.
4. Seite neu laden – der Platzhalter verschwindet automatisch.

Die Dateinamen sind kleingeschrieben, ohne Umlaute und enden auf `.jpg`. Groß- und Kleinschreibung
ist bei GitHub Pages wichtig: `Bild-Ratinger-Tor.JPG` funktioniert **nicht**.

Empfohlene Formate: 16:9 im Querformat, 4:5 im Hochformat. Welches Bild welches Format braucht,
steht in der Word-Datei. Dateigröße möglichst unter 400 KB, damit die Seite auf dem Handy schnell lädt.

## Grafiken auf dem Handy

Die zwölf Infografiken werden auf schmalen Bildschirmen in Originalgröße gezeigt und lassen sich
seitlich wischen. Das ist Absicht: Würden sie auf Handybreite heruntergerechnet, käme die Schrift
nur noch mit rund 10 Pixeln an und wäre während einer Führung nicht mehr lesbar. So sind es 12 bis
19 Pixel. Unter jeder Grafik steht auf dem Handy der Hinweis „Zum Lesen seitlich wischen“.
Beim Drucken und auf großen Bildschirmen passen sich die Grafiken automatisch der Breite an.

## Aufbau jeder Etappenseite

Jeder Halt folgt derselben Reihenfolge:

1. **In 30 Sekunden** – der Kern, wenn die Zeit knapp ist
2. **Sachtext** – Hintergrund zum Nachlesen, nicht zum Vorlesen
3. **Grafik oder Bild** – zum Zeigen und Erklären
4. **Für Ihre Führung können Sie gerne Folgendes sagen** – fertiger Sprechtext
5. **Hinweise bei der Führung** – Regieanweisungen
6. **Anekdoten und Spitzen** – die Geschichten, die hängen bleiben

Am Fuß jeder Seite stehen **Zurück zur Startseite**, **Vorheriger Punkt** und **Nächster Punkt**.

Die Rundfahrt ist auf **zwei Stunden** angelegt. Die Zeitschiene auf der Seite „Vorbereitung“
teilt diese 120 Minuten auf die sieben Etappen auf.

## Drucken

Die Seite `spickzettel.html` ist für den Druck gebaut: Menü, Bilder und Navigation werden
automatisch ausgeblendet. Auch alle anderen Seiten lassen sich sauber drucken.

## Etwas ändern

Texte stehen direkt in den HTML-Dateien. Suchen Sie den Satz, den Sie ändern möchten, und
bearbeiten Sie ihn bei GitHub über den Stift-Knopf. Farben und Schriftgrößen liegen in `stil.css`
ganz oben unter `:root`.

## Stand und Pflege

Stand Juli 2026. Vor jeder Tour prüfen:

1. Theodor-Heuss-Brücke – Tonnagebeschränkung und Bauarbeiten
2. Fortuna Düsseldorf – aktuelle Liga und Mitgliederzahl
3. MedienHafen – Bauzustand der laufenden Projekte
4. Baustelle Haroldstraße und NRW.Bank
5. Plenarsitzungen des Landtags – Zufahrt Landtag und Rheinturm
