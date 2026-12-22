# KURZSTART (Stand 22.12.2026)

**Engine-Branch: `engine`** (seit 22.12.2026, abgezweigt von `projekt-corrupted-blood` bei 8e93d1b). Neue Filme zweigen davon ab: `projekt-<thema>`. Fertige Bewegungen, Effekte und Kulissen: `engine-ink/BIBLIOTHEK.md`. `projekt-corrupted-blood` nur lesen; ist der Film fertig, die neuen Teile einmal nach `engine` übernehmen.

## Nische
Kanal „Die seltsame Seite von Games“, faceless Shorts für englischsprachige Gamer. Pro Video genau ein Thema: (1) Bug, Glitch oder Lag mit guter Geschichte, (2) Hidden Feature oder versteckte Regel, (3) Mysterium, (4) Easter Egg oder Geheimnis.
- Ein bekanntes Spiel, ein konkreter Moment, keine Listen. Das Spiel ist in den ersten 2 Sekunden klar (Name im ersten Satz, im Bild erkennbar).
- Mit mir Deutsch, kurz. Skript, Stimme, Untertitel, Einblendungen, Titel, Beschreibung, Hashtags: Englisch.
- Länge **immer mindestens 61 s**, Ziel 62–70 s (215–260 Wörter). Kurze Videos mit 35–45 s gibt es nicht mehr (Nutzer, 22.12.2026).
- Aufbau: Hook mit Folge → Problem wird schlimmer → Wendung → echte Erklärung → Loop zum Anfang.
- Hook: Bild 0 zeigt Dave schon mitten im Problem, die Folge steht nach 2,5 s groß da. Nie mit einem Gegenstand ohne Figur anfangen (Nutzer, 22.12.2026).
- Kulisse: Von Anfang an zwei Schauplätze und höchstens 28 Einstellungen pro Minute planen.

## Fakten und Rechte
- Jede Behauptung mit Quelle und Link in SCRIPT.md, Originalseite lesen. Nicht Belegtes streichen. Bei Mysterien: **bestätigt**, **Theorie** oder **Fan-Mythos**.
- Keine Originalmodelle, Logos, Spielaufnahmen, Original-Musik oder -Sounds. Keine Leaks, keine Cheat-Anleitungen, keine echten Personen als erfundene Figuren.
- Fremdes nur mit Lizenz für kommerzielle Nutzung, Eintrag in `CREDITS.json`. Keine KI-Figuren, keine KI-Videogeneratoren, keine Bezahldienste.

## Stil
- 1080x1920, 30 fps, Kino-Stil von City-Cine. Vorbild: `engine-ink/films/city-cine/contact_0.5s.jpg`. Technik: `engine-ink/CINEMATIC.md`.
- Echte 3D-Sets mit Geometrie, flache 2D-Figuren davor. Dicke schwarze Konturen, satte Gegenfarben, eine starke Hauptlichtquelle, Schlagschatten, drei Tiefenebenen, keine leeren Flächen.
- Ein Motiv pro Bild, Hintergrund dunkler. Effekte in einer Farbe, die sonst nicht vorkommt (VIRAL-REFERENZEN.md).
- Die Kamera erzählt: Fahrten statt vieler Schnitte, mindestens 4 verschiedene Fahrten, 80 % der Beats bewegt. Keine Mini-Drifts.
- Schnittrate: Erklärung 10–18/min (Median ≥ 2,8 s), Story 20–35/min (Median 1,8–3 s).
- Ferner Horizont ohne KI-Bild bauen (3D, Sky.js, Poly Haven). KI-Horizont nur, wenn ich das Bild liefere.

## Figur: Dave
Hauptfigur in jedem Video, Aussehen freigegeben, nicht ändern. Code `engine-ink/src/human.js` (`"body":"human"`), Cast-Vorlage `films/dutch-reach/film.json`. Vor dem Zeichnen `engine-ink/characters/dave/README.md` lesen und `renders/pose_sheet.jpg` ansehen.
- Dave erlebt die Geschichte selbst. In jedem Shot tun seine Hände etwas, die Mimik wechselt mit der Geschichte, nie länger als 2 s still.
- Nebenfiguren gleicher Stil, eigenes Kostüm. Tiere flach 2D mit gleicher Kontur, nie als Mensch im Kostüm.

## Ablauf
1. Themen-Check → 2. Repos wählen und laden → 3. `SCRIPT.md` mit Quellen → 4. `storyboard.json`, Set, 3 Standbilder → 5. Viral-Vergleich → 6. Testclip → **mein Okay** → 7. Stimme, Wortzeiten → 8. Szenen, Vorschau → 9. Geräusche, Musik → 10. Prüfung, voller Render → 11. `UPLOAD.md` (Titel, Beschreibung mit Quellen, Hashtags, Tags).
Täglicher Lauf: TAGESABLAUF.md. Details: NEXT-CHAT-PROMPT.md, Abschnitte „Qualitätsregeln“, „Pflicht-Checks“, „Technische Lehren“.

## Stimme und Ton
- ElevenLabs, Stimme `pNInz6obpgDQGcFmaJgB`, genau ein Take, erst nach meinem Okay. Vorher `account_get_usage`: Rest muss die Skriptlänge in Zeichen plus 20 % decken. Dann `asetrate=44100*1.28,aresample=44100`, Wortzeiten mit faster-whisper „small“ (Audio über `soundfile` laden).
- Stand 22.12.2026, 17:35 Uhr: Free-Tarif, anderes Konto als vorher, 8.817 von 10.000 Zeichen übrig, neu am 18.01.2027. Ein Skript für 62 s braucht rund 1.200 Zeichen.
- Hängt eine Aufnahme länger als 5 Minuten auf `pending`: nicht neu starten. Dem Nutzer Text, Stimme „Adam - Dominant, Firm“ und Modell Eleven v4 geben, er erzeugt sie selbst und lädt die MP3 hoch.
- Während die Stimme fehlt: Szenen mit geschätzten Wortzeiten bauen und an Standbildern prüfen, danach nur `make_film.py` neu laufen lassen.
- Schon bei der Szenenliste höchstens 28 Einstellungen pro Minute planen. Nr. 1 bis 3 lagen mit 29 bis 38 Schnitten über dem Ziel.
- **Stimmen aus dem kostenlosen ElevenLabs-Tarif dürfen nie monetarisiert werden, auch nicht nach einem späteren Abo,** und brauchen „elevenlabs.io“ oder „11.ai“ im Titel ([Quelle](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)). Das gilt auch für den vorhandenen Take von Corrupted Blood. Bei jeder Abgabe daran erinnern.
- Kostenlose Stimmen, am 22.12.2026 mit 4 Sätzen getestet (Kokoro, Qwen3-TTS), laufen ohne Grafikkarte: REPO-INDEX.md, Abschnitt 5. Entscheidung vom 22.12.2026: Die ElevenLabs-Stimme bleibt, weil sie im Trend ist. Die kostenlosen nur nutzen, wenn ich es sage.
- Geräusche aus sfx-kit, Musik mit Tone.js, −14 LUFS, höchstens −1 dBTP.

## Prüfungen
- Standbilder: `tools/shot_preflight.py` (Luma ≥ 0,30), Durchdringungen, angeschnittene Schrift, Untertitel nie über Gesicht oder Text.
- Film: `tools/qa_short.py`, `check.py` 0 Fehler und 0 Warnungen, Kontaktbogen im Halbsekunden-Raster selbst ansehen.
- Bekannter Fehlalarm von `qa_short.py`: Schnittband 15–21 bei Story-Format.
- Explosionen und Pointen brauchen mindestens 0,5 s bis zum nächsten Schnitt, sonst sieht man sie nicht.
- Anzeigetafeln mittig über Dave setzen, seitlich werden sie im Hochformat angeschnitten.
- Figur und Tier im selben Bild: höchstens 2,5 m nebeneinander, Kamera mindestens 5,5 m weg, sonst ist eins abgeschnitten.
- Längere Erklärsätze: Dave läuft oder schaut sich um, das Tier wechselt die Pose, sonst stehen beide still.
- Läuft ein Standbild-Test endlos: `TO=60000` davor setzen und die Zeilen `[pageerror]` lesen.
- Muss Text nachträglich dazu: nur den fehlenden Absatz aufnehmen und mit `films/gta-planes/vo/build_vo.py` einsetzen (gleicht Lautheit und Klang an).
- „Getestet“ und „nur Theorie“ trennen, Schwächen ehrlich nennen.

## Befehle
```bash
M=/home/user/ffmpeg-skill; K=/home/user/koepenick-film; B=engine
git -C $M fetch --depth 50 origin $B:refs/remotes/origin/$B
git -C $M worktree add -b projekt-<thema> $K origin/$B      # gibt es $K schon: git -C $K switch -c projekt-<thema> origin/$B
nohup bash $K/tools/setup_workspace.sh > /tmp/setup.log 2>&1 &   # einige Minuten, Statusliste am Ende
cd $K/engine-ink && PATH=/opt/node24/bin:$PATH npm ci
python3 storyboard.py films/<slug>/storyboard.json          # schreibt film.json, prüft den Stil
node tests/stills.mjs <slug> out.jpg 30,90,150 3            # Kontaktbogen, rund 4 s pro Bild
node render.mjs <von> <bis> out/frames "film=<slug>"        # 4 Prozesse mit Teilbereichen
ffmpeg -framerate 30 -start_number <von> -i out/frames/f_%04d.jpg -vf scale=540:960 -c:v libx264 -pix_fmt yuv420p clip.mp4
git -C $K push -u origin projekt-<thema>
```
- Gemini: Werkzeug `analyze_media(source, prompt)`. Fehlt es oder bricht es ab: `GEMINI_API_KEY=proxy python3 -c "import sys; sys.path.insert(0,'/opt/gemini-mcp'); import server; print(server.analyze_media('<pfad>','<frage>'))"`, bei 503 nach 20 s wiederholen.
- Push abgelehnt (403): Repo mit `add_repo`, `access: push` anhängen.
- Lange Ausgaben werden gekürzt: Regeldateien mit dem Read-Werkzeug lesen.
- Keine Render-Frames und keine Datei über 100 MB ins Repo. Keine Modellbezeichnung in Commits.
