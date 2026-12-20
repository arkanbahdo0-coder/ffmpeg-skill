# Sahara-Staub: wie der Film gebaut ist (20.12.2026)

Kette wie Laki (nicht engine-ink): style-short-Kit (`arkanbahdo0-coder/style-short`, Ordner `kit/`).

1. Kit kopieren: `python3 -I -c "import shutil,sys; shutil.copytree(sys.argv[1], sys.argv[2], dirs_exist_ok=True, ignore=shutil.ignore_patterns('node_modules','out','work','__pycache__'))" /home/user/arkanbahdo0-coder/style-short/kit /home/user/sahara-film`, dann `npm install`, `npm rebuild esbuild`.
2. `kit-film/` nach `src/films/sahara/` kopieren, in `src/films/index.ts` eintragen. `kit-scripts/render.mjs` und `stills.mjs` ersetzen die Kit-Versionen (GL über Umgebungsvariable, `GL=swangle` ohne GPU).
3. Stimme kostenlos: `python3 kit-scripts/tts.py prompt.txt take.wav Charon` (Gemini 3.8 Flash TTS). Die Stilanweisung am Anfang wird mitgesprochen: in der Abschrift (`tr.py`) suchen, wo das Skript beginnt, und davor schneiden. Nach `public/sahara/voice.wav`.
4. Effekte: `kit-film/sound.json` nennt Dateien aus sfx-kit (CC0), nach `public/sahara/sfx/` kopieren (Dateiname = sfx-kit-id + .wav).
5. Render ohne GPU: ca. 5 s pro Bild bei einem Prozess (`--concurrency 2`); zwei Prozesse gleichzeitig bringen nichts. Teile à 480 Bilder (je ca. 41 min), danach mit ffmpeg `concat` zusammensetzen, `python3 -I scripts/mix.py --film sahara …`.
6. Export: 4 / 5,5 / 8 Mbit/s, BT.709, englische SRT-Spur (`sahara.srt`), `check.py --platform youtube-shorts`.

Messwerte v1: 64,2 s, 13 harte Schnitte (12,1/min, Erklär-Band 10–18), Shot-Median ca. 4,5 s, −14,2 LUFS, −1,3 dBTP, check.py 0 Fehler/0 Warnungen. SSIM gegen Master: 4M 0,9934, 5,5M 0,9948, 8M 0,9965.
