import json
END=63.47
W=json.load(open('audio/stace_words.json'))['words']
def wt(word, after=0):
    for x in W:
        if x['start']>=after and x['text'].strip('.,?!:"').lower()==word.lower(): return x['start']
    raise SystemExit('word not found: '+word)
# (start, ort, licht, bild, kamera, anker-wort, suchstart)
B=[
(0.00,'A Gasse Balmain/Surry Hills','Vor-Dämmerung blau','Totale tief: Gaslaterne, nasses Pflaster, Mann mit grauem Filzhut kniet','Dolly-in, Pose Knien','knelt',0),
(1.80,'A Gasse','Vor-Dämmerung blau','Nah: Hand mit gelber Kreide kratzt, Kreidestaub im Laternenlicht','Slide seitlich, hält','chalked',0),
(3.50,'A Gasse','Vor-Dämmerung blau','Top-down: "Eternity" in Schönschrift leuchtet gelb auf dem Stein','Schnitt auf Wort, langsamer Zoom <8%/s','Eternity',3),
(4.24,'B Straßenecke, Terrassenhäuser','Morgengrauen rosa','Seitliche Fahrt: er geht zwei Ecken weiter, kniet erneut','Tracking, Pose Knien','wrote',4),
(6.38,'B Dächer Sydney','Zeitraffer: Dämmerung→Tag→Dämmerung','Weit über Dächer, Himmel läuft durch, immer neue gelbe Wörter erscheinen','Kran langsam hoch','thirty-five',6),
(8.44,'C Geschäftsstraße','Tag','Putzmann mit Eimer und Bürste schrubbt das Wort weg, Schaum','Schnitt, leichter Push','scrubbed',8),
(9.66,'C Geschäftsstraße','Tag','Zwei Passanten zeigen empört auf das Wort (Melone, Einkaufskorb)','Schwenk von Gesicht zu Gesicht','lunatic',9),
(11.40,'D Zeitungsredaktion','warm innen, Schreibtischlampe','Redakteur hält Zeitung mit Silhouette und Fragezeichen hoch, Rauch im Lichtkegel','Push-in, landet vor "Nobody"','Nobody',11),
(13.20,'A Gasse','Nacht','Extrem nah: Kreidehand hält inne','Langsamer Push-in','strangest',13),
(14.20,'E Kneipe (Pub)','warm innen','Er kritzelt mühsam seinen Namen auf einen Zettel, krakelig','Over-shoulder, hält','write',14),
(15.90,'A Gasse','Nacht','Makro: Kreidelinie zieht einen perfekten Schwung','Kamera folgt der Kurve, landet','perfect',15.5),
(17.85,'F Hinterhof Balmain 1890er','Abendsonne golden','"You see,": Überblende in Rückblende, kleiner Arthur mit Schirmmütze, Eltern mit Flaschen in der Tür','Kran runter, Vordergrund-Blätter #1','Arthur',17.8),
(19.80,'F Bäckerkarren','Abendsonne golden','Junge schnappt ein Brot und rennt','Whip-pan folgt','stealing',19.5),
(21.70,'G Gefängniszelle','Nacht, Mondstreifen','Erwachsener Arthur mit Flasche hinter Gitter','Pull-out zeigt Gitter','drunk',21.5),
(23.91,'H Kirche St Barnabas außen','grauer Wirtschaftskrisen-Tag','Abgemagert, Hände in Taschen; Schild "FREE TEA" an der Tür','Push zur Tür','church',23.9),
(26.10,'H Gemeindesaal','warm innen, Sonnenflecken','Teeurne, Kuchenteller, seine Hand greift zu','Insert, hält','free',26),
(28.49,'H Gemeindesaal','warm innen','Hinterste Bank: er hört zu, schiebt die Flasche weg','Slide, Pose Wegschieben','quit',28.4),
(30.37,'I Burton Street Tabernacle 1932','warm innen, Lichtstrahlen','Prediger (weißer Kragen, buschige Brauen) auf der Kanzel, Faust hoch','Untersicht, Kran hoch','Eternity',30.3),
(32.83,'I Tabernacle','warm innen, Lichtstrahlen','Totale: Saal, Staub im Licht, Arthur klein in der Menge','Langsamer Pull-back','Sydney',32.8),
(35.50,'I Tabernacle','warm innen','Nah Arthur: Mund offen, senkt dann beschämt den Blick','Push-in','spell',35.5),
(37.60,'J Straße vor der Kirche','Nacht, Gaslaterne','Er klopft auf die Tasche, zieht gelbe Kreide heraus','Insert auf Kreide','chalk',37.6),
(39.90,'J Straße vor der Kirche','Nacht','Er kniet, schreibt das allererste "Eternity"','Halbtotale, Pose Knien','knelt',39.9),
(41.47,'K Stadtplan Sydney (Vogelperspektive)','Nacht, blau','Kran hoch: hunderte gelbe Wörter leuchten über die ganze Stadt','Kran hoch, landet','million',41.4),
(43.52,'B Straßenecke 1956','Morgengrauen rosa','Alter Arthur schreibt; Pfarrer Thompson (runde Brille) tritt um die Ecke','Schwenk auf Pfarrer','caught',43.5),
(46.63,'B Straßenecke','Morgengrauen','Nah: alter Arthur blickt auf, sanftes Lächeln, grauer Hut','Leichter Push, hält','quiet',46.6),
(48.99,'C Straße im Regen','Sturm/Regen grau','Kreidewort löst sich im Regen auf, läuft in den Rinnstein','Tief am Boden, Vordergrund Rinnstein','washed',48.9),
(51.94,'L Uhrturm GPO, Glockenstube','dunkel, Taschenlampenstrahl','Taschenlampe findet das Wort innen in der Glocke','Tilt hoch in die Glocke','bell',51.9),
(55.47,'M Hafen Sydney','Nacht, Feuerwerk','Menge als Silhouetten, Feuerwerk über der Harbour Bridge','Weit, Vordergrund Feigenbaum-Blätter #2','fireworks',55.4),
(58.94,'M Hafen','Nacht, Feuerwerk','Fahrt auf die Brücke, Lichter beginnen ein Wort zu formen','Push-in','word',60.4),
(62.00,'M Hafen','Nacht, Feuerwerk','Pointe: riesiges goldenes "Eternity" an der Brücke; Vordergrund: kleines Kreidewort auf dem Pflaster','Schnitt auf Wort, hält','Eternity',61.9),
]
rows=[];lens=[]
for i,(t,loc,L,img,cam,word,after) in enumerate(B):
    e=B[i+1][0] if i+1<len(B) else END
    w=wt(word,after); land=w-0.3
    ok = t<=land or abs(t-w)<0.05
    rows.append((i+1,t,e,e-t,loc,L,img,cam,word,w,land if t<=land else None))
    lens.append(e-t)
locs={r[4].split()[0] for r in rows}; lights={r[5].split(',')[0] for r in rows}
with open('BEATSHEET.md','w') as f:
    f.write('# Beat Sheet: The Chalk Word That Haunted Sydney\n\n| # | Zeit | Dauer | Ort | Licht | Bild | Kamera | Anker-Wort @ s | Kamera landet |\n|---|---|---|---|---|---|---|---|---|\n')
    for r in rows:
        f.write(f"| {r[0]} | {r[1]:.2f}–{r[2]:.2f} | {r[3]:.2f} | {r[4]} | {r[5]} | {r[6]} | {r[7]} | {r[8]} @ {r[9]:.2f} | {('%.2f'%r[10]) if r[10] is not None else 'Schnitt auf Wort'} |\n")
print(f"shots {len(rows)} | Ø {sum(lens)/len(lens):.2f}s | längster {max(lens):.2f}s (#{lens.index(max(lens))+1}) | kürzester {min(lens):.2f}s | Orte {len(locs)} {sorted(locs)} | Lichtstimmungen {len(lights)}")
for r in rows:
    if r[10] is None and abs(r[1]-r[9])>0.05: print('WARN no landing', r[0])
