import { FilmDef, Word } from '../../types';
import { DURATION, Film } from './film';
import words from './words.json';

export const sahara: FilmDef = {
  id: 'Sahara',
  duration: DURATION,
  words: words as Word[],
  voice: 'sahara/voice.wav',
  captions: { words: 2, y: 0.62 },
  create: (canvas, o) => Film.create(canvas, o, 'day'),
};
