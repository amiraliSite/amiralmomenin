import { BASE } from './base';

const img = (n: string) => `${BASE}/images/${n}.webp`;

export const IMG = {
  najafNight: img('najaf-night'),
  goldenDome: img('golden-dome'),
  calligraphy: img('calligraphy-ali'),
  kaba: img('kaba-night'),
  kufa: img('kufa-mosque'),
  manuscript: img('manuscript'),
  tiles: img('islamic-tiles'),
  lantern: img('mosque-lantern'),
  minaret: img('minaret'),
  shrineInterior: img('shrine-interior'),
  quranCalligraphy: img('quran-calligraphy'),
};
