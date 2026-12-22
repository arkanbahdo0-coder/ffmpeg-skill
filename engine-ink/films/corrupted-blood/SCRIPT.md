# Corrupted Blood (World of Warcraft, 2005)

Nische: Die seltsame Seite von Games. Thema: Bug mit guter Geschichte. Lange Fassung (65–70 s). Dave und der Drache sind Inszenierung, die Fakten sind belegt.

## Sprechertext (235 Wörter, freigegebene Fassung mit zwei Streichungen)

World of Warcraft, 2005. Dave brings his pet home, and players start dropping dead.

Good pet. Bad news.

Earlier, Dave is in a raid, fighting a boss. The boss casts a curse called Corrupted Blood. It drains your health and jumps to anyone standing close. It was never meant to leave that fight.

But Dave's pet catches it. So Dave sends his pet away. Problem solved.

Back in the city, he calls his pet again. And the curse comes back too. That was the bug. The pet had kept the curse the whole time.

Good pet. Bad news.

Weaker players drop almost instantly. Skeletons fill the market.

Dave runs to a shopkeeper. He looks perfectly healthy. But computer characters can't die from it. They just keep passing it on.

Healers rush in to help. Many catch it too. And others spread it on purpose. One said it was just funny to watch people run away screaming.

The developers try a quarantine. It fails. They restart the servers. Finally, in October, a patch makes pets immune.

But by then, Dave's pet had made history. In 2007, two medical journals published papers about the outbreak. Because the helpers and the people who just came to look acted a lot like people in real life.

So Dave checks his pet one last time. No red glow. No curse.

Good pet. Good news. Come on, buddy. Let's go home.

### Gestrichen, weil nicht belegt
- "Some players flee into the wild.": Wikipedia belegt nur, dass Spieler in der Wildnis **blieben** und Städte **mieden**. Von Flucht steht in keiner der gelesenen Quellen etwas.
- "the runners" (Forschungssatz): folgt aus derselben Behauptung.

## Quellen
| Aussage | Beleg |
|---|---|
| Boss im Raid verteilt Corrupted Blood, sollte dort bleiben (ab 13.09.2005) | https://en.wikipedia.org/wiki/Corrupted_Blood_incident , https://www.pcgamer.com/the-story-of-world-of-warcrafts-corrupted-blood-plague-and-its-real-world-parallels |
| Weggeschicktes Haustier behielt den Fluch, beim Rufen war er wieder aktiv | PC Gamer (oben), https://www.iflscience.com/the-corrupted-blood-incident-how-a-videogame-accident-eerily-predicted-the-covid-19-pandemic-69043 |
| NPCs starben nicht, gaben den Fluch weiter | Wikipedia, IFLScience (oben) |
| Schwächere Spieler starben fast sofort | https://tuftsjournal.tufts.edu/archive/2008/february/features/plague.shtml ("many of these weaker players died almost instantly") |
| Skelette in den Städten | Wikipedia (oben) |
| Heiler halfen und steckten sich an | Wikipedia ("often contracted and died from the disease as well"), Tufts |
| Absichtliche Verbreitung, Zitat "It's just funny to watch people run away screaming" | Wikipedia (dort Wired zugeschrieben, Wired selbst nicht gelesen), Tufts (absichtliche Verbreitung) |
| Quarantäne scheiterte | https://www.eurekalert.org/news-releases/815479 , https://www.cbsnews.com/news/virtual-epidemic-real-life-scenarios |
| Neustarts, Patch macht Haustiere im Oktober 2005 immun | Wikipedia (8.10.); PC Gamer nennt 10.10. als Ende, darum nur "in October" |
| Schaulustige loggten sich ein | CBS/AP (Fefferman: "actually logged on to view the carnage up close"), Wikipedia |
| Verhalten ähnlich wie im echten Leben | CBS/AP (Fefferman: "lots of behaviors that mirrored real life", aber "in different proportions"). Gegenstimme Neil Ferguson im selben Artikel |
| Zwei Fachartikel 2007 | Balicer, Epidemiology 18(2):260–261: https://cris.bgu.ac.il/en/publications/modeling-infectious-diseases-dissemination-through-online-role-pl/ ; Lofgren & Fefferman, Lancet Infect Dis 7(9):625–629: https://pubmed.ncbi.nlm.nih.gov/17714675/ ; getrennt genannt in https://time.com/archive/6932135/world-of-warcraft-a-pandemic-lab/ . Volltexte nicht gelesen. |

## Stimme (Take 1, 21.12.2026)
- ElevenLabs eleven_v4, Stimme pNInz6obpgDQGcFmaJgB, 1.416 Credits. Roh 89,5 s, Sped-up 1,28× wie immer = 69,9 s.
- `tighten_short.py raw.flac words_fixed.json vo 1.0 13,17,65,84,93,97,106,137,162,174,182,224,228 17:0.6,97:0.6` (aus `vo/`): nur Pausen, Tempo 1,0. **Ergebnis 65,6 s** (`vo/vo.wav`, `vo/vo_words.json`).
- Gegenprobe Whisper auf vo.wav: 235/235 Wörter.

## Titel

How a Pet Bug Started a Pandemic in a Video Game

## Drache und Effekte (freigegeben 22.12.2026)

- Drache: Entwurf B, flach in 2D (`src/dragon.js`). Ansichten vorne, schräg vorne, Seite; Gesichter unschuldig, fröhlich, erschrocken, verflucht.
- Fluch (`src/curse.js`): dunkelroter Nebel, Funken, Bogen von Figur zu Figur, Trefferblitz, danach pulsierende rote Kontur (`curse` am Statisten).
- Auflösen in Skelette: `dissolve` am Statisten, `skel`/`skelFill` im Set. Ein Modell, vielfach instanziert.
- Ausbruch: `gloom` 0..1 macht den Markt dunkel und kühl; Dave und Drache bleiben hell.
- Untertitel oben (`capY` 400 je Szene, unter der YouTube-Anzeige), damit sie weder Gesichter noch den Drachen berühren.
- Der Fluch springt im Testclip auf „Weaker players drop almost instantly“ (27,7–29,8 s), der volle Boden kommt auf „Skeletons fill the market“.

## Szenenliste (Zeiten aus der Aufnahme)
| Sek. | Text | Bild | Kamera | Ton |
|---|---|---|---|---|
| 0,0–3,2 | World of Warcraft … home, | Dave und der verfluchte Drache kommen durchs Tor, zwischen ihnen kippt schon im ersten Bild ein Spieler um, später ein zweiter | Untersicht, Rückfahrt | Schritte, Puls, zwei Plumpser |
| 3,2–5,1 | and players start dropping dead. | Fluchwelle, vier Spieler fallen, beide Händler bleiben stehen, Dave erschrickt | Kran hoch, Erschütterung | Welle, Plumpser |
| 5,1–6,9 | Good pet. Bad news. | Drache schaut unschuldig | schnelle Nahfahrt | Musikstopp, Quietschen |
| 7,0–9,2 | Earlier … boss. | Raid: Dave winzig vor Boss-Schatten, rotes Licht | Untersicht | Rückspulen, Grollen |
| 9,4–14,2 | The boss casts … close. | Fluch springt von Figur zu Figur | seitliche Fahrt | Zischen je Sprung |
| 14,4–15,8 | never meant to leave | rote Kreislinie um den Kampf | Draufsicht | tiefer Ton |
| 15,9–19,7 | pet catches it … solved. | Drache leuchtet, verschwindet, Dave klopft Hände ab | nah | Plopp |
| 19,9–23,0 | Back in the city … too. | Marktplatz friedlich, Dave ruft, Drache erscheint rot | Überflug, dann Nahfahrt | Markt, Plopp, Puls |
| 23,1–25,8 | That was the bug … time. | Drache schwebt im dunklen Nichts, der rote Fluch steckt sichtbar in ihm | langsamer Orbit | dumpf, Herzschlag |
| 26,0–27,8 | Good pet. Bad news. | Dave und Drache schauen in die Kamera | leichter Zoom | Musikstopp |
| 28,0–31,0 | Weaker players … market. | Spieler fallen, Skelette liegen auf dem Platz | Mitfahrt | Klappern |
| 31,2–33,5 | Dave runs … healthy. | Dave rennt zum Händler, der lächelt | Mitfahrt | Schritte, Ladenglocke |
| 33,7–36,6 | But computer … on. | Händler leuchtet rot und winkt Kunden heran | Orbit | Zischen |
| 36,8–38,9 | Healers … too. | Heiler stürmen herein, werden rot | Untersicht | Heilklang bricht ab |
| 39,1–43,0 | And others … screaming. | Störenfried tanzt lachend durch die Menge, alle rennen weg | Orbit | Kichern, Schreie |
| 43,2–45,2 | quarantine. It fails. | Absperrband, Drache läuft darunter durch | tiefe Nahaufnahme | Band reißt |
| 45,4–46,4 | restart the servers. | Platz wird dunkel und wieder hell | Draufsicht | Abschalten, Neustart |
| 46,6–49,0 | Finally … immune. | Drache bekommt grünen Schild, Rot verschwindet | Nahfahrt | heller Akzent |
| 49,2–51,2 | made history. | Dave hält den Drachen hoch | Kran | Fanfare |
| 51,4–54,8 | In 2007 … outbreak. | zwei Hefte mit „2007“ landen auf dem Tisch, Forscherin blättert | Fahrt über den Tisch | Papier |
| 54,9–58,9 | Because … real life. | Heiler hilft, Gaffer drängeln nach vorn, alles bewegt | Mitfahrt, ein Schnitt | zwei Akzente |
| 59,0–62,9 | So Dave checks … curse. | Dave untersucht den Drachen, kein Leuchten | nah | Ruhe |
| 63,0–65,6 | Good pet … home. | Beide gehen aufs Tor vom Anfang zu | Mitfahrt von hinten | Schritte, Puls beginnt leise |

Entfallen: Schalttafel, wiederbelebter Spieler.

## Bau (22.12.2026)

- `make_film.py` erzeugt `film.json` (29 Einstellungen, genaue Zeiten stehen dort) und `vo/vo_caps.json` („World of Warcraft“ als ein Untertitel).
- `node tests/heads.mjs corrupted-blood` meldet Köpfe hinter Daves Kopf, Köpfe oder Drache im Untertitel und angeschnittene Köpfe.
- `audio/mix.py` erzeugt Musik (eigene Komposition), Geräusche und Mischung; `encode.sh <frames> <out.mp4> [breite]` macht das Video.
- Vorschau: `render.mjs … "film=corrupted-blood&px=.5"`. Volle Auflösung erst nach Freigabe der Vorschau.

## Selbst entschieden (Nacht 21./22.12.2026)
- Untertitel in Corrupted Blood oben statt in der Bildmitte, weil sie dort Gesichter und Drachen berührten.
- Händler (NPCs) lächeln weiter und bleiben im Nebel stehen: Sie können laut Skript nicht sterben.
- Im ersten Bild ist der Drache schon verflucht (rote Adern), das Gesicht bleibt unschuldig.
- Der Markt wird erst beim Ausbruch dunkel, der Hook bleibt hell.

## Selbst entschieden (22.12.2026)

- Das böse Drachengesicht kommt genau einmal, 0,4 s bei „Bad news“ (Sekunde 6).
- Boss: eigener Steinriese mit Felskrone, nur als Schatten mit roten Augen. Keine Schlange, keine Flügel.
- Die Hefte tragen nur Fachgebiet und Jahr (EPIDEMIOLOGY, INFECTIOUS DISEASES, 2007), keine nachgebauten Titelseiten.
- Server-Neustart als ausgehender Bildschirm mit Ladebalken.
- Heimweg: Beide laufen auf die Kamera zu und enden in der Bildaufteilung des ersten Bilds, damit der Loop schließt.

## Vorschau (22.12.2026, wartet auf Freigabe)

- `review/vorschau_540.mp4` (66,0 s, −14 LUFS), `review/uebersicht.jpg` (ein Bild je Einstellung), `review/lauftest_drache.mp4` (halbe Geschwindigkeit).
- Gemini (Fassung vor der Korrekturrunde): 9 von 10. Behoben: Forscher zu starr, Hefte vor der Kurve, Füße in Skeletten, hartes Musikende. Nicht übernommen: „grüner Schriftzug bei 0:20“, den gibt es im Bild nicht.
- Selbst gefunden und behoben: Dave tritt im Hook auf den Schädel, leeres Bild bei 0:31, Nebelrest bei 0:57, zweimal erhobene Arme hintereinander.

## Hook-Umbau und volle Auflösung (22.12.2026, vom Nutzer beauftragt)

- 0–5 s neu, Stimme gleich: Drache groß und frei vorn rechts, Blitz vom Drachen schon im ersten Bild, alle 0,8 s fällt der Nächste, Dave merkt nichts. Untertitel von Anfang an in voller Größe.
- In der zweiten Einstellung stehen andere Spieler, damit niemand nach zwei Sekunden wieder lebt.
- Ab Sekunde 5 ist der Inhalt gleich wie in der Vorschau, nur in 1080x1920.
