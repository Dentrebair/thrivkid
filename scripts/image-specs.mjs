// Prompts for AI-generated photos. The elephant and the green leaf are Wikimedia Commons
// photos instead (see public/media/credits.json).
//
// tier 0 = "anchors": the one child, one bottle, one table… every later scene reuses.
// tier 1 = scenes that pass anchors in as reference images so they stay identical.
// Demonstration frames are not listed here: generate-images.mjs builds them from the
// lesson content (caption + that lesson's own prompt pictures as references).

export const STYLE =
  "Photorealistic photograph, as if taken with a full-frame camera and 35mm lens in soft natural daylight. " +
  "Realistic textures, proportions and skin. Simple, tidy, uncluttered background. " +
  "No text, no logos, no watermark. Not a cartoon, not an illustration, not a 3D render. " +
  "Set in South India (Tamil Nadu, Kerala, Karnataka): people, homes, food, streets, vehicles and shops look as they do there today.";

const HOME = "inside a tidy modern South Indian apartment with plain light-cream walls and a light tiled floor";
const SOUTH = "in a South Indian town (Tamil Nadu, Kerala or Karnataka)";

const OBJ = (what) => `Product-style photo of ${what}, centred, whole object in frame, on a plain light-grey background with a soft shadow.`;

// Anchors -------------------------------------------------------------------
export const CHILD = "/media/people/boy.webp";
export const GIRL = "/media/people/girl.webp";
export const MAN = "/media/people/man.webp";
export const WOMAN = "/media/people/woman.webp";

const P = {
  boy: "a 6-year-old Indian boy with short black hair, wearing a plain green t-shirt and navy-blue shorts, barefoot",
  girl: "a 6-year-old Indian girl with black hair in two plaits, wearing a plain yellow cotton dress",
  man: "an Indian man in his mid-thirties with short black hair and a trimmed beard, wearing a light-blue shirt and dark trousers",
  woman: "a South Indian woman in her early thirties wearing a simple maroon cotton saree, long black hair in a plait with a few jasmine flowers",
};

const person = (who) => `Full-body photo of ${who}, standing naturally and facing the camera with a gentle smile, ${HOME}.`;

export const SPECS = [
  // People (anchors)
  { src: CHILD, tier: 0, aspect: "3:4", prompt: person(P.boy) },
  { src: GIRL, tier: 0, aspect: "3:4", prompt: person(P.girl) },
  { src: MAN, tier: 0, aspect: "3:4", prompt: person(P.man) },
  { src: WOMAN, tier: 0, aspect: "3:4", prompt: person(P.woman) },

  // Objects reused across lessons (anchors)
  { src: "/media/household/bottle.webp", tier: 0, prompt: OBJ("a blue stainless-steel water bottle with a white screw cap, standing upright, about 25 cm tall") },
  { src: "/media/furniture/table.webp", tier: 0, prompt: `A simple brown wooden table with four straight legs and nothing on it, seen from the front at a child's eye level, standing against a plain wall ${HOME}.` },
  { src: "/media/furniture/chair.webp", tier: 0, prompt: `A simple brown wooden chair with four legs and a straight back, nothing on it, against a plain wall ${HOME}.` },
  { src: "/media/household/box.webp", tier: 0, prompt: OBJ("an open, empty brown cardboard box with its flaps folded out, about 40 cm wide") },
  { src: "/media/household/ball.webp", tier: 0, prompt: OBJ("a shiny red rubber play ball about 20 cm across") },
  { src: "/media/household/plate.webp", tier: 0, prompt: OBJ("a plain round white ceramic dinner plate, seen from slightly above") },
  { src: "/media/household/pillow.webp", tier: 0, prompt: OBJ("a plain white rectangular bed pillow") },
  { src: "/media/household/toys.webp", tier: 0, prompt: "A few children's toys on a light tiled floor: a toy car, wooden blocks and a small teddy bear, nothing else in frame." },
  { src: "/media/household/toy-box.webp", tier: 0, prompt: OBJ("an open blue plastic toy storage box, empty") },
  { src: "/media/household/fridge.webp", tier: 0, prompt: `A white single-door refrigerator, closed, standing in a kitchen ${HOME}.` },
  { src: "/media/household/door.webp", tier: 0, prompt: `A closed brown wooden front door of a flat seen from inside, with an empty floor area in front of it, ${HOME}.` },
  { src: "/media/household/vegetable-basket.webp", tier: 0, prompt: OBJ("an empty woven cane vegetable basket") },
  { src: "/media/household/fruit-basket.webp", tier: 0, prompt: OBJ("an empty round woven fruit basket") },
  { src: "/media/household/clothes-basket.webp", tier: 0, prompt: OBJ("an empty tall plastic laundry basket for clothes, light grey") },
  { src: "/media/school/book.webp", tier: 0, prompt: OBJ("a closed children's picture book with a plain orange cover and no writing") },
  { src: "/media/school/bag.webp", tier: 0, prompt: OBJ("a red children's school backpack, zipped closed") },
  { src: "/media/clothes/clothes.webp", tier: 0, prompt: OBJ("a small neat stack of folded children's clothes: t-shirts and shorts in plain colours") },
  { src: "/media/clothes/shoes.webp", tier: 0, prompt: OBJ("a pair of black children's school shoes") },
  { src: "/media/clothes/t-shirt.webp", tier: 0, prompt: OBJ("a plain blue polo t-shirt for a child, laid flat") },
  { src: "/media/food/egg.webp", tier: 0, prompt: OBJ("two plain white chicken eggs") },

  // South Indian versions of everyday things (these replaced foreign-looking stock photos).
  ...Object.entries({
    "food/rice": "a heap of plain cooked white rice served on a fresh green banana leaf, seen from slightly above",
    "food/bread": "a small stack of soft white sandwich-bread slices, the kind sold in packets at South Indian bakeries, no packet",
    "fruits/banana": "a small bunch of ripe yellow bananas of the kind sold in South India, still joined at the stem",
    "fruits/mango": "one whole ripe yellow Banganapalli mango",
    "fruits/fruits": "a few fruits together: a yellow banana, a yellow Banganapalli mango, a green guava, a red pomegranate and an orange",
    "vegetables/vegetables": "a small heap of vegetables from a South Indian market: small purple brinjals, green ladies finger, red tomatoes, green chillies, two drumsticks and a carrot",
    "vegetables/brinjal": "three small round purple brinjals with green stalks, the kind sold in South Indian markets",
    "vegetables/pumpkin": "one whole South Indian pumpkin (parangikai): broad, flattened and ribbed, with orange skin",
    "clothes/cap": "a plain blue cotton cap for a child with a front peak, no logo",
    "school/eraser": "one plain white rectangular school eraser of the kind Indian children use, no writing",
    "school/pencil": "one sharpened school pencil painted with red and black stripes along its length, the kind Indian children use, no writing",
    "household/cup": "a plain white ceramic tea cup with a handle, no saucer",
    "household/spoon": "one plain stainless-steel table spoon, as used in South Indian homes",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: OBJ(what) })),
  { src: "/media/concepts/yellow-banana.webp", tier: 1, refs: ["/media/fruits/banana.webp"], prompt: OBJ("one ripe yellow banana like the ones in the reference") },

  // More vegetables and fruits: one whole item, colour matching its sentence ("Cauliflower is white color").
  ...Object.entries({
    "vegetables/cauliflower": "one whole fresh white cauliflower head with a few green leaves around it",
    "vegetables/cucumber": "two whole fresh green cucumbers",
    "vegetables/capsicum": "one whole fresh green capsicum (bell pepper)",
    "vegetables/radish": "two whole long white radishes (mooli) with short green tops",
    "vegetables/corn": "one fresh yellow corn cob with the husk peeled back",
    "vegetables/beans": "a small heap of fresh green beans",
    "vegetables/ladies-finger": "a small heap of fresh green ladies finger (okra) pods",
    "fruits/watermelon": "one whole round green striped watermelon",
    "fruits/pineapple": "one whole ripe golden-yellow pineapple with its green crown",
    "fruits/strawberry": "three fresh red strawberries with green tops",
    "fruits/pomegranate": "one whole red pomegranate",
    "fruits/guava": "two whole fresh green guavas",
    "fruits/papaya": "one whole ripe yellow papaya",
    "fruits/lemon": "two whole yellow lemons",
    "fruits/coconut": "one whole brown dry coconut with its hairy husk",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: OBJ(what) })),

  // Rooms & furniture (anchors)
  { src: "/media/rooms/bedroom.webp", tier: 0, prompt: `A simple child-friendly bedroom ${HOME}: a single bed with a plain blue bedsheet, a small wooden bedside table with nothing on it, a window with daylight. Wide shot showing the whole room.` },
  { src: "/media/rooms/kitchen.webp", tier: 0, prompt: `A simple clean Indian kitchen ${HOME}: a grey granite counter with nothing on it, a steel sink and white cabinets. Wide shot.` },
  { src: "/media/rooms/bathroom.webp", tier: 0, prompt: `A simple clean bathroom ${HOME}: white tiles, a washbasin with a mirror, a bucket and mug. Wide shot from the doorway.` },
  { src: "/media/rooms/living-room.webp", tier: 0, prompt: `A simple living room ${HOME}: a grey fabric sofa, a small coffee table and a rug. Wide shot.` },
  { src: "/media/furniture/bed.webp", tier: 0, prompt: `A single bed with a plain blue bedsheet and no pillow, seen from the side ${HOME}. Nothing else in the room: no side table, nothing on the walls.` },
  { src: "/media/furniture/cupboard.webp", tier: 0, prompt: `A tall brown wooden two-door clothes cupboard, doors closed, against a plain wall ${HOME}. Nothing else beside it: no side table, lamp, plant or pictures.` },
  { src: "/media/furniture/bookshelf.webp", tier: 0, prompt: `A low white bookshelf with three shelves, partly empty with a few books on the top shelf, against a plain wall ${HOME}.` },
  { src: "/media/furniture/sofa.webp", tier: 0, prompt: `A grey three-seater fabric sofa with nothing on it, against a plain wall ${HOME}.` },

  // Occupations & places
  { src: "/media/occupations/doctor.webp", tier: 0, aspect: "3:4", prompt: "Full-body photo of an Indian woman doctor in a white coat with a stethoscope around her neck, standing in a bright clean clinic corridor, facing the camera." },
  { src: "/media/occupations/doctor-helping.webp", tier: 0, prompt: "An Indian woman doctor in a white coat gently listening to a 6-year-old boy's chest with a stethoscope in a bright clinic room; the boy sits on the examination bed." },
  { src: "/media/occupations/teacher.webp", tier: 0, aspect: "3:4", prompt: "An Indian woman teacher in a simple cotton saree standing beside a green chalkboard in a primary classroom, holding a book, facing the camera. The chalkboard is blank." },
  // "Who is <doing>?" pictures: the same person as the profession photo, doing the job.
  { src: "/media/occupations/teacher-teaching.webp", tier: 1, refs: ["/media/occupations/teacher.webp"], prompt: "The same teacher as the reference standing at the blank green chalkboard and teaching a small class of Indian primary-school children who sit at desks facing her, seen from the back of the classroom. The children's faces are not the focus." },

  // Concepts (reuse anchors)
  { src: "/media/concepts/red-ball.webp", tier: 1, refs: ["/media/household/ball.webp"], prompt: OBJ("the same red ball as the reference") },
  { src: "/media/concepts/blue-bottle.webp", tier: 1, refs: ["/media/household/bottle.webp"], prompt: OBJ("the same blue bottle as the reference") },
  { src: "/media/concepts/circle-plate.webp", tier: 1, refs: ["/media/household/plate.webp"], prompt: "The same round white plate as the reference, photographed from directly above on a plain light-grey background so it reads as a perfect circle." },
  { src: "/media/concepts/square-box.webp", tier: 1, prompt: "A closed square brown gift box with no ribbon, photographed from directly above on a plain light-grey background so it reads as a square." },
  { src: "/media/concepts/big-ball.webp", tier: 1, refs: ["/media/household/ball.webp"], prompt: "A large red ball, the same style as the reference, about 50 cm across, filling most of the frame, on a light tiled floor against a plain wall." },
  { src: "/media/concepts/small-ball.webp", tier: 1, refs: ["/media/household/ball.webp"], prompt: "A small red ball, the same style as the reference, about 6 cm across, small in the middle of the frame, on a light tiled floor against a plain wall." },
  { src: "/media/concepts/big-and-small-ball.webp", tier: 1, refs: ["/media/household/ball.webp"], prompt: "Two red balls of the same style as the reference side by side on a light tiled floor: a big one (50 cm) on the left and a small one (8 cm) on the right. Plain wall behind." },
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/media/concepts/${["one", "two", "three", "four", "five"][n - 1]}-${n === 1 ? "apple" : "apples"}.webp`,
    tier: 1,
    refs: ["/media/fruits/apple.webp"],
    prompt: `Exactly ${n} red ${n === 1 ? "apple" : "apples"} like the reference, spaced apart in a single row on a plain white table top, seen from slightly above. Exactly ${n}, no more, no fewer, nothing else in frame.`,
  })),

  // Actions
  { src: "/media/actions/boy-running.webp", tier: 1, refs: [CHILD], prompt: "The same boy as the reference running across a green park lawn, mid-stride, whole body visible, side view." },
  { src: "/media/actions/boy-eating.webp", tier: 1, refs: [CHILD], prompt: `The same boy as the reference sitting at a table eating rice from a steel plate with his right hand ${HOME}.` },
  { src: "/media/actions/boy-sleeping.webp", tier: 1, refs: [CHILD, "/media/furniture/bed.webp"], prompt: "The same boy as the reference sleeping peacefully on his side on the same bed as the reference, under a light sheet, eyes closed." },
  { src: "/media/actions/girl-walking.webp", tier: 1, refs: [GIRL], prompt: "The same girl as the reference walking along a quiet park path, mid-step, whole body visible, side view." },
  { src: "/media/actions/man-driving.webp", tier: 1, refs: [MAN], prompt: "The same man as the reference driving a car, both hands on the steering wheel, seen from the passenger seat, looking at the road." },
  { src: "/media/actions/woman-cooking.webp", tier: 1, refs: [WOMAN], prompt: "The same woman as the reference stirring a pot on a gas stove in a simple South Indian kitchen, whole upper body visible." },
];

// Positions: same bottle + same table/box, only the position changes.
const BOTTLE = "/media/household/bottle.webp";
const TABLE = "/media/furniture/table.webp";
const BOX = "/media/household/box.webp";
const posShot = "Camera at a child's eye level, straight-on, whole table visible, plain light wall, light tiled floor, nothing else in the scene.";
const boxShot = "Camera at a child's eye level, slightly above, the whole box visible on a light tiled floor against a plain wall, nothing else in the scene.";
SPECS.push(
  { src: "/media/positions/on/bottle-on-table.webp", tier: 1, refs: [BOTTLE, TABLE], prompt: `The blue bottle from the reference standing in the middle of the top of the wooden table from the reference. ${posShot}` },
  { src: "/media/positions/under/bottle-under-table.webp", tier: 1, refs: [BOTTLE, TABLE], prompt: `The blue bottle from the reference standing on the floor directly underneath the wooden table from the reference, clearly between its legs. ${posShot}` },
  { src: "/media/positions/left/bottle-left-of-table.webp", tier: 1, refs: [BOTTLE, TABLE], prompt: `The blue bottle from the reference standing on the floor beside the LEFT side of the wooden table from the reference (left as the viewer sees it). The table top is empty. ${posShot}` },
  { src: "/media/positions/right/bottle-right-of-table.webp", tier: 1, refs: [BOTTLE, TABLE], prompt: `The blue bottle from the reference standing on the floor OUTSIDE the table, about 30 cm to the RIGHT of the table's right legs (right as the viewer sees it), clearly not under the table top. The table top is empty. ${posShot}` },
  { src: "/media/positions/near/bottle-near-table.webp", tier: 1, refs: [BOTTLE, TABLE, "/media/positions/far/bottle-far-from-table.webp"], prompt: `Same wide shot of the same long empty room as the third reference (the "far" photo), with the wooden table on the far left, but now the blue bottle stands on the floor right beside the table, almost touching its leg, and the rest of the room is empty.` },
  { src: "/media/positions/far/bottle-far-from-table.webp", tier: 1, refs: [BOTTLE, TABLE], prompt: `Wide shot of a long empty room: the wooden table from the reference on the far left and the blue bottle from the reference standing on the floor far away on the far right side, with a big empty gap between them.` },
  { src: "/media/positions/inside/bottle-inside-box.webp", tier: 1, refs: [BOTTLE, BOX], prompt: `The blue bottle from the reference standing inside the open cardboard box from the reference, clearly visible inside it. ${boxShot}` },
  { src: "/media/positions/outside/bottle-outside-box.webp", tier: 1, refs: [BOTTLE, BOX], prompt: `The blue bottle from the reference standing on the floor next to, and outside of, the open empty cardboard box from the reference. ${boxShot}` },
  { src: "/media/positions/front/bottle-front-of-box.webp", tier: 1, refs: [BOTTLE, BOX], prompt: `The cardboard box from the reference with its flaps closed, and the blue bottle from the reference standing on the floor directly in front of the box, closer to the camera. ${boxShot}` },
  { src: "/media/positions/behind/bottle-behind-box.webp", tier: 1, refs: [BOTTLE, BOX], prompt: `The cardboard box from the reference with its flaps closed, and the blue bottle from the reference standing directly behind the box, its top half visible above the box. ${boxShot}` },
);

/** Demonstration frames: tier 2. Which people/places a caption mentions decides extra references. */
export function frameSpec(frame, promptMedia) {
  const refs = [CHILD, ...promptMedia.map((m) => m.src)];
  const text = frame.alt.toLowerCase();
  if (/\bman\b/.test(text) && !refs.includes(MAN)) refs.push(MAN);
  if (/\bwoman\b/.test(text) && !refs.includes(WOMAN)) refs.push(WOMAN);
  return {
    src: frame.src,
    tier: 2,
    refs: [...new Set(refs)].slice(0, 4),
    prompt:
      `${frame.alt}. The child is the same boy as the first reference photo (same face, hair and clothes); ` +
      `any objects, furniture, rooms or people match the other reference photos exactly. ` +
      `Show the whole body of the child and the full object and destination, ${HOME}. ` +
      `One clear moment of the action, calm and easy for a young child to understand, nothing distracting in the background.`,
  };
}

// Single-subject photos (objects, meals): the child should see ONE thing to name, with
// nothing else in the frame that could be named instead.
const ONLY = "It is the only thing in the picture: no other objects, animals, people or vehicles anywhere in the frame.";
// In their real place: vehicles, animals and workers stand where you would see them in
// Chennai, with the street around them. The subject stays the hero (large, sharp, near the
// centre) and the setting is softly out of focus; nothing of the same kind sits close by.
const HERO = "It is the clear main subject: large, near the centre, whole subject in frame and in sharp focus. The surroundings are real and lived-in but softly out of focus. Nothing of the same kind close by; any other traffic or people are small and far behind.";
const INPLACE = (what, where) => `${LIVED} Photo of ${what}, ${where}. ${HERO} Number plates blank. ${NO_SIGNS}`;
// Lived-in scenes (places, workplaces, rooms in use): natural, but calm enough to read.
const LIVED = "A natural, candid everyday photo, like a real snapshot, not staged. Calm, not crowded.";
const NO_SIGNS = "No signboards, banners, posters or readable writing anywhere.";
const PORTRAIT = (anchor) => ({
  tier: 1,
  aspect: "3:4",
  refs: [anchor],
  prompt: `${LIVED} Full-body photo of the same person as the reference (same face, hair and clothes), standing and facing the camera with a gentle smile in the living room of their South Indian home. The person is the clear subject, large and sharp; the room behind is real and lived-in but softly out of focus. Nobody else in the picture. ${NO_SIGNS}`,
});
SPECS.push(
  // Learn Things
  { src: "/media/vegetables/cabbage.webp", tier: 0, prompt: OBJ("one whole fresh green cabbage head") + " " + ONLY },
  { src: "/media/food/milk.webp", tier: 0, prompt: OBJ("a stainless-steel tumbler filled to the top with white milk, as used in South Indian homes, the milk clearly visible") + " " + ONLY },
  { src: "/media/concepts/triangle-sandwich.webp", tier: 0, prompt: "One triangle-cut white-bread sandwich lying flat on a round stainless-steel plate, photographed from directly above so the triangle shape is clear, on a plain light-grey surface. " + ONLY },

  // Places look the way they do on a normal day, with people in them doing what the place
  // is for (students in the school yard, traffic on the hospital road). A few people, calm,
  // never a crowd. Still no signboards or writing: generated text comes out garbled.
  { src: "/media/places/school.webp", tier: 0, prompt: `${LIVED} A South Indian government primary school campus in the morning: a single-storey building painted cream and maroon with a long verandah and pillars, a sandy school yard with a neem tree in front. About ten primary-school children in school uniform (white shirt, navy-blue shorts or pinafore) walk with their school bags and play in the yard, and a few stand on the verandah. ${NO_SIGNS}` },
  { src: "/media/places/hospital.webp", tier: 0, prompt: `${LIVED} A mid-size hospital on an ordinary Chennai main road, seen from across the road: a clean four-storey white building with a large red plus sign above the entrance and a white ambulance parked at the gate. In front, everyday Chennai traffic moves calmly on the road: a yellow and black auto rickshaw, two scooters and a car. A few people walk in through the gate. Roadside trees and the footpath are visible. ${NO_SIGNS}` },
  { src: "/media/places/park.webp", tier: 0, prompt: `${LIVED} A neighbourhood children's park in Chennai in the evening: green grass, a walking path, coconut and neem trees. Children play on a swing set and a slide; two parents sit on a stone bench watching. Whole park scene in frame, with the swings and slide in the middle. ${NO_SIGNS}` },
  { src: "/media/places/shop.webp", tier: 0, prompt: `${LIVED} A small South Indian provision shop (petti kadai) on a quiet Chennai street, daytime: glass jars of sweets on the counter, packets on the shelves and banana bunches hanging at the front, under a tiled roof. The shopkeeper, a man in a white shirt and veshti, stands behind the counter handing a packet to a woman in a cotton saree who is buying it. ${NO_SIGNS}` },

  // "Where work?" — the worker inside their workplace, at work, not the building from outside.
  { src: "/media/occupations/doctor-at-hospital.webp", tier: 1, refs: ["/media/occupations/doctor.webp"], prompt: `${LIVED} The same doctor as the reference (same face, white coat, stethoscope) at work inside a South Indian hospital ward: she stands beside a hospital bed checking an elderly patient, holding a medical file. Behind her: a row of hospital beds with white sheets and green curtains, a saline drip stand, and a nurse in a white uniform. Bright, clean ward, daylight from windows. ${NO_SIGNS}` },
  { src: "/media/occupations/teacher-at-school.webp", tier: 1, refs: ["/media/occupations/teacher.webp", "/media/places/school.webp"], prompt: `${LIVED} The same teacher as the first reference (same face and saree) at work at the school in the second reference: she stands on the school verandah in the morning, smiling, as primary-school children in uniform with school bags line up in front of her in the sandy yard. The cream and maroon school building with pillars is behind her. Teacher's whole body visible. ${NO_SIGNS}` },

  // Rooms: the room photo stays empty (it is also the destination in "Go to bedroom"); the
  // "for sleeping / cooking / sitting" step shows the room in use. The bathroom stays empty.
  { src: "/media/rooms/bedroom-sleeping.webp", tier: 1, refs: ["/media/rooms/bedroom.webp", CHILD], prompt: `${LIVED} The same bedroom as the first reference (same bed, blue bedsheet, window). The boy from the second reference lies asleep in the bed under a light blanket, head on the pillow, eyes closed. Soft early-morning light. Wide shot showing the whole room.` },
  { src: "/media/rooms/kitchen-cooking.webp", tier: 1, refs: ["/media/rooms/kitchen.webp", WOMAN], prompt: `${LIVED} The same kitchen as the first reference (grey granite counter, steel sink, white cabinets). The woman from the second reference stands at a two-burner gas stove on the counter, stirring a pot of sambar with a ladle; a few steel vessels and a small spice box (anjarai petti) sit beside it. Wide shot showing the kitchen.` },
  { src: "/media/rooms/living-room-sitting.webp", tier: 1, refs: ["/media/rooms/living-room.webp", MAN, WOMAN, CHILD], prompt: `${LIVED} The same living room as the first reference (grey fabric sofa, small coffee table, rug). The man, the woman and the boy from the other references sit together on the sofa, relaxed and talking, cups of tea on the coffee table. Wide shot showing the whole room.` },

  // People & Places
  { src: "/media/occupations/police-stopping-cars.webp", tier: 1, refs: ["/media/occupations/police.webp"], prompt: "The same police officer as the reference standing at a road crossing with one arm raised, palm out, stopping two cars, which wait in front of him. Whole body of the officer visible, quiet street, daytime." },
  { src: "/media/people/portrait/boy.webp", ...PORTRAIT(CHILD) },
  { src: "/media/people/portrait/girl.webp", ...PORTRAIT(GIRL) },
  { src: "/media/people/portrait/man.webp", ...PORTRAIT(MAN) },
  { src: "/media/people/portrait/woman.webp", ...PORTRAIT(WOMAN) },
  { src: "/media/people/baby.webp", tier: 0, prompt: `A 10-month-old South Indian baby in a plain white onesie sitting on a plain cream blanket on the floor, against a plain light-cream wall. ${ONLY}` },

  // Actions
  { src: "/media/actions/boy-sitting.webp", tier: 1, refs: [CHILD, "/media/furniture/chair.webp"], prompt: `The same boy as the reference sitting still on the same wooden chair as the reference, hands on his knees, whole body visible, against a plain light-cream wall on a light tiled floor. Only the boy and the chair in the picture, nothing else.` },

);

// More vehicles, clothes and South Indian meals. The colour in each prompt is the colour its sentence names.
const DISH = (what) => `Photo of ${what}, seen from slightly above, on a plain light-grey table. ${ONLY}`;
SPECS.push(
  ...Object.entries({
    shirt: "a plain white full-sleeve button-front shirt for a child, laid flat",
    pant: "a pair of plain navy-blue full-length trousers for a child, laid flat",
    shorts: "a pair of plain green cotton shorts for a child, laid flat",
    frock: "a plain pink cotton frock (dress) for a little girl, laid flat",
    saree: "a red silk saree with a gold border, neatly folded",
    dhoti: "a white cotton dhoti (veshti) with a thin gold border, neatly folded",
    slippers: "a pair of blue and white rubber slippers (hawai chappals)",
  }).map(([id, what]) => ({ src: `/media/clothes/${id}.webp`, tier: 0, prompt: OBJ(what) + " " + ONLY })),
  ...Object.entries({
    idli: "three soft white idlis on a round stainless-steel plate",
    dosa: "one golden crispy dosa, folded, on a round stainless-steel plate",
    pongal: "a serving of ven pongal (rice and moong dal, with pepper and ghee) on a round stainless-steel plate",
    upma: "a serving of rava upma on a round stainless-steel plate",
    poori: "three puffed golden pooris on a round stainless-steel plate",
    appam: "two appams (lacy hoppers with a soft centre) on a round stainless-steel plate",
    meals: "a full South Indian lunch on a banana leaf: rice in the middle with small portions of sambar, rasam, two vegetable side dishes, curd and a papad around it",
    "sambar-rice": "a serving of sambar rice on a round stainless-steel plate",
    "curd-rice": "a serving of white curd rice on a round stainless-steel plate",
    "lemon-rice": "a serving of yellow lemon rice on a round stainless-steel plate",
    chapati: "two chapatis, one folded, on a round stainless-steel plate",
    idiyappam: "a few white idiyappam (string hoppers) on a round stainless-steel plate",
    "ragi-mudde": "two round ragi balls (ragi mudde) on a round stainless-steel plate",
    uthappam: "one thick uthappam topped with onion and tomato on a round stainless-steel plate",
    sundal: "a small steel bowl of chickpea sundal with grated coconut",
    "boiled-peanuts": "a small heap of boiled peanuts in their shells in a steel bowl",
    "roasted-corn": "one roasted corn cob with dark char marks, lying on a plain plate",
    sprouts: "a small steel bowl of green moong sprouts",
  }).map(([id, what]) => ({ src: `/media/meals/${id}.webp`, tier: 0, prompt: DISH(what) })),
  ...Object.entries({
    "orange-juice": "fresh orange juice of a strong, deep orange colour (clearly orange, not yellow)",
    "watermelon-juice": "fresh red watermelon juice",
    "mango-juice": "thick mango juice of a bright lemon-yellow colour (clearly yellow, not orange)",
    "grape-juice": "dark purple grape juice",
  }).map(([id, what]) => ({ src: `/media/meals/${id}.webp`, tier: 0, prompt: DISH(`a tall clear glass filled with ${what}, no straw, no fruit beside it`) })),
);

// Vehicles, animals and workers in their real Chennai surroundings (replaces the plain-wall
// versions). The colour in each prompt is the colour its sentence names.
const BUS = "a modern 12-metre low-floor electric Chennai city bus (MTC): red-orange body, black tinted glass front with a dark, blank LED route display, a black window band and large side windows, no writing, logos or numbers anywhere on it";
SPECS.push(
  { src: "/media/vehicles/bus.webp", tier: 0, prompt: INPLACE(`${BUS}, front-side view`, "driving along a tree-lined Chennai main road in the daytime") },
  { src: "/media/occupations/driver.webp", tier: 0, prompt: `${LIVED} An Indian bus driver in a khaki uniform shirt driving a modern Chennai city bus, photographed from inside the bus beside and slightly behind him: both hands on the large steering wheel, eyes on the road. Through the big windscreen a Chennai road with light traffic is visible ahead, softly out of focus. ${NO_SIGNS}` },
  { src: "/media/occupations/driver-driving-bus.webp", tier: 1, refs: ["/media/occupations/driver.webp", "/media/vehicles/bus.webp"], prompt: INPLACE("the same red-orange city bus as the second reference driving along a Chennai main road, front-side view from the kerb, with the same driver as the first reference clearly visible through the windscreen, hands on the steering wheel", "in the daytime") },
  { src: "/media/vehicles/car.webp", tier: 0, prompt: INPLACE("a red modern compact hatchback car (like a Maruti Swift), side-front view", "parked at the kerb of a quiet residential street in Chennai, with houses, compound gates and a neem tree behind") },
  { src: "/media/vehicles/taxi.webp", tier: 0, prompt: INPLACE("a white compact sedan used as a taxi in Chennai, with a yellow number plate (blank, no characters), side-front view, a driver sitting at the wheel", "waiting at the roadside of a Chennai street") },
  { src: "/media/vehicles/auto-rickshaw.webp", tier: 0, prompt: INPLACE("a yellow and black Indian auto rickshaw, side-front view, the driver sitting in it", "waiting at the roadside of a Chennai street, with small shops behind") },
  { src: "/media/vehicles/lorry.webp", tier: 0, prompt: INPLACE("an Indian goods lorry with an orange cab and an orange open cargo body loaded with a few sacks, side-front view, no painted slogans", "parked under a big roadside tree on a road at the edge of Chennai, with a low compound wall, coconut trees and a few houses behind, no shops") },
  { src: "/media/vehicles/truck.webp", tier: 0, prompt: INPLACE("a blue container truck with a closed blue box body, side-front view", "driving on a wide highway at the edge of Chennai") },
  { src: "/media/vehicles/mini-truck.webp", tier: 0, prompt: INPLACE("a small white mini truck (a light goods carrier like a Tata Ace) with an open cargo bed carrying a few sacks, side-front view", "parked on a Chennai market street") },
  { src: "/media/vehicles/bike.webp", tier: 0, prompt: INPLACE("a black motorcycle standing on its side stand, side view", "parked outside the gate of a house on a quiet Chennai street") },
  { src: "/media/vehicles/scooter.webp", tier: 0, prompt: INPLACE("a red modern scooter (like a Honda Activa or TVS Jupiter) standing on its stand, side view", "parked outside the gate of a house on a quiet Chennai street") },
  { src: "/media/vehicles/cycle.webp", tier: 0, prompt: INPLACE("a black roadster bicycle, the classic Indian kind with a rear carrier, standing on its side stand, side view, no basket", "outside a small roadside tea shop on a Chennai street") },
  { src: "/media/vehicles/tricycle.webp", tier: 0, prompt: INPLACE("a green children's tricycle, side view", "on the paved compound of a Chennai apartment building, near the entrance steps") },
  { src: "/media/vehicles/train.webp", tier: 0, prompt: INPLACE("an Indian Railways electric suburban train arriving at a Chennai suburban railway station, front-side view along the platform", "with a few passengers waiting far down the platform") },
  { src: "/media/vehicles/aeroplane.webp", tier: 0, prompt: INPLACE("a white passenger aeroplane low in the sky with its wheels down, coming in to land, side view, no airline name, logo or flag", "over Chennai rooftops and coconut trees") },

  { src: "/media/animals/dog.webp", tier: 0, prompt: INPLACE("a healthy, calm brown Indian street dog (Indie breed) standing, side view", "on a quiet residential street in Chennai, with house gates and a tree behind") },
  { src: "/media/animals/cow.webp", tier: 0, prompt: INPLACE("a white South Indian cow with curved horns (Ongole / Kangayam type) standing, side view", "at the side of a quiet street in a Tamil Nadu town") },
  { src: "/media/animals/hen.webp", tier: 0, prompt: INPLACE("a brown country hen (nattu kozhi) standing, side view", "in the sandy courtyard of a village house in Tamil Nadu, the tiled-roof house behind") },
  { src: "/media/animals/cat.webp", tier: 0, prompt: INPLACE("a white cat sitting calmly and looking at the camera", "on the front doorstep of a South Indian house, a white kolam drawn on the floor in front") },

  // police-stopping-cars.webp is the same officer: it is the reference here.
  { src: "/media/occupations/police.webp", tier: 1, aspect: "3:4", refs: ["/media/occupations/police-stopping-cars.webp"], prompt: INPLACE("the same police officer as the reference (same face and khaki uniform and cap), standing and facing the camera, whole body visible, no badges with readable text", "at the side of a Chennai traffic junction") },
  { src: "/media/occupations/chef.webp", tier: 0, aspect: "3:4", prompt: `${LIVED} An Indian chef in a white chef's coat and cap stirring a large pot on a stove in a busy, clean South Indian restaurant kitchen. The chef is the clear subject, large and sharp; the kitchen behind (steel counters, vessels, another cook far behind) is softly out of focus. ${NO_SIGNS}` },
);

// Things in the place you would find them (replaces the grey product backdrop). The object's
// own description (and so its colour) is unchanged; only the setting changes. Photos that
// instruction lessons reuse as prompt pictures keep their backdrop so the demonstration
// frames still match: see KEEP_BACKDROP.
const ON = (what, where) =>
  `${LIVED} Photo of ${what}, ${where}. It is the clear main subject: large, near the centre, whole object in frame and in sharp focus, with nothing else on the surface right next to it. The place around it is real and lived-in but softly out of focus. ${NO_SIGNS}`;
const MARKET_FRUIT = "on the wooden board of a fruit seller's push cart at a Chennai street market";
const MARKET_VEG = "on a jute sack on a vegetable vendor's stall at a Chennai market";
const DINING = "on the dining table of a South Indian home, seen from slightly above";
const KITCHEN = "on the grey granite kitchen counter of a South Indian home";
const BED = "laid neatly on the bed in a South Indian home bedroom";
const HANGER = "on a wooden hanger hooked on an open cupboard door in a South Indian home bedroom";
const DESK = "on a child's wooden study desk at home, seen from slightly above";
const PLACE = {
  fruits: MARKET_FRUIT,
  vegetables: MARKET_VEG,
  "food/egg": KITCHEN,
  "food/bread": KITCHEN,
  food: DINING,
  meals: DINING,
  "meals/roasted-corn": "held up at a roadside corn seller's cart on a Chennai street, coal fire glowing below",
  juice: "on the steel counter of a small Chennai juice shop",
  "clothes/t-shirt": HANGER,
  "clothes/shirt": HANGER,
  "clothes/frock": HANGER,
  "clothes/cap": "hanging on a wall hook beside the front door of a South Indian home",
  "clothes/slippers": "left on the front doorstep of a South Indian house, a white kolam on the floor nearby",
  clothes: BED,
  household: DINING,
  school: DESK,
};
const KEEP_BACKDROP = new Set(
  ["household/bottle", "household/box", "household/ball", "household/plate", "household/pillow", "household/toy-box", "household/vegetable-basket", "household/fruit-basket", "household/clothes-basket", "school/book", "school/bag", "clothes/clothes", "clothes/shoes", "fruits/fruits", "vegetables/vegetables"].map((k) => `/media/${k}.webp`),
);
const placeFor = (src) => {
  const key = src.replace("/media/", "").replace(".webp", "");
  if (key.endsWith("-juice")) return PLACE.juice;
  return PLACE[key] ?? PLACE[key.split("/")[0]];
};
// The object as each prompt already describes it, without its old backdrop.
const subject = (prompt) =>
  (prompt.match(/^Product-style photo of (.+?), centred, whole object in frame/) ?? prompt.match(/^Photo of (.+?), seen from slightly above/) ?? [])[1];
for (const spec of SPECS) {
  if (KEEP_BACKDROP.has(spec.src) || !/^\/media\/(fruits|vegetables|food|meals|clothes|household|school)\//.test(spec.src)) continue;
  const what = subject(spec.prompt);
  const where = placeFor(spec.src);
  if (what && where) spec.prompt = ON(what, where);
}

// These were Wikimedia Commons photos on white backgrounds; now generated in place like the rest.
SPECS.push(
  { src: "/media/fruits/apple.webp", tier: 0, prompt: ON("two shiny red apples", MARKET_FRUIT) },
  { src: "/media/fruits/grapes.webp", tier: 0, prompt: ON("one bunch of fresh green grapes", MARKET_FRUIT) },
  { src: "/media/fruits/orange.webp", tier: 0, prompt: ON("two whole ripe orange-coloured oranges", MARKET_FRUIT) },
  { src: "/media/vegetables/carrot.webp", tier: 0, prompt: ON("a few fresh orange carrots", MARKET_VEG) },
  { src: "/media/vegetables/onion.webp", tier: 0, prompt: ON("a few whole pink-skinned Indian onions", MARKET_VEG) },
  { src: "/media/vegetables/potato.webp", tier: 0, prompt: ON("a few whole brown potatoes", MARKET_VEG) },
  { src: "/media/vegetables/tomato.webp", tier: 0, prompt: ON("a few ripe red tomatoes", MARKET_VEG) },
  { src: "/media/clothes/socks.webp", tier: 0, prompt: ON("one pair of plain black children's socks laid side by side, photographed close up so the socks fill most of the frame", BED) },
);
