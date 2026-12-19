# KI-Horizont – Bildprompts (Test, Nutzer-Entscheidung 18.12.2026)

Nur der ferne Hintergrund (Himmel, Hügel, Horizont). Alles davor (Weizen, Zaun, Windrad, Figuren, Emus) baut die Engine in 3D.
Der Nutzer erzeugt das Bild in ChatGPT und lädt es hoch. Claude erzeugt keine Bilder.

## Set 1: Weizenfeld / Heimat-Set (`wheat`, Shot s01)
Kamera: Augenhöhe ~1 m, leicht nach unten. Der Horizont liegt bei ~46 % der Bildhöhe (von oben gemessen).

```
Vertical 9:16 hand-painted cartoon background, thick dark ink outlines, rich saturated colors, warm/cool contrast. Distant landscape only: a wide open sky over a far, flat horizon of the Western Australian wheatbelt in 1932. Low rolling hills in soft blue-green haze, a few far-away clumps of eucalyptus trees as small silhouettes, golden plains fading into the distance. Bright warm midday sun high in the upper left, deep cobalt-blue sky at the top fading to warm pale gold at the horizon, a few big fluffy cumulus clouds with warm lit tops and cool blue-violet undersides. The horizon line sits at 46% of the image height from the top; the lower 54% is only distant golden plain with no detail. No foreground, no ground texture close to the viewer, no fences, no buildings, no windmills, no animals, no people, no text, no logos, no brands.
```

**Verwendet:** zweiter Versuch des Nutzers (`bg/wheat_horizon.png`, 941×1672). Gemessen: Horizont bei 52 % der Bildhöhe, Sonne bei (0,191 | 0,113).
Die Engine hängt den Horizont immer auf Augenhöhe der Kamera (`wheatbelt.js` `backdrop`), legt eine langsam drehende Strahlen-Scheibe über die gemalte Sonne
und stellt das 3D-Sonnenlicht in dieselbe Richtung (vorn links, ~25° hoch): Gegenlicht, lange Schatten zur Kamera, Weizen leuchtet durch.
