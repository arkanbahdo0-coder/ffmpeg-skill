# GTA San Andreas: Why planes keep crashing next to you

## Sprechtext (Englisch, 63 s, 221 Wörter)
In GTA San Andreas, planes fall out of the sky. Somehow, they always fall next to you.

You're walking through the desert. Boom. You're parking your car. Boom.

Some players blamed their luck stat. Collect more horseshoes, get fewer crashes. The developer says: that's a myth.

The real reason is dumber. The game keeps creating small planes near you, so they can fly past. Before each one, it checks the path ahead. But checking was slow. It only checked a few thin lines. The body, and the wingtips.

Anything skinny in between? Invisible. Trees. Poles. Boom.

And that wasn't all. Some planes spawned too slow, so they dropped right away. Others took off before the map had finished loading. The game sees open desert. One second later, there's a tower.

The developer knew about all of it. Speedrunners hated the crashes. He even thought about removing the planes. But he left them in.

Then, nearly twenty years later, a modder pointed out something worse. The check had a bug. It looked at the wrong part of the map. The game saw a clear sky, where there was a mountain.

The guy who wrote that code learned it on Twitter. He called it embarrassing.

You're not cursed. The game was just trying to look alive. And that's why, in GTA San Andreas...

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

| Manche Flugzeuge starteten zu langsam und sackten ab; Karte war noch nicht geladen, Gebäude tauchte danach auf | Entwickler laut Bericht | GamesRadar, NME und Kotaku (Links oben) |
| Speedrunner ärgerten sich, Entfernen wurde überlegt | Entwickler laut Bericht | dieselben Berichte |

Die Beiträge auf X waren nur gekürzt lesbar, der Rest stammt aus den Berichten.

## Szenen
Stehen mit Zeiten und Kameras in `make_film.py` (26 Einstellungen, alle im Set `desert`).
