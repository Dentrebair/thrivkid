/*
 * Phonics for Write it: every word split into syllables, and every syllable into the letter
 * groups that make one sound each. The voice clips live in public/media/audio (made by
 * `npm run audio`, see scripts/generate-audio.mjs).
 *
 * How a breakdown is written:
 *   "c=k ar | r o t"   syllables are split by "|", letter groups by spaces.
 *   "c=k"              the letters c make the sound k (a SOUNDS id below).
 *   "ar"               no "=": the letters are the sound id themselves.
 *   "e="               a silent letter (shown faint, plays nothing).
 * Joined together, the letters must spell the word exactly (the tests check this).
 *
 * Unstressed vowels use the sound of the letter (the "spelling voice": lem-on, not lem-un),
 * because the point is to write the word. Words are said the Indian English way, as at home.
 */

export interface Sound {
  /** IPA, for the voice and for the check that listens to every clip. */
  ipa: string;
  /** A word where the sound is heard plainly, as a hint for the voice. */
  as: string;
}

export const SOUNDS: Record<string, Sound> = {
  b: { ipa: "b", as: "bat" },
  d: { ipa: "d", as: "dog" },
  f: { ipa: "f", as: "fish" },
  g: { ipa: "g", as: "goat" },
  h: { ipa: "h", as: "hen" },
  j: { ipa: "dʒ", as: "jug" },
  k: { ipa: "k", as: "kite" },
  l: { ipa: "l", as: "lion" },
  m: { ipa: "m", as: "man" },
  n: { ipa: "n", as: "net" },
  p: { ipa: "p", as: "pen" },
  r: { ipa: "r", as: "rat" },
  s: { ipa: "s", as: "sun" },
  t: { ipa: "t", as: "tap" },
  v: { ipa: "v", as: "van" },
  w: { ipa: "w", as: "web" },
  y: { ipa: "j", as: "yak" },
  ch: { ipa: "tʃ", as: "chin" },
  sh: { ipa: "ʃ", as: "ship" },
  th: { ipa: "θ", as: "thumb" },
  ks: { ipa: "ks", as: "box" },
  kw: { ipa: "kw", as: "queen" },
  a: { ipa: "æ", as: "apple" },
  e: { ipa: "e", as: "egg" },
  i: { ipa: "ɪ", as: "ink" },
  o: { ipa: "ɒ", as: "on" },
  u: { ipa: "ʌ", as: "up" },
  oob: { ipa: "ʊ", as: "book" },
  ai: { ipa: "eɪ", as: "rain" },
  ee: { ipa: "iː", as: "see" },
  ie: { ipa: "aɪ", as: "kite" },
  oa: { ipa: "oː", as: "boat" },
  oo: { ipa: "uː", as: "moon" },
  yoo: { ipa: "juː", as: "uniform" },
  ar: { ipa: "ɑːr", as: "car" },
  or: { ipa: "ɔːr", as: "fork" },
  er: { ipa: "ər", as: "her" },
  ow: { ipa: "aʊ", as: "cow" },
  oi: { ipa: "ɔɪ", as: "coin" },
  air: { ipa: "eər", as: "chair" },
  le: { ipa: "əl", as: "apple" },
};

/** Every Write it word, by its spelling. */
export const BREAKDOWNS: Record<string, string> = {
  // Fruits
  apple: "a p | p le",
  mango: "m a n | g o=oa",
  lemon: "l e m | o n",
  guava: "g u=w a=ar | v a=u",
  dates: "d a=ai t e= s",
  amla: "a=ar m | l a=u",
  banana: "b a=u | n a=ar | n a=u",
  orange: "o r | a=i n ge=j",
  grapes: "g r a=ai p e= s",
  papaya: "p a=u | p a=ar | y a=u",
  coconut: "c=k o=oa | c=k o=oa | n u t",
  pineapple: "p i=ie n e= | a p | p le",
  watermelon: "w a=or | t er | m e l | o n",
  strawberry: "s t r aw=or | b e r | r y=ee",
  pomegranate: "p o m e= | g r a n | a=i t e=",
  sapota: "s a=u | p o=oa | t a=u",
  jackfruit: "j a ck=k | f r ui=oo t",
  muskmelon: "m u s k | m e l | o n",
  // Vegetables
  onion: "o=u n | i=y o=u n",
  corn: "c=k or n",
  beans: "b ea=ee n s",
  peas: "p ea=ee s",
  mint: "m i n t",
  potato: "p o=oa | t a=ai | t o=oa",
  tomato: "t o=oa | m a=ar | t o=oa",
  carrot: "c=k ar | r o t",
  radish: "r a d | i sh",
  cabbage: "c=k a b | b a=i ge=j",
  pumpkin: "p u m p | k i n",
  brinjal: "b r i n | j a=ar l",
  cucumber: "c=k u=yoo | c=k u m | b er",
  capsicum: "c=k a p | s i | c=k u m",
  cauliflower: "c=k au=o | l i | f l ow | er",
  beetroot: "b ee t | r oo t",
  garlic: "g ar | l i c=k",
  ginger: "g=j i n | g=j er",
  chilli: "ch i l | l i",
  drumstick: "d r u m | s t i ck=k",
  spinach: "s p i n | a=i ch",
  // Animals and birds
  dog: "d o g",
  cat: "c=k a t",
  cow: "c=k ow",
  hen: "h e n",
  goat: "g oa t",
  duck: "d u ck=k",
  fish: "f i sh",
  crow: "c=k r ow=oa",
  frog: "f r o g",
  sheep: "sh ee p",
  horse: "h or s e=",
  lion: "l i=ie | o=u n",
  tiger: "t i=ie | g er",
  elephant: "e l | e | ph=f a=u n t",
  monkey: "m o=u n | k ey=ee",
  parrot: "p a r | r o t",
  rabbit: "r a b | b i t",
  donkey: "d o n | k ey=ee",
  peacock: "p ea=ee | c=k o ck=k",
  buffalo: "b u f | f a=u | l o=oa",
  squirrel: "s qu=kw i r | r e l",
  tortoise: "t or | t oi s e=",
  butterfly: "b u t | t er | f l y=ie",
  // Vehicles
  bus: "b u s",
  car: "c=k ar",
  auto: "au=or | t o=oa",
  bike: "b i=ie k e=",
  taxi: "t a x=ks | i=ee",
  cycle: "c=s y=ie | c=k le",
  lorry: "l o r | r y=ee",
  truck: "t r u ck=k",
  train: "t r ai n",
  van: "v a n",
  jeep: "j ee p",
  boat: "b oa t",
  ship: "sh i p",
  metro: "m e | t r o=oa",
  scooter: "s c=k oo | t er",
  tricycle: "t r i=ie | c=s y=i | c=k le",
  aeroplane: "aer=air | o=oa | p l a=ai n e=",
  tractor: "t r a c=k | t or",
  ambulance: "a m | b u=yoo | l a=u n ce=s",
  helicopter: "h e l | i | c=k o p | t er",
  // Home things
  cup: "c=k u p",
  bed: "b e d",
  box: "b o x=ks",
  ball: "b a=or ll=l",
  sofa: "s o=oa | f a=u",
  door: "d oor=or",
  soap: "s oa p",
  plate: "p l a=ai t e=",
  spoon: "s p oo n",
  chair: "ch air",
  table: "t a=ai | b le",
  towel: "t ow | e l",
  fan: "f a n",
  mat: "m a t",
  lamp: "l a m p",
  comb: "c=k o=oa m b=",
  bowl: "b ow=oa l",
  clock: "c=k l o ck=k",
  glass: "g l a=ar ss=s",
  broom: "b r oo m",
  bottle: "b o t | t le",
  pillow: "p i l | l ow=oa",
  fridge: "f r i dge=j",
  basket: "b a=ar s | k e t",
  cupboard: "c=k u p= | b oar=er d",
  bookshelf: "b oo=oob k | sh e l f",
  bucket: "b u ck=k | e t",
  mirror: "m i r | r or=er",
  window: "w i n | d ow=oa",
  blanket: "b l a n | k e t",
  tumbler: "t u m | b l er",
  toothbrush: "t oo th | b r u sh",
  // School
  pen: "p e n",
  bag: "b a g",
  book: "b oo=oob k",
  scale: "s c=k a=ai l e=",
  desk: "d e s k",
  bell: "b e ll=l",
  glue: "g l ue=oo",
  chalk: "ch a=or l= k",
  pencil: "p e n | c=s i l",
  eraser: "e=i | r a=ai | s er",
  tiffin: "t i f | f i n",
  crayons: "c=k r ay=ai | o n s",
  notebook: "n o=oa t e= | b oo=oob k",
  sharpener: "sh ar p | e n | er",
  blackboard: "b l a ck=k | b oar=or d",
  scissors: "sc=s i s | s= or=er s",
  uniform: "u=yoo | n i | f or m",
  // Clothes
  cap: "c=k a p",
  pant: "p a n t",
  shirt: "sh ir=er t",
  frock: "f r o ck=k",
  saree: "s a=ar | r ee",
  socks: "s o ck=k s",
  shoes: "sh oe=oo s",
  dhoti: "dh=d o=oa | t i=ee",
  belt: "b e l t",
  skirt: "s k ir=er t",
  shorts: "sh or t s",
  slippers: "s l i p | p er s",
  sandals: "s a n | d a=u l s",
  pyjama: "p y=u | j a=ar | m a=u",
  sweater: "s w ea=e | t er",
  raincoat: "r ai n | c=k oa t",
  // Food
  egg: "e gg=g",
  tea: "t ea=ee",
  rice: "r i=ie ce=s",
  milk: "m i l k",
  idli: "i d | l i=ee",
  dosa: "d o=oa | s a=u",
  upma: "u p | m a=u",
  curd: "c=k ur=er d",
  bread: "b r ea=e d",
  poori: "p oo | r i=ee",
  appam: "a p | p a=u m",
  rasam: "r a=ar | s a=u m",
  pongal: "p o n | g a=u l",
  sundal: "s u n | d a=u l",
  chapati: "ch a=u | p a=ar | t i=ee",
  uthappam: "u | th=t a p | p a=u m",
  idiyappam: "i | d i | y a p | p a=u m",
  sambar: "s a=ar m | b ar",
  butter: "b u t | t er",
  biscuit: "b i s | c=k ui=i t",
  chutney: "ch u t | n ey=ee",
  // Shapes
  star: "s t ar",
  heart: "h ear=ar t",
  oval: "o=oa | v a=u l",
  circle: "c=s ir=er | c=k le",
  square: "s qu=kw are=air",
  triangle: "t r i=ie | a n | g le",
  rectangle: "r e c=k | t a n | g le",
  diamond: "d i=ie | a=u | m o=u n d",
  // Colours
  red: "r e d",
  blue: "b l ue=oo",
  green: "g r ee n",
  pink: "p i n k",
  white: "wh=w i=ie t e=",
  black: "b l a ck=k",
  brown: "b r ow n",
  yellow: "y e l | l ow=oa",
  purple: "p ur=er | p le",
  // Places
  park: "p ar k",
  shop: "sh o p",
  hotel: "h o=oa | t e l",
  bank: "b a n k",
  lift: "l i f t",
  tower: "t ow | er",
  cinema: "c=s i n | e | m a=u",
  hospital: "h o s | p i | t a=u l",
  school: "s ch=k oo l",
  bridge: "b r i dge=j",
  airport: "air | p or t",
  supermarket: "s u=oo | p er | m ar | k e t",
  // More fruits and vegetables (2026-12-30)
  fig: "f i g",
  pear: "p ear=air",
  plum: "p l u m",
  kiwi: "k i=ee | w i=ee",
  peach: "p ea=ee ch",
  jamun: "j a=ar | m u n",
  okra: "o=oa | k r a=u",
  yam: "y a m",
  gourd: "g our=or d",
  mushroom: "m u sh | r oo m",
  coriander: "c=k o | r i | a n | d er",
  tapioca: "t a | p i=ee | o=oa | c=k a=u",
  // More school words (2026-12-30)
  map: "m a p",
  globe: "g l o=oa b e=",
  slate: "s l a=ai t e=",
  swing: "s w i n g",
  slide: "s l i=ie d e=",
  classroom: "c=k l a=ar ss=s | r oo m",
  playground: "p l ay=ai | g r ou=ow n d",
  students: "s t u=yoo | d e n t s",
  teacher: "t ea=ee | ch er",
  library: "l i=ie | b r a=u | r y=ee",
  duster: "d u s | t er",
  computer: "c=k o m | p u=yoo | t er",
  // More food (2026-12-30)
  vada: "v a=u | d a=ar",
  ghee: "gh=g ee",
  juice: "j ui=oo ce=s",
  laddu: "l a=u d | d u=oo",
  honey: "h o=u n | ey=ee",
  biryani: "b i r | y a=ar | n i=ee",
  payasam: "p a=ar | y a=u | s a=u m",
  pickle: "p i ck=k | le",
  peanuts: "p ea=ee | n u t s",
};

/** One letter group: the letters as written, and its sound (null when silent). */
export interface Grapheme {
  letters: string;
  sound: string | null;
}

export interface Syllable {
  /** The syllable as written, e.g. "car". */
  text: string;
  graphemes: Grapheme[];
}

export function parseBreakdown(spec: string): Syllable[] {
  return spec.split("|").map((part) => {
    const graphemes = part
      .trim()
      .split(/\s+/)
      .map((token): Grapheme => {
        const [letters, sound] = token.split("=");
        return { letters, sound: sound === undefined ? letters : sound === "" ? null : sound };
      });
    return { text: graphemes.map((g) => g.letters).join(""), graphemes };
  });
}

export function breakdownFor(word: string): Syllable[] | undefined {
  const spec = BREAKDOWNS[word];
  return spec ? parseBreakdown(spec) : undefined;
}

/* ---------- where the clips are ---------- */

const AUDIO = "/media/audio";
export const wordClip = (word: string) => `${AUDIO}/words/${word}.mp3`;
/** Syllables are recorded per word, so "na" in banana sounds the way it does in banana. */
export const syllableClip = (word: string, index: number) => `${AUDIO}/syllables/${word}-${index + 1}.mp3`;
export const soundClip = (id: string) => `${AUDIO}/sounds/${id}.mp3`;

/* ---------- what the phone's voice says when a clip is not recorded yet ---------- */

/*
 * The phone's voice reads letters as English spelling, so a bare syllable often comes out wrong
 * ("cle" in cycle is read "clay"). Until a syllable is recorded, it is said from its sounds
 * instead, spelled the way the phone reads them: c·le → "kul", cy → "sigh", po → "poh".
 * Checked by playing them in the Indian English voice and having Gemini say what it heard.
 */
const SAY: Record<string, string> = {
  ks: "ks", kw: "kw", j: "j", y: "y", ch: "ch", sh: "sh", th: "th",
  a: "a", e: "e", i: "i", o: "o", u: "u", oob: "oo",
  ai: "ay", ee: "ee", ie: "igh", oa: "oa", oo: "oo", yoo: "you",
  ar: "ar", or: "or", er: "ur", ow: "ow", oi: "oy", air: "air", le: "uhl",
};
/** The last sound of a syllable, where the plain letter would be read another way. */
const SAY_END: Record<string, string> = { a: "uh", e: "eh", i: "ih", u: "uh", ie: "y", oa: "oe" };
/** A syllable that is one vowel on its own (the e in el·e·phant). */
const SAY_ALONE: Record<string, string> = { a: "uh", e: "eh", i: "ih", u: "uh", ie: "eye", oa: "oh" };

export function spokenSyllable(syllable: Syllable): string {
  // A silent letter (magic e: pine, note, plate) makes the phone read the spelling right.
  if (syllable.graphemes.some((g) => g.sound === null)) return syllable.text;
  const sounds = syllable.graphemes.map((g) => g.sound as string);
  if (sounds.length === 1) return SAY_ALONE[sounds[0]] ?? SAY[sounds[0]] ?? sounds[0];
  return sounds.map((s, k) => (k === sounds.length - 1 ? SAY_END[s] : undefined) ?? SAY[s] ?? s).join("");
}
