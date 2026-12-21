"""Dutch Reach: erzeugt storyboard.json (Beats auf Wortzeiten). Danach: python3 storyboard.py films/dutch-reach/storyboard.json
Weltlage (Set city): Heldenauto x 24, z 4.4, Fahrt +x, Fahrertür links (-z, Türblatt z ~3.5), Fahrersitz (23.95, 3.98).
Radweg: z 3.15 (2.7..3.6), Fahrtrichtung +x. Gehweg Süd z 6..10."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(D, 'vo/vo_words.json')))['words']
CAR = [24, 0, 4.4]; SEAT = [23.95, 0.2, 3.98]; DOOR = [24.3, 1.0, 3.5]; LANE = 3.15

def face(at, e, m, b='flat'): return {'at': at, 'eyes': e, 'mouth': m, 'brows': b}
def dave_in(poses, faces, **k):
    # Griff folgt der Pose: drive = Lenkrad, give = nahe Hand am Türgriff, reachAcross = ferne Hand am Türgriff
    G = {'drive': 'wheel', 'give': 'handle', 'reachAcross': 'handleFar'}
    if 'grip' not in k: k['grip'] = [{'at': p['at'], 'grip': G.get(p['pose'])} for p in poses]
    a = {'id': 'dave', 'pos': SEAT, 'sit': True, 'sitDir': 0, 'seat': 'driver', 'scale': .9, 'belt': False,
         'poses': poses, 'faces': faces}
    a.update(k); return a
def rider(id, x0, x1, t1, crash=None, z=LANE, faces=None, **k):
    a = {'id': id, 'pos': [x1, 0, z], 'bike': {}, 'walk': {'from': [x0, 0, z], 'to': [x1, 0, z], 't': [0, t1], 'ride': True, 'ease': 'lin'},
         'blob': False, 'faces': faces or [face(0, 'happy', 'smile')]}
    if crash: a['crash'] = {'at': t1, 'dist': 1.4, 'h': .9, 'land': 0, 'dur': .5, **crash}; a['dizzy'] = t1 + .5; a['lieDir'] = 1
    a.update(k); return a
def door(t0, t1, a=0, b=1): return {'key': 'door', 'from': a, 'to': b, 't0': t0, 't1': t1, 'ease': 'ios'}

beats = []
def B(id, w0, see, move, subject, size='medium', angle=200, transition='cut', **k):
    b = {'id': id, 'w0': w0, 'say': ' '.join(x['text'] for x in W[w0:(k.pop('w_end', w0 + 12))]), 'see': see, 'set': k.pop('set', 'c'),
         'light': k.pop('light', 'exterior-sunny'), 'move': move, 'subject': subject, 'size': size, 'angle': angle, 'transition': transition}
    b.update(k); beats.append(b)
def rel(i, b0): return round(W[i]['start'] - W[b0]['start'], 3)

# --- Hook (Rätsel: linke Hand) ---
# Hook als Vorblende: Frame 0 zeigt schon die Folge (Radfahrer fliegt in Zeitlupe über die Tür), dann Rückspul-Wisch zu Dave
B('b01', 0, 'Flash-forward, slow motion from the traffic lane: the driver door is open, a cyclist flies over it, Dave sits smug behind the glass', 'raw', None,
  size='full', light='exterior-sunny', state={'door': 1, 'traffic': False},
  camera={'from': [21.6, 0.45, 1.3], 'to': [22.5, 0.6, 1.9], 'look': [24.0, 1.45, 3.4], 'fov': 50, 'ease': 'ios'},
  shake=[{'at': 0.05, 'amp': .05, 'dur': .35}],
  actors=[rider('r0', 21.6, 23.2, 0.08, crash={'dist': 2.6, 'h': 1.5, 'dur': 2.2}, faces=[face(0, 'wide', 'shout', 'raised')]),
          dave_in([{'at': 0, 'pose': 'give'}], [face(0, 'smug', 'grin', 'oneup')])])
B('b01b', 3, 'Rewind whip: through the windshield, Dave grins, his near (left) hand already on the door handle', 'raw', None,
  size='close', transition='whip', state={'door': 0, 'traffic': False},
  camera={'from': [26.4, 1.6, 4.05], 'to': [25.7, 1.5, 3.95], 'look': [24.0, 1.2, 3.7], 'fov': 42, 'ease': 'ios'},
  actors=[dave_in([{'at': 0, 'pose': 'drive'}, {'at': rel(10, 3), 'pose': 'give'}], [face(0, 'smug', 'grin'), face(rel(10, 3), 'smug', 'grin', 'oneup')])])
B('b02', 12, 'Low angle from the bike lane: a cyclist rides at the lens, behind him the driver door starts to crack open', 'lowAngle', [20, .9, 3.0],
  size='full', angle=90, distK=1.6, anim=[door(1.6, 2.3, 0, .25)], shake=[{'at': 2.4, 'amp': .03, 'dur': .3}],
  actors=[rider('r0', 12, 21.5, 2.6, faces=[face(0, 'happy', 'smile'), face(1.9, 'wide', 'o', 'raised')]),
          dave_in([{'at': 0, 'pose': 'give'}], [face(0, 'smug', 'grin')])])
# --- Refrain ---
B('b03', 22, 'Orbit around the car: Dave flings the door open with the near hand, keys spin on his finger', 'orbit', [24, 1.1, 3.6],
  size='full', angle=200, arc=40, height=.5, anim=[door(0.1, 0.5)],
  actors=[dave_in([{'at': 0, 'pose': 'give'}, {'at': rel(26, 22), 'pose': 'raise'}], [face(0, 'smug', 'grin', 'oneup')],
                  props=[{'at': 0, 'prop': 'key'}])])
# --- Stufe 1: Montag, Pizza ---
B('b04', 29, 'High angle, sandwich board MONDAY: door pops open, the pizza rider swerves and flies off the bike', 'highAngle', [23, .8, 3.0],
  size='full', angle=200, shake=[{'at': rel(30, 29) + .25, 'amp': .05, 'dur': .4}],
  state={'board': 'MONDAY'}, anim=[door(rel(30, 29), rel(30, 29) + .2), {'key': 'pizza', 'from': 0, 'to': 1.2, 't0': rel(30, 29) + .25, 't1': rel(30, 29) + 1.45, 'ease': 'lin'}],
  actors=[rider('pz', 16, 23.2, rel(30, 29) + .2, crash={'dist': 2.2, 'h': 1.1}, faces=[face(0, 'happy', 'smile'), face(.4, 'wide', 'shout', 'raised')]),
          dave_in([{'at': 0, 'pose': 'give'}], [face(0, 'smug', 'grin'), face(.7, 'wide', 'o', 'raised')])])
B('b05', 37, 'Low angle on the asphalt: three pizza boxes land in a row, then the rider lands behind them', 'lowAngle', [26.5, .4, 2.8],
  size='medium', angle=100, shake=[{'at': rel(42, 37), 'amp': .04, 'dur': .3}],
  state={'door': 1}, anim=[{'key': 'pizza', 'from': .45, 'to': 1.2, 't0': 0, 't1': .8, 'ease': 'lin'}],
  actors=[{'id': 'pz', 'pos': [27.6, 0, 3.0], 'lie': 1, 'lieDir': -1, 'faces': [face(0, 'squint', 'grimace', 'worried')],
           'poses': [{'at': 0, 'pose': 'stand'}, {'at': rel(42, 37), 'pose': 'raise'}]}])
B('b06', 44, 'Push-in on Dave in the open door: he shrugs, near hand still on the handle', 'pushIn', [23.95, 1.25, 3.7],
  size='medium', angle=190, state={'door': 1},
  actors=[dave_in([{'at': 0, 'pose': 'give'}, {'at': .3, 'pose': 'shrugPalms'}], [face(0, 'smug', 'smirk', 'oneup')])])
# --- Stufe 2: Mittwoch, Kurier ---
B('b07', 48, 'Side tracking shot with the courier, board WEDNESDAY: pop, he bounces off the door into the fruit stand', 'track', [22, 1.0, LANE],
  size='full', angle=180, transition='whip', follow='cr', state={'door': 0, 'board': 'WEDNESDAY', 'fruit': True}, anim=[door(rel(49, 48), rel(49, 48) + .2)],
  
  actors=[rider('cr', 14, 23.0, rel(49, 48) + .2, crash={'dist': 3.2, 'h': 1.3, 'land': .55, 'side': 3.2, 'dur': .7},
                faces=[face(0, 'squint', 'line', 'angry'), face(.4, 'wide', 'shout', 'raised')]),
          dave_in([{'at': 0, 'pose': 'give'}], [face(0, 'smug', 'grin')])])
B('b08', 61, 'Insert: apples roll across the sidewalk past the courier lying in the crates', 'insert', [26.6, .3, 6.6],
  size='close', angle=170, state={'fruit': True, 'board': 'WEDNESDAY'}, anim=[{'key': 'apples', 'from': .1, 'to': 1.2, 't0': 0, 't1': 1.2, 'ease': 'lin'}],
  actors=[{'id': 'cr', 'pos': [26.7, .3, 6.5], 'lie': 1, 'lieDir': 1, 'faces': [face(0, 'squint', 'grimace', 'worried')],
                                     'poses': [{'at': 0, 'pose': 'stand'}, {'at': .6, 'pose': 'raise'}]}])
B('b09', 63, 'Push-in: Dave picks up an apple through the open door and bites it', 'pushIn', [23.95, 1.25, 3.7], size='medium', angle=200,
  state={'door': 1}, actors=[dave_in([{'at': 0, 'pose': 'give'}, {'at': .4, 'pose': 'drink'}], [face(0, 'smug', 'grin')], props=[{'at': .3, 'prop': 'apple'}])])
# --- Stufe 3: Freitag, Radrennen ---
B('b10', 67, 'Flyover: board FRIDAY, a whole bike race with start numbers streams down the street toward the car', 'flyover', [18, 1, LANE],
  size='wide', angle=250, height=14, transition='cut', state={'door': 0, 'board': 'FRIDAY'},
  actors=[rider(f'p{k}', 2 + (k % 4) * 1.6 - k // 4 * 2.2, 14 + (k % 4) * 1.6 - k // 4 * 2.2, 2.2, z=LANE - .3 + (k % 3) * .4) for k in range(12)])
B('b11', 73, 'Orbit around the open door: twelve riders brake and pile up against it, camera shakes on "door"', 'orbit', [23.5, 1.0, 3.0],
  size='full', angle=230, arc=60, height=1.2, anim=[door(0, .15)], shake=[{'at': rel(76, 73), 'amp': .06, 'dur': .45}],
  actors=[rider(f'p{k}', 17 + (k % 4) * .5 - k // 4 * 1.2, 22.6 - k * .15, .6 + k * .08, crash={'dist': .8 + .1 * k, 'h': .6, 'land': 0}, z=LANE - .3 + (k % 3) * .4) for k in range(12)]
  + [dave_in([{'at': 0, 'pose': 'give'}, {'at': rel(75, 73), 'pose': 'shrugPalms'}], [face(0, 'wide', 'o', 'raised')])])
# --- Brücke ---
B('b12', 77, 'Crane up and away from the pile-up, light turns to golden hour: things fall apart', 'pullOut', [23.5, 1.0, 3.0],
  size='full', angle=200, transition='dissolve', light='golden-hour', state={'door': 1},
  actors=[dave_in([{'at': 0, 'pose': 'scratch'}, {'at': 1.2, 'pose': 'thinkChin'}], [face(0, 'side', 'line', 'worried')])])
B('b13', 85, 'The neighbor walks up and slaps a note on the driver window: OTHER HAND.', 'pushIn', [24.0, 1.45, 3.45],
  size='medium', angle=200, light='golden-hour', state={'door': 0, 'note': 'OTHER|HAND.'}, anim=[{'key': 'noteIn', 'from': 0, 'to': 1, 't0': rel(93, 85) - .2, 't1': rel(93, 85) + .1, 'ease': 'lin'}],
  actors=[{'id': 'nb', 'pos': [23.4, 0, 2.6], 'walk': {'from': [19.5, 0, 2.4], 'to': [23.4, 0, 2.6], 't': [0, 1.0]},
           'poses': [{'at': 0, 'pose': 'stand'}, {'at': 1.0, 'pose': 'give'}, {'at': rel(93, 85), 'pose': 'pointYou'}],
           'props': [{'at': 0, 'prop': 'notice'}, {'at': rel(93, 85), 'prop': None}], 'faces': [face(0, 'squint', 'line', 'angry')]},
          dave_in([{'at': 0, 'pose': 'drive'}], [face(0, 'dot', 'line'), face(rel(93, 85), 'wide', 'o', 'raised')], grip='wheel')])
# --- Wendung ---
B('b14', 95, 'Through the windshield: Dave reads the note, confused, then shrugs: fine', 'raw', None, size='close', light='golden-hour',
  camera={'from': [27.3, 1.68, 4.15], 'to': [26.6, 1.62, 4.1], 'look': [23.95, 1.32, 3.98], 'fov': 40, 'ease': 'ios'}, state={'door': 0},
  actors=[dave_in([{'at': 0, 'pose': 'thinkChin'}, {'at': rel(97, 95), 'pose': 'shrugPalms'}], [face(0, 'side', 'o', 'worried'), face(rel(97, 95), 'squint', 'smirk', 'oneup')])])
B('b15', 100, 'Orbit through the passenger window: Dave reaches across his body with the far hand, his torso twists with it', 'orbit', [23.95, 1.2, 3.98],
  size='medium', angle=10, arc=-45, height=.35, light='golden-hour', state={'door': 0},
  actors=[dave_in([{'at': 0, 'pose': 'drive'}, {'at': rel(104, 100), 'pose': 'reachAcross'}], [face(0, 'dot', 'line'), face(rel(109, 100), 'side', 'closed', 'raised')], twist=[{'at': rel(109, 100), 'deg': 35}])])
B('b16', 112, "Over Dave's shoulder: camera turns with his head to the mirror, then the bike lane, a cyclist approaching", 'raw', None, size='close',
  light='golden-hour', camera={'keys': [{'pos': [24.25, 1.55, 4.35], 'look': [24.6, 1.4, 3.6], 'fov': 50}, {'pos': [24.2, 1.55, 4.3], 'look': [25.3, 1.35, 3.3], 'fov': 46},
                                        {'pos': [24.1, 1.55, 4.25], 'look': [19.0, 1.0, LANE], 'fov': 42}], 'ease': 'ios'}, state={'door': 0},
  actors=[rider('r1', 8, 17, 3.2), dave_in([{'at': 0, 'pose': 'reachAcross'}], [face(0, 'side', 'closed', 'raised')], twist=[{'at': 0, 'deg': 35}])])
# --- Erklärung ---
B('b17', 127, 'Top-down over the car: a red curved arrow draws from the far hand to the handle, title DUTCH REACH on the asphalt', 'highAngle', [24, .5, 3.9],
  size='full', angle=200, height=6, transition='cut', light='exterior-sunny', state={'door': 0, 'label': True}, anim=[{'key': 'arrow', 'from': 0, 'to': 1, 't0': .1, 't1': rel(130, 127)}],
  actors=[dave_in([{'at': 0, 'pose': 'reachAcross'}], [face(0, 'happy', 'grin', 'raised')], twist=[{'at': 0, 'deg': 35}])])
B('b18', 141, 'Orbit: a green sight cone sweeps from Dave over his shoulder onto the bike lane, the rider is seen', 'orbit', [23.95, 1.2, 3.8],
  size='full', angle=170, arc=50, height=.8, state={'door': 0}, anim=[{'key': 'cone', 'from': 0, 'to': 1, 't0': rel(142, 141), 't1': rel(145, 141)}],
  actors=[rider('r1', 12, 20, 1.9), dave_in([{'at': 0, 'pose': 'reachAcross'}], [face(0, 'side', 'smile', 'raised')], twist=[{'at': 0, 'deg': 35}])])
# --- Fakten ---
B('b19', 149, 'Dave on the sidewalk holds up a thick book HIGHWAY CODE, flag on the open car door says UK, push-in', 'pushIn', [22.5, 1.3, 6.8],
  size='medium', angle=200, transition='whip', state={'door': 1},
  actors=[{'id': 'dave', 'pos': [22.5, .15, 6.8], 'poses': [{'at': 0, 'pose': 'holdUp'}, {'at': rel(155, 149), 'pose': 'present'}],
           'props': [{'at': 0, 'prop': 'book', 'note': 'HIGHWAY|CODE'}], 'faces': [face(0, 'happy', 'grin', 'raised')]}])
B('b20', 159, 'Insert: the book page flips to RULE 239, the word "should" circled', 'insert', [22.5, 1.3, 6.8], size='xclose', angle=200,
  actors=[{'id': 'dave', 'pos': [22.5, .15, 6.8], 'poses': [{'at': 0, 'pose': 'holdUp'}, {'at': .5, 'pose': 'present'}],
           'props': [{'at': 0, 'prop': 'book', 'note': 'RULE|239'}], 'faces': [face(0, 'smug', 'grin')]}])
B('b21', 162, 'Low angle: Dave points at the rule line "MUST", behind him the door opens slowly and a cyclist passes safely', 'lowAngle', [22.5, 1.1, 6.8],
  size='full', angle=190, anim=[door(1.4, 2.3)], shake=[{'at': rel(166, 162), 'amp': .03, 'dur': .3}],
  actors=[{'id': 'dave', 'pos': [22.5, .15, 6.8], 'poses': [{'at': 0, 'pose': 'pointUp'}, {'at': rel(166, 162), 'pose': 'pointYou'}],
           'props': [{'at': 0, 'prop': 'book', 'note': 'YOU|MUST'}], 'faces': [face(0, 'squint', 'line', 'angry')]},
          rider('r2', 14, 30, 2.6)])
B('b22', 175, 'Flyover to a big street scoreboard on a building corner: UK 2011-2015, counters start running', 'flyover', [30, 6, 7.5],
  size='medium', angle=200, height=9, transition='cut', state={'score': True}, anim=[{'key': 'count', 'from': 0, 'to': .25, 't0': .8, 't1': 2.6}],
  actors=[{'id': 'dave', 'pos': [28.5, .15, 7.2], 'walk': {'from': [26.5, .15, 7.2], 'to': [28.5, .15, 7.2], 't': [0, 1.6]}, 'poses': [{'at': 1.6, 'pose': 'pointUp'}], 'faces': [face(0, 'dot', 'line')]}])
B('b23', 182, 'Push-in on the scoreboard, counters land on 8 and 3,108; Dave below takes off his beanie', 'pushIn', [30, 4.2, 8.5],
  size='full', angle=200, height=-1.2, state={'score': True}, anim=[{'key': 'count', 'from': .25, 'to': 1, 't0': 0, 't1': rel(193, 182)}],
  actors=[{'id': 'dave', 'pos': [28.5, .15, 7.2], 'poses': [{'at': 0, 'pose': 'pointUp'}, {'at': rel(186, 182), 'pose': 'stand'}], 'faces': [face(0, 'dot', 'line', 'worried')]}])
B('b24', 195, 'Crane up over the rooftops to a street sign CAMBRIDGE, MASS. 2016 on a lamp post', 'raw', None, size='wide', transition='dissolve',
  camera={'keys': [{'pos': [33, 3, 12], 'look': [30, 4, 8.5], 'fov': 44}, {'pos': [36, 16, 16], 'look': [40, 3, 7], 'fov': 46}, {'pos': [41.5, 3.6, 4.5], 'look': [41.2, 3.4, 7], 'fov': 40}], 'ease': 'ios'},
  state={'street': 'CAMBRIDGE, MASS.|2016', 'score': True},
  actors=[{'id': 'x2', 'pos': [40.2, .15, 7.6], 'walk': {'from': [38, .15, 7.6], 'to': [40.2, .15, 7.6], 't': [0, 1.6]}, 'poses': [{'at': 1.6, 'pose': 'present'}], 'faces': [face(0, 'happy', 'smile')]}])
B('b25', 205, 'Tracking: a driving-school car, the instructor shows the far-hand grip, Dave copies it beside her', 'track', [40, 1.2, 7.4],
  size='full', angle=180, follow='dave', light='exterior-sunny',
  actors=[{'id': 'x2', 'pos': [39.8, .15, 7.9], 'poses': [{'at': 0, 'pose': 'present'}, {'at': .8, 'pose': 'reachAcross'}], 'faces': [face(0, 'happy', 'smile')]},
          {'id': 'dave', 'pos': [38.6, .15, 7.1], 'walk': {'from': [36.4, .15, 7.1], 'to': [38.6, .15, 7.1], 't': [0, 1.2]}, 'poses': [{'at': 1.3, 'pose': 'reachAcross'}], 'faces': [face(0, 'dot', 'line'), face(1.3, 'happy', 'grin')]}])
# --- Auflösung ---
B('b26', 213, 'Board MONDAY again. Inside the car, orbit: far hand, Dave turns, the cyclist appears in the mirror', 'orbit', [23.95, 1.2, 3.98],
  size='medium', angle=10, arc=-40, height=.35, state={'door': 0, 'board': 'MONDAY'},
  actors=[dave_in([{'at': 0, 'pose': 'drive'}, {'at': rel(215, 213), 'pose': 'reachAcross'}], [face(0, 'happy', 'smile'), face(rel(217, 213), 'side', 'closed', 'raised'), face(rel(218, 213), 'wide', 'o', 'raised')],
                  twist=[{'at': rel(217, 213), 'deg': 35}])])
B('b27', 219, 'Low angle from the bike lane: the door stays shut, the rider passes and waves, Dave waves back', 'lowAngle', [22, 1.0, LANE],
  size='full', angle=100, actors=[rider('r3', 15, 27, 2.1, faces=[face(0, 'happy', 'smile'), face(1.0, 'happy', 'grin')], poses=[{'at': 1.0, 'pose': 'wave'}]),
                                  dave_in([{'at': 0, 'pose': 'reachAcross'}, {'at': rel(223, 219), 'pose': 'wave'}], [face(0, 'dot', 'line'), face(rel(223, 219), 'happy', 'grin')])])
B('b28', 226, 'Push-in close on Dave: he shakes his head at his old habit', 'pushIn', [23.95, 1.35, 3.98], size='close', angle=200, state={'door': 0},
  actors=[dave_in([{'at': 0, 'pose': 'scratch'}, {'at': rel(230, 226), 'pose': 'shrugPalms'}], [face(0, 'side', 'smirk', 'oneup'), face(rel(230, 226), 'squint', 'line', 'angry')])])
B('b29', 231, 'Orbit: far hand, door opens safely after the bike lane is clear, Dave steps out', 'orbit', [24, 1.1, 3.6], size='full', angle=200, arc=-35, height=.5,
  anim=[door(.4, 1.0)], actors=[dave_in([{'at': 0, 'pose': 'reachAcross'}, {'at': 1.0, 'pose': 'thumbsUp'}], [face(0, 'happy', 'grin', 'raised')], twist=[{'at': 0, 'deg': 35}])])
# --- Schleife ---
B('b30', 235, "Insert on the door handle like the opening; dusk falls; Dave's left hand twitches toward it", 'insert', [24.2, 1.0, 3.55],
  size='close', angle=200, transition='dissolve', light='golden-hour', state={'door': 0},
  actors=[dave_in([{'at': 0, 'pose': 'drive'}, {'at': 1.0, 'pose': 'give'}], [face(0, 'smug', 'grin')])])
B('b31', 247, 'Night: crane up from the car into the aerial, a cyclist rides toward the car under the street lamps', 'raw', None, size='wide',
  transition='dissolve', set='cn', light='night-street',
  camera={'keys': [{'pos': [21.5, 1.6, 1.2], 'look': [24, 1, 3.6], 'fov': 42}, {'pos': [10, 20, -14], 'look': [24, 0, 4], 'fov': 46}, {'pos': [-6, 60, -32], 'look': [24, 0, 6], 'fov': 50}], 'ease': 'ios'},
  actors=[rider('r0', 4, 18, 2.4), dave_in([{'at': 0, 'pose': 'give'}], [face(0, 'smug', 'grin', 'oneup')])])

cast = {
    'dave': {'name': 'Dave (red beanie, blue tee, grey trousers, white sneakers)', 'body': 'human', 'color': '#1f5ad6',
             'hat': {'type': 'beanie', 'color': '#f01616'}, 'hair': {'style': 'messy', 'color': '#7a4420'}},
    'r0': {'name': 'Cyclist (yellow jersey)', 'body': 'human', 'color': '#f2c21b', 'pants': '#2b2f3a', 'skin': '#d9a77c', 'hair': {'style': 'short', 'color': '#3a2416'}},
    'r1': {'name': 'Cyclist (teal jacket)', 'body': 'human', 'color': '#1fa3a0', 'pants': '#3a3f52', 'skin': '#8a5a3a', 'hair': {'style': 'short', 'color': '#1c1614'}},
    'r2': {'name': 'Cyclist (purple tee)', 'body': 'human', 'color': '#7a3fc4', 'pants': '#2f4f7a', 'skin': '#f2c9a0', 'hair': {'style': 'long', 'color': '#c9342b'}},
    'r3': {'name': 'Cyclist (green jersey)', 'body': 'human', 'color': '#2f9a4a', 'pants': '#2b2f3a', 'skin': '#f2c9a0', 'hair': {'style': 'messy', 'color': '#e0a030'}},
    'pz': {'name': 'Pizza rider (red cap, white shirt)', 'body': 'human', 'color': '#f4f1e8', 'pants': '#c9342b', 'skin': '#c48a5c',
           'hat': {'type': 'beanie', 'color': '#c9342b'}, 'hair': {'style': 'short', 'color': '#1c1614'}},
    'cr': {'name': 'Courier (orange vest)', 'body': 'human', 'color': '#e07a2e', 'pants': '#2f4f7a', 'skin': '#8a5a3a', 'hair': {'style': 'short', 'color': '#1c1614'}},
    'nb': {'name': 'Neighbor (lilac cardigan, grey bun, glasses)', 'body': 'human', 'color': '#b48ad6', 'pants': '#4a4a5a', 'skin': '#f2c9a0',
           'hair': {'style': 'long', 'color': '#c8c8cc'}, 'extras': {'glasses': True}},
    'x2': {'name': 'Driving instructor (green coat)', 'body': 'human', 'color': '#2f8a5a', 'pants': '#3a3f52', 'skin': '#f2c9a0', 'hair': {'style': 'long', 'color': '#e0a030'}},
}
for k in range(12):
    cast[f'p{k}'] = {'name': f'Race rider {k + 1}', 'body': 'human', 'color': ['#c9342b', '#1f5ad6', '#f2c21b', '#2f9a4a', '#e07a2e', '#7a3fc4'][k % 6],
                     'pants': '#1c1c24', 'skin': ['#f2c9a0', '#8a5a3a', '#d9a77c', '#c48a5c'][k % 4], 'hat': {'type': 'beanie', 'color': '#f4f1e8'}, 'extras': {'tag': str(k + 1)}}

SB = {'slug': 'dutch-reach', 'format': 'story', 'duration': 69.8, 'grade': {'exposure': 1.3, 'sat': 1.0, 'charSat': 1.0, 'contrast': 1.05, 'scurve': 0, 'ink': 0, 'gamma': 1.15}, 'words': 'vo/vo_words.json', 'vo': 'vo/vo.flac', 'cast': cast,
      'sets': [{'id': 'c', 'type': 'city', 'origin': [0, 0, 0], 'opts': {'bikeLane': True}},
               {'id': 'cn', 'type': 'city', 'origin': [0, 0, 2000], 'opts': {'night': True, 'bikeLane': True}}],
      'captions': {'y': 1344, 'emph': ['left', 'fly.', 'Pop.', 'Other', 'Dutch', 'Reach.', 'farthest', '239.', 'must', '8', 'Far', 'Safe']},
      'beats': beats}
# Kamera-Korrekturen nach Stills 21.12.2026 (angle 90 = vor dem Auto, 180 = Fahrerseite; 200 lag hinten links: B-Säule vor Daves Gesicht)
OV = {
 'b03': {'angle': 140}, 'b04': {'move': 'orbit', 'subject': [24.0, 1.0, 3.6], 'size': 'full', 'distK': 1.7, 'angle': 160, 'arc': 25, 'height': 1.0},
 'b05': {'state': {'door': 1, 'traffic': False}, 'move': 'pushIn', 'subject': [26.6, .5, 3.2], 'size': 'full', 'distK': 1.3, 'angle': 140, 'height': 1.0},
 'b06': {'angle': 135, 'subject': [23.95, 1.3, 3.98]}, 'b09': {'angle': 135, 'subject': [23.95, 1.3, 3.98]},
 'b07': {'follow': None, 'move': 'orbit', 'subject': [25.2, 1.0, 4.8], 'size': 'full', 'distK': 1.7, 'angle': 160, 'arc': 30, 'height': 1.0},
 'b08': {'subject': [25.2, .3, 7.0], 'angle': 300, 'size': 'medium', 'height': .5},
 'b12': {'move': 'raw', 'camera': {'keys': [{'pos': [21.8, 1.7, 1.4], 'look': [23.6, 1.1, 3.4], 'fov': 44}, {'pos': [19.5, 6, -2.5], 'look': [23.5, .8, 3.2], 'fov': 46}, {'pos': [16.5, 13, -7.5], 'look': [23.5, .5, 3.4], 'fov': 48}], 'ease': 'ios'}}, 'b13': {'size': 'full'},
 'b15': {'angle': 70, 'arc': 30, 'height': .4},
 'b16': {'move': 'raw', 'state': {'door': 0, 'traffic': False}, 'camera': {'keys': [{'pos': [23.7, 1.8, 2.95], 'look': [25.0, 1.5, 3.15], 'fov': 46}, {'pos': [23.6, 1.8, 2.9], 'look': [22.5, 1.5, -1.5], 'fov': 44}, {'pos': [23.5, 1.78, 2.9], 'look': [15.0, 1.0, 3.15], 'fov': 40}], 'ease': 'ios'}},
 'b20': {'move': 'pushIn', 'size': 'close', 'subject': [20.6, 1.15, 6.8]},
 'b23': {'size': 'wide'},
 'b26': {'angle': 70, 'arc': 35, 'height': .4},
 'b27': {'angle': 150, 'subject': [23.0, 1.0, 3.3], 'distK': 1.3},
 'b28': {'angle': 100}, 'b29': {'angle': 150, 'arc': 30},
 'b30': {'move': 'raw', 'camera': {'from': [26.2, 1.55, 4.0], 'to': [25.6, 1.5, 3.95], 'look': [24.1, 1.2, 3.75], 'fov': 40, 'ease': 'ios'}},
}
for b in beats: b.update(OV.get(b['id'], {}))
# b16: Radfahrer fährt an der Kamera vorbei auf das Auto zu
next(b for b in beats if b['id'] == 'b16')['actors'][0] = rider('r1', 7, 16.5, 3.2)
# b19-b21: Dave mit dem Buch hinter dem Auto (x 20.5), sonst steht die Kamera im Auto
for b in beats:
    if b['id'] in ('b19', 'b20', 'b21'):
        if b['id'] != 'b20': b['subject'] = [20.5] + b['subject'][1:]
        for a in b['actors']:
            if a['id'] == 'dave': a['pos'] = [20.5, .15, 6.8]
# b24: Kranweg über der Straße statt durch den Block
next(b for b in beats if b['id'] == 'b24')['camera']['keys'] = [{'pos': [33, 3, 4], 'look': [30, 4, 8.5], 'fov': 44}, {'pos': [39, 11, -1.5], 'look': [42.2, 3.5, 6.4], 'fov': 44}, {'pos': [42.2, 3.7, 0.6], 'look': [42.2, 3.45, 6.4], 'fov': 40}]
next(b for b in beats if b['id'] == 'b25').update({'follow': None, 'move': 'pushIn', 'subject': [39.2, 1.1, 7.5], 'size': 'full'})
for i, b in enumerate(beats):
    if b.get('subject') is None: b.pop('subject', None)
    b['say'] = ' '.join(x['text'] for x in W[b['w0']:beats[i + 1]['w0'] if i + 1 < len(beats) else len(W)])
beats[-1]['w1'] = len(W) - 1
# b21: Kamera auf der Fahrbahnseite, Rad wischt im Vordergrund vorbei statt durch die Linse
_b = next(b for b in beats if b['id'] == 'b21')
_b.update({'move': 'raw', 'camera': {'from': [19.6, 0.35, 1.5], 'to': [20.0, 0.3, 2.1], 'look': [20.5, 1.35, 6.8], 'fov': 46, 'ease': 'ios'}})
_b.setdefault('state', {})['traffic'] = False
# b25: weiter hinten starten, damit beide Figuren ins Hochformat passen
next(b for b in beats if b['id'] == 'b25').update({'move': 'raw', 'camera': {'from': [39.2, 1.25, 1.4], 'to': [39.2, 1.2, 3.6], 'look': [39.2, 1.05, 7.5], 'fov': 46, 'ease': 'ios', 'handheld': 1}})
json.dump(SB, open(os.path.join(D, 'storyboard.json'), 'w'), indent=1)
print(len(beats), 'beats')
