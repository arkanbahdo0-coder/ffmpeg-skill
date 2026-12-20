# KI-Horizont – Prompts (Train Seat)

Nur ferner Hintergrund (Himmel, Skyline). Alles davor (Bahnsteig, Gleise, Gegenbahnsteig, Wand, Züge, Figuren) ist 3D.
Der Nutzer erzeugt das Bild in ChatGPT und lädt es hoch. Ablage: `bg/platform_horizon.png` (wird von `build_film.py` automatisch genommen, sonst gemalter Platzhalter).
Seitenverhältnis wie Nappuccino (941:1672); die Dachlinie der Stadt liegt bei etwa 42 % von unten (Augenhöhe der Kamera).

## Set 1: Hochbahnsteig MAPLE ST (Morgen, Rush Hour)
```
Vertical 9:16 image. Distant city skyline seen from an elevated train platform, early morning, clear sky. Only far background: sky and distant buildings, no foreground, no ground, no street, no platform, no tracks. Rooftops and building tops sit at about 42% from the bottom of the image; above them a wide sky from warm peach near the horizon to bright blue at the top, a low sun on the left, a few soft clouds. Buildings: varied heights, colorful facades in coral, mustard, lilac and teal with rows of warm lit windows, a water tower and a few rooftop antennas. Style: hand-painted cartoon background, thick dark ink outlines, rich saturated colors, warm/cool contrast. No people, no text, no letters, no logos, no brands, no signs.
```

## Set 2: Zug innen (Fensterblick)
Kein neues Bild nötig: Die Fenster zeigen dieselbe Stadt (`bg/platform_horizon.png`), seitlich verschoben, damit die Fahrt sichtbar ist. Spart einen Upload und hält die Stadt einheitlich.

## Set 3a: Endstation END OF LINE (Morgen, Tag) – Ablage `bg/endstation_horizon.png`
```
Vertical 9:16 image. Distant view from the last stop at the edge of a city, early morning. Only far background: sky, low rolling hills, a few far-off small houses and trees on the hills, the city skyline small and far away on the right edge. No foreground, no ground, no tracks, no station, no road. Horizon line with the hilltops at about 22% from the bottom of the image; above it a wide sky from warm peach near the horizon to bright blue at the top, a low sun on the left, a few soft clouds. Style: hand-painted cartoon background, thick dark ink outlines, rich saturated colors, warm/cool contrast. No people, no text, no letters, no logos, no brands, no signs, no famous landmarks.
```

## Set 3b: Depot bei Nacht (Bob schläft) – Ablage `bg/depot_night_horizon.png`
```
Vertical 9:16 image. Distant night view from a train depot at the edge of a city. Only far background: deep night-blue sky with many stars and a big pale moon, a far-off city skyline with a few warm lit windows low on the horizon, soft purple haze. No foreground, no ground, no tracks, no buildings close by, no fences. Skyline tops at about 22% from the bottom of the image. Style: hand-painted cartoon background, thick dark ink outlines, rich saturated colors, cool night blue with small warm accents. No people, no text, no letters, no logos, no brands, no signs, no famous landmarks.
```

## Set 4: Schema-Tafel
Kein Horizont (Insert vor der Linienplan-Tafel).
