# GTA San Andreas: Why planes keep crashing next to you

## Sprechtext (Englisch, rund 45 s)
In GTA San Andreas, planes fall out of the sky. And somehow, they always fall next to you.

You're walking through the desert. Boom. You're parking your car. Boom.

Some players blamed their luck stat. Collect more horseshoes, get fewer crashes. The developer says: that's a myth.

The real reason is dumber. The game keeps creating small planes near you, just so they can fly past. Before each one, it checks the path ahead. But checking was slow. So it only checked a few thin lines. The body, and the wingtips.

Anything skinny in between? Invisible. Trees. Poles. Boom.

Then, nearly twenty years later, a modder pointed out something worse. The check had a bug. It looked at the wrong part of the map. So the game saw a clear sky, where there was a mountain.

The guy who wrote that code learned it on Twitter. He called it embarrassing.

So you're not cursed. The game was just trying to look alive. And that's why, in GTA San Andreas...

## Belege
| Aussage | Status | Quelle |
|---|---|---|
| Kleine Flugzeuge werden regelmäßig nahe beim Spieler erzeugt, manchmal stürzen sie ab | bestätigt | Obbe Vermeij, früher technischer Leiter bei Rockstar North, 02.04.2024: https://twitter.com/ObbeVermeij/status/1775240936710082956 |
| Geprüft wurden wenige Linien, "Just the body and wingtips I believe", weil es langsam war; dünne Dinge wie Bäume wurden übersehen | bestätigt (er sagt "I believe") | Zitat in https://www.nme.com/news/grand-theft-auto-san-andreas-dev-debunks-in-game-mysteries-3613783 |
| Masten als Beispiel für dünne Hindernisse | Bericht, nicht sein Wortlaut | https://kotaku.com/gta-san-andreas-crash-planes-ghost-cars-myths-explained-1851385673 |
| Glückswert und Hufeisen haben Einfluss | Fan-Mythos | "That's an urban myth": https://twitter.com/ObbeVermeij/status/1775351219558482220 |
| Zusätzlicher Fehler in der Prüfung, freier Weg wird gemeldet, obwohl er es nicht ist | bestätigt | Silent, 02.04.2024: https://twitter.com/__silent_/status/1775231200925249765 |
| Prüfung schaute an der falschen Stelle: Position statt Sektornummer übergeben | bestätigt im Code | SilentPatchSA.cpp, "FindPlaneCreationCoorsFix": https://github.com/CookiePLMonster/SilentPatch |
| Der Entwickler wusste nichts davon | bestätigt | https://twitter.com/ObbeVermeij/status/1775231954062889421 |
| "embarrassing" | aus Bericht | https://www.gamesradar.com/20-years-later-gta-san-andreas-developer-comes-face-to-face-with-the-embarrassing-bug-behind-the-games-infamous-plane-crashes |

Weitere Ursachen laut Entwickler, im Video weggelassen: falsche Startgeschwindigkeit, Karte lädt zu spät.

## Szenen
| # | Inhalt | Kamera | Neu oder Bibliothek |
|---|---|---|---|
| 1 | Hook: Flugzeug streift Mast und explodiert hinter Dave, er rennt los | rückwärts vor Dave her | Set desert neu; run, startle, shake, dust |
| 2 | Dave geht, Boom; Dave parkt, Boom | seitlich, dann hoch | walk, Straße aus city |
| 3 | Hufeisen im Arm, trotzdem Boom (Gag) | Zufahrt | neue Pose mit Hufeisen |
| 4 | Flugzeug erscheint aus dem Nichts, drei Prüfstrahlen, Mast dazwischen | halb von oben | Strahlen neu |
| 5 | Mast knickt, Boom | mitfliegend | snap neu |
| 6 | Falsches Kartenfeld mit Haken, Berg direkt vor dem Flugzeug | Schwenk vom Feld zum Berg | tile, peak neu |
| 7 | Entwickler-Figur (nur Rücken, keine echte Person) am Rechner, Handy blinkt | nah | lab |
| 8 | Dave atmet auf, Schatten eines Flugzeugs wächst, Loop zu 1 | wie 1 | walk, lookAround |
