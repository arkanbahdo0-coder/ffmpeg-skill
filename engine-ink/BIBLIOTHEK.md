# BIBLIOTHEK: fertige Bewegungen, Effekte, Kulissen (Stand 22.12.2026)

Zuerst hier nachsehen, neu bauen nur, was fehlt. Alles sind Aufrufe in `film.json`, keine fertigen Bilder. Höchstens 80 Zeilen.
Muster zum Abschreiben: `films/bibliothek/make_film.py`, Clip: `films/bibliothek/bibliothek_540.mp4`.
**Bestehende Aufrufe nie verändern**, nur neue Felder ergänzen, damit alte Filme gleich bleiben.

## Bewegungen (`src/motions.js`, Feld `moves` der Figur)
`{"id":"dave","pos":[0,0,0],"moves":[{"move":"walk","at":0,"dur":2,"speed":1,"dir":0,"amp":1,"seed":0}]}`
- `at`, `dur`: Sekunden ab Shotbeginn. `amp`: Stärke (1 = normal). `seed`: anderer Wert = andere Ausführung.
- `dir`: Grad im Set. 0 = +x (rechts, wenn die Kamera nach -z schaut), 90 = +z (zur Kamera), 180 = links.

| Name | Wofür | Aufruf |
|---|---|---|
| walk | gehen, `speed` in m/s | `{"move":"walk","at":0,"dur":2,"speed":1,"dir":0}` |
| run | rennen, `speed` in m/s | `{"move":"run","at":0,"dur":1.5,"speed":2.6,"dir":180}` |
| idle | stehen mit Atmen und Blinzeln, läuft immer von selbst mit | `{"move":"idle","at":0,"pose":"hip","amp":1}` |
| startle | erschrecken, Satz weg von der Gefahr (`dir` = wo sie ist, ohne `dir` auf der Stelle) | `{"move":"startle","at":0.4,"dir":0}` |
| fall | umfallen (`dir` = wohin), bleibt liegen | `{"move":"fall","at":0.3,"dir":180}` |
| lookAround | umschauen (`dir` = zuerst dorthin), geht auch im Gehen | `{"move":"lookAround","at":0.1,"dur":2}` |

- Eine neue Bewegung beendet die vorige weich. Gehen und Rennen direkt hintereinander gehen ohne Stopp ineinander über.
- Nach `fall` steht die Figur auf, sobald `idle`, `walk`, `run` oder `startle` folgt (0,45 s).
- Weg aus dem Stand bis zum Stand: `speed * (dur - 0.28)` Meter (ab `dur` 0,84 s). `camera.follow` folgt der Figur.
- `faces` ersetzt das Gesicht der Bewegung. `poses` ersetzt die Arme, die Pose `"auto"` gibt sie an die Bewegung zurück.
- `gaze`, `talk`, `hits`, `jump`, `curse` und `dissolve` gehen zusätzlich. `walk` (altes Feld) nicht mit `moves` mischen.
- Grenzen: Feste Füße nur bei `"body":"human"`. Läuft eine Figur direkt auf die Kamera zu, bleibt der vordere Fuß in der Höhe am Boden kleben.
- Prüfung ohne Browser: `node tests/motions.test.mjs` (Füße, Übergänge, Zufall). Neue Bewegung dort mit aufnehmen.

## Effekte in jedem Set (`src/stagefx.js`, Feld `fx` des Shots)
| Name | Wofür | Aufruf |
|---|---|---|
| Fluchnebel | leuchtender Nebel am Ort oder an einer Figur | `"fx":{"mist":[{"actor":"dave","at":1,"end":3,"h":1.7,"k":0.8}]}` (oder `"x":0,"z":0`) |
| Blitz | springender Bogen mit Treffer und Funken | `"fx":{"arcs":[{"from":"dave","to":[1,1,0],"at":0.5,"h":0.45}]}` |
| Skelettboden | Skelette füllen den Boden, Kreise bleiben frei | `"fx":{"skelFill":[[0,0],[1.2,1]],"skelAvoid":[[0,1.5,1.0]]}` |
| Einzelnes Skelett | liegt ab Zeitpunkt da | `"fx":{"skel":[{"x":0,"z":0,"ry":1.5,"at":1}]}` |
| Farbe | statt Rot, für Nebel und Blitz | `"fx":{"color":"#5dff7a", ...}` |

Der Skelettboden liegt fest bei x -6,4..6,4 und z -17..4,4 um den Set-Ursprung. Im Set `square` gehen dieselben Effekte weiterhin auch über `state`.

## Effekte an Figur, Shot und Kamera
| Name | Wofür | Aufruf |
|---|---|---|
| Staub | Aufprall, Verpuffen (Shot) | `"dust":[{"at":0.9,"pos":[0,0.05,0],"size":0.5,"n":9,"dur":0.8,"color":"#d8c4a0"}]` |
| Auflösen | Figur verbrennt in Fetzen (Figur) | `"dissolve":{"at":1.5,"dur":0.6}` |
| Verflucht | glühender roter Rand (Figur) | `"curse":0.6` (Sekunde, ab der er leuchtet) |
| Kamerawackeln | Erschütterung auf einem Schlag (Kamera) | `"shake":[{"at":0.4,"amp":0.05,"dur":0.35}]` |
| Neustart | Bild fällt wie ein alter Bildschirm zusammen (Film, Sekunden im Film) | `"crt":{"off":45.6,"dark":45.85,"on":46.2,"end":46.45}` |

## Kulissen (Feld `sets` des Films)
| Name | Wofür | Aufruf |
|---|---|---|
| Marktplatz | Fantasy-Markt mit Stadttor, Platz x -9..9, z -11..13 | `{"id":"q","type":"square","origin":[0,0,0]}`, im Shot `"state":{"petS":0}` |
| Marktplatz bei Nacht | kühl und dunkel, Lichtkegel auf die Figur | zusätzlich im Shot `"state":{"gloom":1,"spotX":0,"spotZ":0}` |
| Kampfraum | dunkler Raum mit Boss-Schatten | `{"id":"r","type":"square","origin":[120,0,0],"opts":{"room":"raid"}}` |
| Forschungszimmer | Labor mit Büchern | `{"id":"l","type":"square","origin":[240,0,0],"opts":{"room":"lab"}}` |
| Straße | Stadt mit Läden, Gehweg z 6..10 auf Höhe 0,15 | `{"id":"c","type":"city","origin":[0,0,400]}`, im Shot `"state":{"parked":false,"heroCar":false}` |
| Wüstenstraße | Fluchtstraße nach -z mit Masten, Tankstelle, Felsen | `{"id":"d","type":"desert","origin":[0,0,0]}`, Zustände unten |
| Schneelager | Tannen, Zelte, Feuer, Schatztruhe, Ruine bei (-15,-20), freie Wildnis | `{"id":"n","type":"snow","origin":[0,0,0]}`, Zustände unten |
| Straße bei Nacht | Laternen, Leuchtreklame | `"opts":{"night":true}` und im Shot `"lighting":"night-street"`, Beispiel in `films/city-cine` |

- Wüste, alles in `state`: `fly` Flugzeug auf Bahn (mit `scan` Prüfstrahlen), `boom` Explosion, `trail` Rauchfahne, `snap` Mast knickt, `tower` Funkturm, `tile` Kartenfeld, `peak` Berg, `car`, `shoes` Hufeisenhaufen, `panel` schwebende Anzeige mit Balken und Stempel. Felder im Kopf von `src/sets/desert.js`, Muster `films/gta-planes/make_film.py` (Branch `projekt-gta-planes`).
- Schnee, alles in `state`: `fox` bis 3 Füchse auf Bahn (Posen run, stand, sit, front, away, Augen dot, wide, smug, closed), `chest`, `chestAt`, `nav` Dreiecks-Boden breitet sich aus, `lit` Dreiecke unter dem Fuchs leuchten, `prop` Lagerteile ploppen auf, `meter` Maßband, `camp:false` ohne Lager, `panel` Anzeige mit Zähler (`count`) und Stempel. Felder im Kopf von `src/sets/snow.js`, Muster `films/skyrim-fox/make_film.py` (Branch `projekt-skyrim-fox`).
- Kulisse hinter der Szene wechseln: Tabelle `YAW` am Ende desselben Musters dreht Kamera, Figuren und Tafeln gemeinsam.
- Explosion komplett = `boom` + drei Schichten `dust` (Funktion `fire` im Muster) + `camera.shake`. Danach mindestens 0,5 s bis zum Schnitt.
- Licht im Shot: `"lighting":"exterior-sunny"`. Der Gehweg der Straße liegt vor den Läden im Schatten.
- Blick von der Fahrbahn auf den Gehweg geht nach +z: `dir` 0 läuft dann im Bild nach links.
- Bahnhof: `{"id":"n","type":"station","origin":[0,0,0]}`, Flur mit Stahltür (Wand z 0), Hinterzimmer (z bis -4,4), Fallgitter, Wanduhr. In `state`: `door`, `lock`, `gate`, `clock`, `boots` (Stiefel groß), `arc`, `ruler`, `panel`. Felder im Kopf von `src/sets/station.js`, Muster `films/hl2-toe/make_film.py` (Branch `projekt-hl2-toe`).
- Entwicklerbüro: `{"id":"o","type":"napoffice","origin":[0,0,200],"opts":{"dev":true}}`, Büro mit Wandbildschirm, der die Spieltür zeigt. In `state`: `game`, `lock`, `clock` (auch als Liste), `panel`. Dave steht bei (0.42, -0.75). Ohne `dev` wie bisher.
- Anzeigetafel für neue Sets: `src/panel.js`, `const P=makePanel(G)`, in `apply` `P.set(o.panel,lt)`.
- Weitere Sets: `ls src/sets`, Zustände stehen jeweils im Kopf der Datei.

## Clip neu bauen
```bash
(cd films/bibliothek && python3 make_film.py)
node render.mjs 0 503 out/frames "film=bibliothek&px=.5"     # auf 4 Prozesse aufteilen, rund 3 Minuten
ffmpeg -framerate 30 -i out/frames/f_%04d.jpg -vf scale=540:960 -c:v libx264 -crf 24 -pix_fmt yuv420p films/bibliothek/bibliothek_540.mp4
```
