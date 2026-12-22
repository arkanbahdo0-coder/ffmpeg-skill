# Half-Life 2: How one toe broke the game

## Sprechtext (Englisch, 223 Wörter)
In Half-Life 2, one guard's toe almost broke the whole game.

A guard knocks on a door. It opens. You walk in. And for nine years, that just worked.

Then, in 2013, Valve rebuilt the game. A developer started from the beginning... and got stuck.

The door rattled. It slammed shut. And it locked itself. The gate behind him was closed, too. No way forward. No way back.

But nobody had touched that code.

So they took the original version, from 2004, and built it again. And now the original was broken, too. It looked like the bug had traveled back in time.

The culprit? A second guard, behind the door. He stood a tiny bit too close. The door hit his toe, bounced back, and locked.

But his toe had always been in the way. So why did it ever work?

Because the door and the guard are real physics objects. The door hits his toe, and he turns. Just a fraction of a degree. And that was enough. The door swings past.

But the new version did its math slightly differently. Now he turned a tiny bit less. And the door bounced back.

The fix? They moved the guard. By about one millimeter.

So, no time travel. Just one toe, and some very tiny math. And that's how, in Half-Life 2...

## Belege
Alles aus dem eigenen Thread von Tom Forsyth (früher Valve), 21.11.2025, vollständig gelesen: https://mastodon.gamedev.place/@TomF/115589875974658415 (Status: bestätigt durch den Beteiligten, ein Augenzeuge). Berichte: PC Gamer und GamesRadar, Links in UPLOAD.md.
- Umbau für VR 2013, Tür klappert, schließt und verriegelt sich, Tor dahinter zu; auch ohne VR; neu gebauter Originalcode ebenso kaputt.
- Zweiter Wachmann hinter der Tür, Zeh im Weg, um etwa einen Millimeter versetzt.
- Ursache: x87- gegen SSE-Rechnung, winziger Unterschied in der Drehung.
- Zeitreise: nur Schein, im Video so aufgelöst. Größe von Drehung und Verschiebung im Bild übertrieben.

## Szenen
29 Einstellungen: Spielszenen im Set `station`, Entwickler-Szenen im Büro (`napoffice` mit `opts.dev`). Zeiten und Kameras in `make_film.py`.
