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

// Several pieces of one thing (beans, chillies, chalk) lie the way a hand really puts them
// down, never lined up like a product shot. Keep it to a few pieces and nothing else around.
const NATURAL = "They lie the way they would really be put down by hand, not arranged: loosely together in a small pile, touching and overlapping a little, at slightly different angles. Never in a neat row, never evenly spaced, never standing up.";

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
// Shops, salons and offices look the way they do in Chennai today, not an old-style stall.
const CHENNAI_SHOP = "It looks like a shop in Chennai today: modern, bright and tidy, not an old wooden stall. Product packets have no readable brand names.";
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
  { src: "/media/places/shop.webp", tier: 0, prompt: `${LIVED} Inside a modern neighbourhood grocery shop (departmental store) in Chennai today, daytime: bright white lights, a clean tiled floor, neat aisles of tall steel shelves full of packets of rice, dal, oil bottles, biscuits and soaps, and a billing counter with a computer screen and a barcode scanner at the front. The shopkeeper, a man in his forties in a white shirt and veshti, stands at the billing counter handing a cloth bag of groceries to a woman in a cotton saree. ${CHENNAI_SHOP} ${NO_SIGNS}` },

  // "Where work?": the worker at their workplace, with the place itself clearly in the picture.
  { src: "/media/occupations/doctor-at-work.webp", tier: 1, refs: ["/media/occupations/doctor.webp", "/media/places/hospital.webp"], prompt: `${LIVED} The same doctor as the first reference (same face, white coat, stethoscope) standing at the entrance gate of the hospital in the second reference, facing the camera, whole body visible. The white hospital building with the red plus sign is clearly behind her; a few people walk in through the gate. ${NO_SIGNS}` },
  { src: "/media/occupations/teacher-at-work.webp", tier: 1, refs: ["/media/occupations/teacher.webp", "/media/places/school.webp"], prompt: `${LIVED} The same teacher as the first reference (same face and saree) at work at the school in the second reference: she stands on the school verandah in the morning, smiling, as primary-school children in uniform with school bags line up in front of her in the sandy yard. The cream and maroon school building with pillars is behind her. Teacher's whole body visible. ${NO_SIGNS}` },

  // Rooms: the room photo stays empty (it is also the destination in "Go to bedroom"); the
  // "for sleeping / cooking / sitting" step shows the room in use. The bathroom stays empty.
  { src: "/media/rooms/bedroom-sleeping.webp", tier: 1, refs: ["/media/rooms/bedroom.webp", CHILD], prompt: `${LIVED} The same bedroom as the first reference (same bed, blue bedsheet, window). The boy from the second reference lies asleep in the bed under a light blanket, head on the pillow, eyes closed. Soft early-morning light. Wide shot showing the whole room.` },
  { src: "/media/rooms/kitchen-cooking.webp", tier: 1, refs: ["/media/rooms/kitchen.webp", WOMAN], prompt: `${LIVED} The same kitchen as the first reference (grey granite counter, steel sink, white cabinets). The woman from the second reference stands at a two-burner gas stove on the counter, stirring a pot of sambar with a ladle; a few steel vessels and a small spice box (anjarai petti) sit beside it. Wide shot showing the kitchen.` },
  { src: "/media/rooms/living-room-sitting.webp", tier: 1, refs: ["/media/rooms/living-room.webp", MAN, WOMAN, CHILD], prompt: `${LIVED} The same living room as the first reference (grey fabric sofa, small coffee table, rug). The man, the woman and the boy from the other references sit together on the sofa, relaxed and talking, cups of tea on the coffee table. Wide shot showing the whole room.` },

  // People & Places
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
  { src: "/media/vehicles/bus.webp", tier: 0, prompt: INPLACE(`${BUS}, front-side view, in service: a driver in a khaki uniform sits at the wheel, clearly visible through the windscreen, and the bus is about half full, with seated and a few standing passengers clearly visible through the side windows`, "driving in its lane along a tree-lined Chennai main road in the daytime") },
  { src: "/media/occupations/driver.webp", tier: 0, prompt: `${LIVED} An Indian bus driver in a khaki uniform shirt driving a modern Chennai city bus, photographed from inside the bus beside and slightly behind him: both hands on the large steering wheel, eyes on the road. Through the big windscreen a Chennai road with light traffic is visible ahead, softly out of focus. ${NO_SIGNS}` },
  { src: "/media/occupations/driver-driving-bus.webp", tier: 1, refs: ["/media/occupations/driver.webp", "/media/vehicles/bus.webp"], prompt: INPLACE("the same red-orange city bus as the second reference driving in its lane along a Chennai main road, front-side view from the kerb, with the same driver as the first reference clearly visible through the windscreen, hands on the steering wheel, and passengers visible through the side windows", "in the daytime") },
  { src: "/media/vehicles/car.webp", tier: 0, prompt: INPLACE("a red modern compact hatchback car (like a Maruti Swift), side-front view", "parked at the kerb of a quiet residential street in Chennai, with houses, compound gates and a neem tree behind") },
  { src: "/media/vehicles/taxi.webp", tier: 0, prompt: INPLACE("a white compact sedan used as a taxi in Chennai, with a yellow number plate (blank, no characters), front-side view, a driver at the wheel, driving straight in its lane with all four wheels on the road, parallel to the lane markings", "on an ordinary Chennai road in the daytime") },
  { src: "/media/vehicles/auto-rickshaw.webp", tier: 0, prompt: INPLACE("a yellow and black Indian auto rickshaw, side-front view, the driver sitting in it", "waiting at the roadside of a Chennai street, with small shops behind") },
  { src: "/media/vehicles/lorry.webp", tier: 0, prompt: INPLACE("an Indian goods lorry with an orange cab and an orange open cargo body loaded with a few sacks, side-front view, no painted slogans", "parked under a big roadside tree on a road at the edge of Chennai, with a low compound wall, coconut trees and a few houses behind, no shops") },
  { src: "/media/vehicles/truck.webp", tier: 0, prompt: INPLACE("a blue container truck with a closed blue box body, side-front view", "driving on a wide highway at the edge of Chennai") },
  { src: "/media/vehicles/mini-truck.webp", tier: 0, prompt: INPLACE("a small white mini truck (a light goods carrier like a Tata Ace) with an open cargo bed carrying a few sacks, side-front view", "parked on a Chennai market street") },
  { src: "/media/vehicles/bike.webp", tier: 0, prompt: INPLACE("a black motorcycle standing on its side stand, side view", "parked outside the gate of a house on a quiet Chennai street") },
  { src: "/media/vehicles/scooter.webp", tier: 0, prompt: INPLACE("a red modern scooter (like a Honda Activa or TVS Jupiter) standing on its stand, side view", "parked outside the gate of a house on a quiet Chennai street") },
  { src: "/media/vehicles/cycle.webp", tier: 0, prompt: INPLACE("a black roadster bicycle, the classic Indian kind with a rear carrier, no basket, parked on its stand at the edge of the road, side view, its front wheel close to a compound wall", "outside a small roadside tea shop on a Chennai street, parked the way people leave their cycle while they drink tea") },
  { src: "/media/vehicles/tricycle.webp", tier: 0, prompt: INPLACE("a green children's tricycle, side view", "on the paved compound of a Chennai apartment building, near the entrance steps") },
  { src: "/media/vehicles/train.webp", tier: 0, prompt: INPLACE("an Indian Railways electric suburban train arriving at a Chennai suburban railway station, front-side view along the platform", "with a few passengers waiting far down the platform") },
  { src: "/media/vehicles/aeroplane.webp", tier: 0, prompt: INPLACE("a white passenger aeroplane low in the sky with its wheels down, coming in to land, side view, no airline name, logo or flag", "over Chennai rooftops and coconut trees") },

  { src: "/media/animals/dog.webp", tier: 0, prompt: INPLACE("a healthy, calm brown Indian street dog (Indie breed) standing, side view", "on a quiet residential street in Chennai, with house gates and a tree behind") },
  { src: "/media/animals/cow.webp", tier: 0, prompt: INPLACE("a white South Indian cow with curved horns (Ongole / Kangayam type) standing, side view", "at the side of a quiet street in a Tamil Nadu town") },
  { src: "/media/animals/hen.webp", tier: 0, prompt: INPLACE("a brown country hen (nattu kozhi) standing, side view", "in the sandy courtyard of a village house in Tamil Nadu, the tiled-roof house behind") },
  { src: "/media/animals/cat.webp", tier: 0, prompt: INPLACE("a white cat sitting calmly and looking at the camera", "on the front doorstep of a South Indian house, a white kolam drawn on the floor in front") },

  { src: "/media/occupations/police.webp", tier: 0, aspect: "3:4", prompt: INPLACE("a Tamil Nadu Police officer in Chennai, a Tamil man in his late thirties with a thick black moustache, in the Tamil Nadu Police uniform: a neatly pressed khaki shirt with shoulder epaulettes and a white whistle cord, khaki trousers, a black leather belt, polished black shoes and a khaki peaked police cap; standing straight and facing the camera with a gentle smile, whole body visible, no badges with readable text", "on the footpath of a busy but calm Chennai city road with modern concrete buildings, a yellow and black auto rickshaw and scooters on the road behind") },
  { src: "/media/occupations/chef.webp", tier: 0, aspect: "3:4", prompt: `${LIVED} An Indian chef in a white chef's coat and cap stirring a large pot on a stove in a busy, clean South Indian restaurant kitchen. The chef is the clear subject, large and sharp; the kitchen behind (steel counters, vessels, another cook far behind) is softly out of focus. ${NO_SIGNS}` },
);

// More places around town, each with a few people doing what the place is for, so the
// "What use?" sentence matches the photo. Same rules as the first four places: calm, never a
// crowd, no signboards (the place has to be readable from what is in it, not from a sign).
const PL = "/media/places";
const SIGNAL = "a standard Indian traffic signal: a black metal pole beside the road with one black box of three round lights (red on top, amber, green at the bottom)";
SPECS.push(
  { src: `${PL}/cinema.webp`, tier: 0, prompt: `${LIVED} Inside a modern Chennai cinema hall during a film, seen from the back rows: rows of red cushioned seats with families and children sitting and watching, the backs of their heads visible, and a big bright cinema screen in front showing a colourful, calm outdoor scene of green hills and blue sky. The hall is dim, lit mostly by the screen. ${NO_SIGNS}` },
  { src: `${PL}/supermarket.webp`, tier: 0, prompt: `${LIVED} Inside a large, modern supermarket in Chennai today: wide bright aisles, a long fresh fruit and vegetable section in front with neat piles of apples, bananas and tomatoes, tall shelves of packets behind, and a woman in a churidar pushing a steel shopping trolley with a boy walking beside her. Much bigger and more spacious than a neighbourhood shop. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/shopping-mall.webp`, tier: 0, prompt: `${LIVED} Inside a modern shopping mall in Chennai, daytime: a tall open atrium with three floors of shops with glass fronts, a pair of escalators in the middle, a shiny tiled floor, and a few families walking with shopping bags. ${NO_SIGNS}` },
  { src: `${PL}/vegetable-market.webp`, tier: 0, prompt: `${LIVED} A morning vegetable market in Chennai: a row of open vegetable stalls under a tin roof, with heaps of tomatoes, onions, carrots, brinjals, green beans and bananas on jute sacks and wooden boards. A vegetable seller weighs tomatoes on a hand scale for a woman in a cotton saree holding a cloth bag; a few other shoppers far behind. ${NO_SIGNS}` },
  { src: `${PL}/hotel.webp`, tier: 0, prompt: `${LIVED} Inside a clean, busy South Indian vegetarian restaurant (what people in Tamil Nadu call a "hotel") at lunchtime: steel tables and chairs, a family of four sitting at a table eating dosa and idli from steel plates, a waiter in a white shirt carrying a plate of dosa to them, a few other tables far behind. ${NO_SIGNS}` },
  { src: `${PL}/print-shop.webp`, tier: 0, prompt: `${LIVED} A small, modern photocopy and print shop (a "xerox shop") in Chennai: a big grey photocopy machine and two office printers on a counter, stacks of white paper. The shopkeeper, a young man in a checked shirt, hands a stack of freshly printed sheets across the counter to a college student. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/dress-shop.webp`, tier: 0, prompt: `${LIVED} Inside a bright, modern clothes shop (dress shop) in Chennai: racks and shelves of colourful children's dresses, shirts, kurtas and folded sarees. A saleswoman holds up a small pink frock to show a mother and her little girl. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/electrical-shop.webp`, tier: 0, prompt: `${LIVED} A modern electrical shop in Chennai: the wall behind the counter is full of LED bulbs, tube lights, ceiling fans in boxes and on display, switch boards and coils of coloured wire, and a ceiling fan hangs from the ceiling. The shopkeeper hands a box with an LED bulb to a man at the counter. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/toy-shop.webp`, tier: 0, prompt: `${LIVED} Inside a bright toy shop in Chennai: shelves full of teddy bears, toy cars, balls, dolls and building blocks in bright colours. A 6-year-old boy holds a red toy car and looks at it happily, his father standing beside him. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/stationery-shop.webp`, tier: 0, prompt: `${LIVED} A small, neat stationery shop in Chennai: a glass counter and shelves full of notebooks, pens, pencils, crayons, erasers, rulers and school bags. The shopkeeper hands a pencil box and two notebooks to a schoolgirl in uniform. ${CHENNAI_SHOP} ${NO_SIGNS}` },
  { src: `${PL}/petrol-bunk.webp`, tier: 0, prompt: `${LIVED} A petrol bunk (fuel station) in Chennai, daytime: a canopy roof over two fuel pumps, a pump attendant in a uniform filling petrol from the nozzle into a red scooter while its rider waits, a car at the other pump. No company colours, logos or brand names anywhere, including on the scooter and the car (no badges, no model names). Number plates blank. ${NO_SIGNS}` },
  { src: `${PL}/bus-stand.webp`, tier: 1, refs: ["/media/vehicles/bus.webp"], prompt: `${LIVED} A city bus stand in Chennai, daytime: a covered waiting shelter with steel benches where a few people sit and stand with bags, and two buses like the one in the reference (${BUS}) parked at the stand with passengers getting in. Number plates blank. ${NO_SIGNS}` },
  { src: `${PL}/railway-station.webp`, tier: 1, refs: ["/media/vehicles/train.webp"], prompt: `${LIVED} A railway station platform in Chennai, daytime: a long platform with a roof on pillars, the same kind of train as the reference standing at the platform with its doors open, and a few passengers with bags getting in. ${NO_SIGNS}` },
  { src: `${PL}/airport.webp`, tier: 0, prompt: `${LIVED} Inside a modern airport terminal in India: a family with a trolley of suitcases stands at the big glass windows, and outside on the tarmac a white passenger aeroplane is parked at the gate, a covered walkway joined to its door. No airline name, logo or flag on the plane. ${NO_SIGNS}` },
  { src: `${PL}/atm.webp`, tier: 0, prompt: `${LIVED} Inside a small, clean ATM room in Chennai: one ATM machine against the wall with a screen and a keypad, and a man in a light-blue shirt taking cash notes out of the machine's slot. The ATM machine is large and clear in the picture. The screen shows only a plain blue colour. ${NO_SIGNS}` },
  { src: `${PL}/bank.webp`, tier: 0, prompt: `${LIVED} Inside a modern bank branch in Chennai: a long counter with glass windows, a cashier behind the glass counting cash notes, a woman in a saree standing at the counter handing over a cash note bundle. Customers sit on a row of chairs behind. ${NO_SIGNS}` },
  { src: `${PL}/bridge.webp`, tier: 0, prompt: `${LIVED} A concrete road bridge across a wide, calm river in Chennai, daytime, seen from the riverbank: the whole bridge spans the picture from one bank to the other, with a car, a bus and two scooters crossing it, and the water and trees below. Number plates blank. ${NO_SIGNS}` },
  { src: `${PL}/lift.webp`, tier: 0, aspect: "3:4", prompt: `${LIVED} The lift in a Chennai apartment building: the steel lift doors are open, and inside the lift a mother in a cotton saree and her 6-year-old boy stand. Next to the doors, a small panel with an up and a down button, the up button lit. The lift lobby has a tiled floor and a plain wall. ${NO_SIGNS}` },
  { src: `${PL}/tower.webp`, tier: 0, aspect: "3:4", prompt: `${LIVED} A tall red-and-white striped steel mobile phone tower standing high above the rooftops of a Chennai neighbourhood, seen from the street below, against a clear blue sky. The whole tower is in frame, from its base to the top with its antennas. ${NO_SIGNS}` },
  { src: `${PL}/traffic.webp`, tier: 0, prompt: `${LIVED} A traffic jam on a wide Chennai main road in the daytime, seen from the footpath: the road is full of cars, buses, auto rickshaws and scooters standing close together bumper to bumper in every lane, not moving. Number plates blank. ${NO_SIGNS}` },
  { src: `${PL}/no-traffic.webp`, tier: 1, refs: [`${PL}/traffic.webp`], prompt: `${LIVED} The same wide Chennai main road as the reference, from the same place on the footpath, early on a quiet morning: the road is completely empty, no vehicles at all, the lanes, the median and the trees clearly visible. ${NO_SIGNS}` },
  { src: `${PL}/traffic-signal.webp`, tier: 0, prompt: `${LIVED} ${SIGNAL}, large in the front of the picture at a Chennai road junction in the daytime, its RED light brightly lit and the other two lights dark. Just behind the signal, cars, an auto rickshaw and scooters wait, stopped behind the white stop line. Number plates blank. ${NO_SIGNS}` },
  { src: `${PL}/traffic-signal-green.webp`, tier: 1, refs: [`${PL}/traffic-signal.webp`], prompt: `${LIVED} The same traffic signal at the same Chennai road junction as the reference, from the same place, now with its GREEN light brightly lit and the red and amber lights dark. The cars, auto rickshaw and scooters are moving forward through the junction past the stop line, slight motion blur on the wheels. Number plates blank. ${NO_SIGNS}` },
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
const DESK = "on a wooden desk in a South Indian primary-school classroom, seen from slightly above, the classroom softly out of focus behind";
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
  ["household/bottle", "household/cup", "household/spoon", "household/box", "household/ball", "household/plate", "household/pillow", "household/toy-box", "household/vegetable-basket", "household/fruit-basket", "household/clothes-basket", "school/book", "school/bag", "clothes/clothes", "clothes/shoes", "fruits/fruits", "vegetables/vegetables"].map((k) => `/media/${k}.webp`),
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

// Fruits and vegetables: ONE of it alone on a plain table at home, nothing else in the
// picture, so the child looks only at the fruit. The colour matches its sentence.
const ALONE = (what) =>
  `Photo of ${what} lying on a plain light wooden table at home, seen from slightly above, large and sharp in the middle of the frame. A plain light-cream wall behind, softly out of focus. ${ONLY} Nothing else on the table: no plate, bowl, cloth, knife or other food.`;
SPECS.push(
  ...Object.entries({
    "fruits/apple": "one shiny red apple",
    "fruits/banana": "one ripe yellow banana of the kind sold in South India",
    "fruits/orange": "one whole ripe orange-coloured orange",
    "fruits/mango": "one whole ripe yellow Banganapalli mango",
    "fruits/grapes": "one bunch of fresh green grapes",
    "fruits/watermelon": "one whole round green striped watermelon",
    "fruits/pineapple": "one whole ripe golden-yellow pineapple with its green crown",
    "fruits/strawberry": "one fresh red strawberry with its green top, photographed close up so it fills much of the frame",
    "fruits/pomegranate": "one whole red pomegranate",
    "fruits/guava": "one whole fresh green guava",
    "fruits/papaya": "one whole ripe yellow papaya",
    "fruits/lemon": "one whole yellow lemon, photographed close up so it fills much of the frame",
    "fruits/coconut": "one whole brown dry coconut with its hairy husk",
    "vegetables/potato": "one whole brown potato",
    "vegetables/brinjal": "one small round purple brinjal with its green stalk, the kind sold in South India",
    "vegetables/tomato": "one ripe red tomato",
    "vegetables/carrot": "one fresh orange carrot",
    "vegetables/onion": "one whole pink-skinned Indian onion",
    "vegetables/cabbage": "one whole fresh green cabbage head",
    "vegetables/cauliflower": "one whole fresh white cauliflower head with a few green leaves around it",
    "vegetables/cucumber": "one whole fresh green cucumber",
    "vegetables/pumpkin": "one whole South Indian pumpkin (parangikai): broad, flattened and ribbed, with orange skin",
    "vegetables/capsicum": "one whole fresh green capsicum (bell pepper)",
    "vegetables/radish": "one long white radish (mooli) with short green tops",
    "vegetables/corn": "one fresh yellow corn cob with the husk peeled back",
    "vegetables/beans": `a small handful of fresh green beans (about eight) in a loose little heap, photographed close up so they fill much of the frame. ${NATURAL}`,
    "vegetables/ladies-finger": `a small handful of fresh green ladies finger (okra) pods (about five) in a loose little heap, photographed close up so they fill much of the frame. ${NATURAL}`,
    "fruits/fruits": `a few fruits together in one loose little heap, touching each other: a small bunch of yellow bananas, a yellow Banganapalli mango, a green guava, a red pomegranate and an orange. ${NATURAL}`,
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: ALONE(what) })),
);

// Household things where they are kept at home, and school things where they are used at
// school. The plain anchors (bottle.webp, book.webp…) stay as they are for the lessons that
// show the object to pick up; these are the Learn Things photos.
const KITCHEN_HOME = "in the kitchen of a South Indian home: grey granite counter, steel sink and white cabinets, softly out of focus";
SPECS.push(
  // Plain objects for Go & Come (the thing the child picks up, and where it goes).
  ...Object.entries({
    "household/cup": "a plain white ceramic tea cup with a handle, no saucer",
    "household/spoon": "one plain stainless-steel table spoon, as used in South Indian homes",
    "household/spoon-stand": "an empty round stainless-steel cutlery stand (spoon stand) with holes in the top, as used in South Indian kitchens",
    "household/steel-box": "one round stainless-steel kitchen storage box (dabba) with its lid on, about 12 cm tall, no writing",
    "household/milk-packet": "one plain white plastic pouch of milk, about 500 ml, sealed, with no printing, logo or writing on it",
    "household/towel": "a neatly folded plain blue cotton bath towel",
    "household/soap": "one bar of plain green bathing soap, no wrapper, no writing",
    "household/soap-box": "an empty plain white plastic soap box (open soap dish)",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: OBJ(what) + " " + ONLY })),
  { src: "/media/household/kitchen-shelf.webp", tier: 1, refs: ["/media/rooms/kitchen.webp"], prompt: `The same kitchen as the reference. Close view of a low open stainless-steel wall shelf in that kitchen, at a child's reach, holding a few round steel storage boxes in a row with one empty space at the end. ${NO_SIGNS}` },

  // Learn Things: household
  { src: "/media/household/at-home/bottle.webp", tier: 1, refs: ["/media/household/bottle.webp"], prompt: ON("the same blue steel water bottle with the white screw cap as the reference, standing upright", DINING) + " No people or hands anywhere in the picture, no papers on the table." },
  { src: "/media/household/at-home/plate.webp", tier: 1, refs: ["/media/household/plate.webp"], prompt: ON("the same round white plate as the reference, standing upright in an otherwise empty stainless-steel dish rack beside the kitchen sink", KITCHEN_HOME) },
  { src: "/media/household/at-home/cup.webp", tier: 1, refs: ["/media/household/cup.webp"], prompt: ON("the same white tea cup as the reference, standing on the kitchen counter next to the stove", KITCHEN_HOME) },
  { src: "/media/household/at-home/spoon.webp", tier: 1, refs: ["/media/household/spoon.webp", "/media/household/spoon-stand.webp"], prompt: ON("a few steel spoons like the first reference standing handle-down in the steel spoon stand from the second reference, on the kitchen counter", KITCHEN_HOME) },
  { src: "/media/household/at-home/pillow.webp", tier: 1, refs: ["/media/household/pillow.webp", "/media/furniture/bed.webp"], prompt: ON("the same white pillow as the first reference lying at the head of the same bed as the second reference (plain blue bedsheet)", "in a South Indian home bedroom, seen from the side of the bed") },

  // Learn Things: school (pencil and eraser follow DESK above)
  { src: "/media/school/at-school/book.webp", tier: 1, refs: ["/media/school/book.webp"], prompt: ON("the same orange picture book as the reference, lying closed", DESK) },
  { src: "/media/school/at-school/bag.webp", tier: 1, refs: ["/media/school/bag.webp"], prompt: ON("the same red school backpack as the reference, zipped closed, sitting on the wooden bench of a classroom desk", "in a South Indian primary-school classroom, other desks softly out of focus behind") },
  ...Object.entries({
    notebook: "one closed school notebook with a plain brown paper cover, no label or writing",
    pen: "one blue ballpoint pen with its cap on, no writing on it",
    sharpener: "one small plain blue plastic pencil sharpener, no writing",
    scale: "one plain transparent 15 cm plastic ruler (scale) with only small measuring lines, no numbers or words",
    crayons: "an open box of wax crayons in bright colours, crayons lying in a neat row, no writing on the box",
    "pencil-box": "a closed plain blue metal pencil box (geometry box) for a child, no pictures or writing",
    "lunch-box": "one round stainless-steel lunch box (tiffin box) with its lid clipped on",
  }).map(([id, what]) => ({ src: `/media/school/${id}.webp`, tier: 0, prompt: ON(what, DESK) })),
  { src: "/media/school/blackboard.webp", tier: 0, prompt: `${LIVED} Photo of a clean black chalkboard (blackboard) on the front wall of a South Indian primary-school classroom, the board completely blank with nothing written on it. The board is the clear main subject, large and centred, whole board in frame; the teacher's table in front and the wall around are softly out of focus. No children. ${NO_SIGNS}` },
);

// Occupations: "<job>.webp" (the person), "<job>-at-work.webp" (the person at that place,
// the place clearly in the picture) and "<job>-<doing>.webp" (the person doing the job).
const WORKER = (who, where, signs = NO_SIGNS) =>
  `${LIVED} Full-body photo of ${who}, standing and facing the camera with a gentle smile, ${where}. The person is the clear subject, large and sharp; the place behind is real but softly out of focus. Nobody else close by. ${signs}`;
const WORKING = (who, what, signs = NO_SIGNS) =>
  `${LIVED} Photo of ${who} at work, ${what}. The person is the clear subject, large and sharp, whole upper body or more in frame; the place is clearly visible around them. ${CHENNAI_SHOP} ${signs}`;
const SAME = (job) => `the same ${job} as the reference (same face, hair and clothes)`;
const O = "/media/occupations";
const jobSpecs = {
  doctor: { doing: ["giving-medicine", "handing three medicines across the desk to a mother: a strip of tablets, a small brown bottle of syrup and a small medicine box, all three clearly visible in the doctor's hands and on the desk, with plain white labels that have no writing on them, to a mother who sits with her 6-year-old son beside the doctor's desk in a bright clinic room. Her white coat is completely plain: no name, badge, logo or embroidery on it"] },
  police: {
    at: "standing in front of a Greater Chennai Police station: a two-storey concrete city police station building painted cream with a dark-red border, an iron gate and compound wall, a white Tamil Nadu Police Bolero jeep with a red and blue light bar parked in front, a few police two-wheelers beside it. The station building is clearly visible behind him",
    signs: "One large board above the station entrance may read POLICE STATION in plain English capital letters; no other writing anywhere.",
  },
  nurse: {
    who: "an Indian woman nurse in a plain white nurse's uniform with a white cap",
    where: "in a bright hospital corridor",
    at: "standing at the entrance gate of the hospital in the second reference, the white hospital building with the red plus sign clearly behind her",
    atRefs: ["/media/places/hospital.webp"],
    doing: ["putting-injection", "giving an injection in the upper arm of a 6-year-old boy who sits calmly on his mother's lap in a clean hospital room, the nurse holding a small syringe, a cotton swab in her other hand"],
  },
  shopkeeper: {
    who: "a South Indian shopkeeper, a man in his forties in a white shirt and veshti",
    where: "at the billing counter of his modern grocery shop in Chennai, tall steel shelves of packets behind",
    at: "arranging packets of rice and dal neatly on the steel shelves of his modern grocery shop in the second reference, his hands placing a packet on the shelf",
    atRefs: ["/media/places/shop.webp"],
    working: true,
    doing: ["selling", "at the billing counter of his modern grocery shop, handing a cloth bag of groceries to a woman in a cotton saree who is buying it, a computer screen and barcode scanner on the counter"],
  },
  "vegetable-seller": {
    who: "a South Indian woman vegetable seller in a simple cotton saree",
    where: "at a Chennai vegetable market",
    doing: ["selling-vegetables", "weighing tomatoes on a hanging hand scale at her vegetable stall for a woman customer"],
  },
  postman: {
    who: "the same postman as the reference (same face, khaki India Post uniform and brown shoulder bag of letters), now properly dressed for work: polished black leather shoes on his feet, socks, his khaki shirt tucked in",
    whoRefs: ["/media/occupations/postman.webp"],
    where: "on a quiet Chennai street",
    at: "inside a Chennai post office (India Post), standing behind the long wooden counter and sorting letters into the wooden pigeon-hole racks on the wall, a red post box near the door and a few letters and parcels on the counter",
    working: true,
    doing: ["giving-letter", "handing a letter to a woman standing at the gate of her house on a quiet Chennai street"],
  },
  barber: {
    who: "a South Indian barber, a man in his thirties in a neat black t-shirt, holding a comb and scissors",
    where: "in a modern Chennai men's salon: bright lights, large wall mirrors, black leather salon chairs and a clean white tiled floor",
    doing: ["cutting-hair", "cutting a 6-year-old boy's hair with scissors and a comb as the boy sits calmly in a black leather salon chair, a cape around him, in a modern Chennai men's salon with bright lights and large mirrors"],
  },
  tailor: {
    who: "a South Indian tailor, a man in his fifties with a measuring tape around his neck",
    where: "in his modern Chennai tailor shop: bright and tidy, a glass-front counter, stitched shirts and blouses on hangers along the wall",
    at: "sitting at his electric sewing machine in his modern Chennai tailor shop, stitching a piece of cloth, both hands guiding the cloth under the needle, stitched shirts on hangers behind",
    working: true,
  },
  watchman: {
    who: "an Indian apartment watchman (security guard) in a plain navy-blue uniform and cap",
    where: "at the gate of a Chennai apartment building that has no name, sign or lettering anywhere on it",
    doing: ["opening-gate", "pushing open the iron gate of the apartment building with both hands"],
  },
};
for (const [id, j] of Object.entries(jobSpecs)) {
  const self = `${O}/${id}.webp`;
  const same = SAME(id === "police" ? "police officer" : id.replace("-", " "));
  if (j.who) SPECS.push({ src: self, tier: 0, aspect: "3:4", ...(j.whoRefs ? { refs: j.whoRefs } : {}), prompt: WORKER(j.who, j.where) });
  if (j.at) SPECS.push({ src: `${O}/${id}-at-work.webp`, tier: 1, refs: [self, ...(j.atRefs ?? [])], prompt: j.working ? WORKING(same, j.at, j.signs) : WORKER(same, j.at, j.signs) });
  if (j.doing) SPECS.push({ src: `${O}/${id}-${j.doing[0]}.webp`, tier: 1, refs: [self], prompt: `${LIVED} Photo of ${SAME(id.replace("-", " "))} ${j.doing[1]}. The ${id.replace("-", " ")} is the clear subject, large and sharp, whole upper body or more in frame; anyone else is calm and only partly in frame. ${NO_SIGNS}` });
}

// Spelling (and Learn Things → Birds): more everyday things, in the same style as the rest.
// Fruits and vegetables alone on the table; animals, birds and vehicles where you see them in
// Tamil Nadu; home, school, clothes and food in their place at home or school.
const BATH = "in a South Indian home bathroom: white tiles and a washbasin, softly out of focus";
const DOOR = "by the front door of a South Indian home, the doorstep and a white kolam softly out of focus";
SPECS.push(
  ...Object.entries({
    "fruits/dates": "five dark brown dates in a small heap, photographed close up so they fill much of the frame",
    "fruits/amla": "three whole pale green Indian gooseberries (amla, nellikai), photographed close up so they fill much of the frame",
    "fruits/sapota": "one whole brown sapota (chikoo) fruit, photographed close up",
    "fruits/jackfruit": "one whole green spiky jackfruit",
    "fruits/muskmelon": "one whole muskmelon with netted beige-orange skin",
    "vegetables/peas": "a few fresh green pea pods, one pod split open showing the round green peas, photographed close up",
    "vegetables/mint": "one small bunch of fresh green mint leaves (pudina)",
    "vegetables/beetroot": "one whole dark red beetroot with short leaf stalks",
    "vegetables/garlic": "one whole white garlic bulb, photographed close up",
    "vegetables/ginger": "one piece of fresh ginger root, photographed close up",
    "vegetables/chilli": `a small handful of fresh green chillies (about six) lying in a loose little heap, photographed close up so they fill much of the frame. ${NATURAL}`,
    "vegetables/drumstick": `three long green drumsticks (moringa pods) lying loosely across each other, the whole length of them in frame. ${NATURAL}`,
    "vegetables/spinach": "one bunch of fresh green spinach leaves (keerai)",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: ALONE(what) })),

  ...Object.entries({
    "animals/goat": ["a brown and white Indian goat standing, side view", "beside a quiet village road in Tamil Nadu"],
    "birds/duck": ["a white duck standing, side view", "at the grassy edge of a village pond in Tamil Nadu"],
    "animals/fish": ["one orange goldfish swimming in a clear round glass fish bowl with clean water", "on a table in a South Indian home living room"],
    "birds/crow": ["a black Indian house crow with a grey neck, perched, side view", "on the compound wall of a Chennai house, a tree behind"],
    "animals/frog": ["a green frog sitting", "on a wet stone at the edge of a pond"],
    "animals/sheep": ["a white sheep standing, side view", "on a grassy field at the edge of a Tamil Nadu village"],
    "animals/horse": ["a brown horse standing calmly, side view", "on the sand of Marina Beach in Chennai in the early morning, the sea behind"],
    "animals/lion": ["a lion standing, side view", "in a zoo enclosure with grass and rocks, like the Vandalur zoo in Chennai"],
    "animals/tiger": ["a tiger walking, side view", "in a zoo enclosure with grass and trees, like the Vandalur zoo in Chennai"],
    "animals/monkey": ["a bonnet macaque monkey sitting", "on a low stone wall under a big tree in Tamil Nadu"],
    "birds/parrot": ["a green rose-ringed parakeet with a red beak, perched, side view", "on a tree branch in a Chennai garden"],
    "animals/rabbit": ["a white rabbit sitting", "on green grass in a home garden"],
    "animals/donkey": ["a grey donkey standing, side view", "beside a quiet street in a Tamil Nadu town"],
    "birds/peacock": ["a peacock standing with its long tail closed, side view", "on grass at the edge of a Tamil Nadu village field"],
    "animals/buffalo": ["a black water buffalo standing, side view", "beside a green paddy field in Tamil Nadu"],
    "animals/squirrel": ["an Indian palm squirrel with three pale stripes on its back, sitting, side view", "on a tree trunk in a Chennai garden"],
    "animals/tortoise": ["a tortoise walking, side view", "on green grass in a garden"],
    "animals/butterfly": ["a butterfly with orange and black wings resting with its wings open on a flower, photographed close up", "in a garden"],
    "vehicles/van": ["a white passenger van (like a Maruti Eeco), side-front view", "parked at the kerb of a quiet Chennai street"],
    "vehicles/jeep": ["a dark green open jeep (like a Mahindra Thar), side-front view", "parked at the side of a Chennai road"],
    "vehicles/boat": ["a wooden fishing boat painted plain blue, side view, no letters, numbers or names painted anywhere on it", "pulled up on the sand of a Chennai beach, the sea behind"],
    "vehicles/ship": ["a large cargo ship, side view", "at sea off the Chennai coast on a calm day"],
    "vehicles/metro": ["a modern blue and white Chennai Metro train, side-front view", "running on an elevated track above a Chennai road, seen from street level"],
    "vehicles/tractor": ["a plain red tractor, side view, no brand name, model number, badge or lettering anywhere on it", "on a mud road beside green paddy fields in Tamil Nadu"],
    "vehicles/ambulance": ["a white ambulance with a red stripe and a red cross on the side, side-front view, no words on it", "driving in its lane on a Chennai road"],
    "vehicles/helicopter": ["a white and blue helicopter flying, side view", "in a clear blue sky over Chennai rooftops"],
  }).map(([path, [what, where]]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: INPLACE(what, where) })),

  ...Object.entries({
    "household/fan": ["a white ceiling fan with three blades, seen from below", "on the ceiling of a South Indian home living room"],
    "household/mat": ["a woven straw floor mat (korai paai) rolled out flat", "on the floor of a South Indian home living room"],
    "household/lamp": ["a brass oil lamp (kuthu vilakku) with one small lit flame", "on a low wooden stand in a South Indian home"],
    "household/comb": ["one black plastic hair comb", "on a wooden dressing table in a South Indian home bedroom"],
    "household/bowl": ["one empty stainless-steel bowl", DINING],
    "household/clock": ["a round white wall clock with black hands and plain marks instead of numbers", "on the light-cream wall of a South Indian home living room"],
    "household/glass": ["one clear drinking glass filled with water", DINING],
    "household/broom": ["a soft grass broom (thudappam) leaning against the wall", "in the corner of a South Indian home"],
    "household/bucket": ["one blue plastic bucket", BATH],
    "household/mirror": ["a rectangular mirror with a wooden frame on the wall", "above the washbasin in a South Indian home bathroom"],
    "household/window": ["a window with green-painted iron grills and open wooden shutters, daylight and a tree outside", "in a South Indian home"],
    "household/blanket": ["a neatly folded checked cotton blanket", BED],
    "household/tumbler": ["one stainless-steel drinking tumbler", DINING],
    "household/toothbrush": ["one toothbrush with a blue handle standing in a small cup", "on the edge of the washbasin in a South Indian home bathroom"],
    "school/desk": ["a wooden classroom desk with its attached bench, empty", "in a South Indian primary-school classroom, other desks softly out of focus"],
    "school/bell": ["a brass school hand bell with a wooden handle", "on the teacher's table in a South Indian primary-school classroom; the chalkboard behind is completely blank, with no charts or posters on the walls"],
    "school/glue": ["one white glue bottle with an orange cap, no writing or label", DESK],
    "school/chalk": ["four white chalk sticks", "on the ledge under a black chalkboard in a South Indian primary-school classroom"],
    "school/scissors": ["a pair of small child's safety scissors with blue handles", DESK],
    "school/uniform": ["a school uniform for a boy: white shirt and navy-blue shorts together on one hanger", "hooked on an open cupboard door in a South Indian home bedroom"],
    "clothes/belt": ["one brown leather belt for a child, coiled", BED],
    "clothes/skirt": ["a plain blue cotton skirt for a girl", HANGER],
    "clothes/sandals": ["a pair of brown children's sandals", DOOR],
    "clothes/pyjama": ["a pair of light-blue cotton pyjama trousers for a child, laid flat", BED],
    "clothes/sweater": ["a red knitted woollen sweater for a child, laid flat", BED],
    "clothes/raincoat": ["a yellow children's raincoat with a hood, hanging on a wall hook", DOOR],
    "food/tea": ["a small clear glass of milky tea (chai)", DINING],
    "food/curd": ["a small stainless-steel bowl of thick white curd", DINING],
    "food/rasam": ["a small stainless-steel bowl of hot tomato rasam", DINING],
    "food/sambar": ["a stainless-steel bowl of sambar with pieces of vegetables", DINING],
    "food/butter": ["a block of yellow butter on a small steel plate", KITCHEN],
    "food/biscuit": ["four round plain biscuits on a small steel plate, no writing on them", DINING],
    "food/chutney": ["a small stainless-steel bowl of white coconut chutney", DINING],
  }).map(([path, [what, where]]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: ON(what, where) })),
);

// Objects from above (replaces the side-on "in its place" photos for small things): the camera
// looks down on the object, so nothing else (no wall, room, people, other desks) is behind it.
// One object, large and sharp, on a plain surface, like the fruits and vegetables.
const TABLE_TOP = "a large plain light wooden table";
const TOP = (what, surface = TABLE_TOP) =>
  `Photo of ${what}, placed on ${surface}, taken from above with the camera looking down on it at a steep angle, so the only thing behind and around it is that plain surface: no wall, window, room, furniture, people or other things anywhere in the picture. The object is large, sharp and in the middle of the frame, filling most of it. ${ONLY}`;
const SHEET = "a plain light-grey bedsheet, laid flat and photographed from directly above";
const FLOOR = "a plain light tiled floor";
const ALONE_ON_WALL = (what) =>
  `Photo of ${what} on a plain light-cream wall, seen straight on, the whole of it in frame and filling most of the picture. Nothing else on the wall or in front of it: no furniture, people, shelves, charts or posters. ${ONLY} ${NO_SIGNS}`;
SPECS.push(
  // School
  ...Object.entries({
    pencil: "one sharpened school pencil painted with red and black stripes along its length, no writing",
    eraser: "one plain white rectangular school eraser, no writing",
    pen: "one blue ballpoint pen with its cap on, no writing on it",
    sharpener: "one small plain blue plastic pencil sharpener, no writing",
    scale: "one plain transparent 15 cm plastic ruler (scale) with only small measuring lines, no numbers or words",
    crayons: "an open box of wax crayons in bright colours, the crayons lying in a neat row, no writing on the box",
    notebook: "one closed school notebook with a plain brown paper cover, no label or writing",
    "pencil-box": "one closed plain blue metal pencil box (geometry box) for a child, no pictures or writing",
    "lunch-box": "one round stainless-steel lunch box (tiffin box) with its lid clipped on",
    glue: "one white glue bottle with an orange cap, no writing or label",
    chalk: `three white chalk sticks lying loosely on the desk as a teacher left them, one a little shorter from use. ${NATURAL}`,
    scissors: "a pair of small child's safety scissors with blue handles",
    bell: "a brass school hand bell with a wooden handle, standing upright",
  }).map(([id, what]) => ({ src: `/media/school/${id}.webp`, tier: 0, prompt: TOP(what, "a plain wooden school desk top") })),
  { src: "/media/school/at-school/book.webp", tier: 1, refs: ["/media/school/book.webp"], prompt: TOP("the same orange picture book as the reference, closed", "a plain wooden school desk top") },
  { src: "/media/school/at-school/bag.webp", tier: 1, refs: ["/media/school/bag.webp"], prompt: TOP("the same red school backpack as the reference, zipped closed, lying on its back", "a plain wooden school desk top") },
  { src: "/media/school/uniform.webp", tier: 0, prompt: TOP("a boy's school uniform laid out flat: a white half-sleeve shirt with navy-blue shorts just below it", SHEET) },
  { src: "/media/school/desk.webp", tier: 0, prompt: `Photo of one wooden school desk with its attached bench, standing alone against a plain light-cream wall on a plain floor, seen from slightly above and in front so the whole desk is in frame and fills most of the picture. No other desks, benches, children, charts or posters anywhere. ${ONLY} ${NO_SIGNS}` },
  { src: "/media/school/blackboard.webp", tier: 0, prompt: ALONE_ON_WALL("a clean black chalkboard (blackboard) fixed on a school wall, completely blank with nothing written on it") },

  // Food and meals
  ...Object.entries({
    "food/rice": "a heap of plain cooked white rice served on a fresh green banana leaf",
    "food/bread": "a small stack of soft white sandwich-bread slices, no packet",
    "food/milk": "a stainless-steel tumbler filled to the top with white milk, the milk clearly visible",
    "food/egg": "two plain white chicken eggs",
    "food/tea": "a small clear glass of milky tea (chai)",
    "food/curd": "a small stainless-steel bowl of thick white curd",
    "food/rasam": "a small stainless-steel bowl of hot tomato rasam",
    "food/sambar": "a stainless-steel bowl of sambar with pieces of vegetables",
    "food/butter": "a block of yellow butter on a small steel plate",
    "food/biscuit": "four round plain biscuits on a small steel plate, no writing on them",
    "food/chutney": "a small stainless-steel bowl of white coconut chutney",
    "meals/idli": "three soft white idlis on a round stainless-steel plate",
    "meals/dosa": "one golden crispy dosa, folded, on a round stainless-steel plate",
    "meals/pongal": "a serving of ven pongal (rice and moong dal, with pepper and ghee) on a round stainless-steel plate",
    "meals/upma": "a serving of rava upma on a round stainless-steel plate",
    "meals/poori": "three puffed golden pooris on a round stainless-steel plate",
    "meals/appam": "two appams (lacy hoppers with a soft centre) on a round stainless-steel plate",
    "meals/meals": "a full South Indian lunch on a banana leaf: rice in the middle with small portions of sambar, rasam, two vegetable side dishes, curd and a papad around it",
    "meals/sambar-rice": "a serving of sambar rice on a round stainless-steel plate",
    "meals/curd-rice": "a serving of white curd rice on a round stainless-steel plate",
    "meals/lemon-rice": "a serving of yellow lemon rice on a round stainless-steel plate",
    "meals/chapati": "two chapatis, one folded, on a round stainless-steel plate",
    "meals/idiyappam": "a few white idiyappam (string hoppers) on a round stainless-steel plate",
    "meals/ragi-mudde": "two round ragi balls (ragi mudde) on a round stainless-steel plate",
    "meals/uthappam": "one thick uthappam topped with onion and tomato on a round stainless-steel plate",
    "meals/sundal": "a small steel bowl of chickpea sundal with grated coconut",
    "meals/boiled-peanuts": "a small heap of boiled peanuts in their shells in a steel bowl",
    "meals/roasted-corn": "one roasted corn cob with dark char marks, lying on a plain steel plate",
    "meals/sprouts": "a small steel bowl of green moong sprouts",
    "meals/orange-juice": "a tall clear glass filled with fresh orange juice of a strong, deep orange colour (clearly orange, not yellow), no straw, no fruit beside it",
    "meals/watermelon-juice": "a tall clear glass filled with fresh red watermelon juice, no straw, no fruit beside it",
    "meals/mango-juice": "a tall clear glass filled with thick mango juice of a bright lemon-yellow colour (clearly yellow, not orange), no straw, no fruit beside it",
    "meals/grape-juice": "a tall clear glass filled with dark purple grape juice, no straw, no fruit beside it",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: TOP(what) })),

  // Household
  { src: "/media/household/at-home/bottle.webp", tier: 1, refs: ["/media/household/bottle.webp"], prompt: TOP("the same blue steel water bottle with the white screw cap as the reference, standing upright") },
  { src: "/media/household/at-home/plate.webp", tier: 1, refs: ["/media/household/plate.webp"], prompt: TOP("the same round white plate as the reference, empty") },
  { src: "/media/household/at-home/cup.webp", tier: 1, refs: ["/media/household/cup.webp"], prompt: TOP("the same white tea cup as the reference") },
  { src: "/media/household/at-home/spoon.webp", tier: 1, refs: ["/media/household/spoon.webp"], prompt: TOP("the same stainless-steel spoon as the reference") },
  { src: "/media/household/at-home/pillow.webp", tier: 1, refs: ["/media/household/pillow.webp"], prompt: TOP("the same white pillow as the reference", "a plain blue bedsheet on a bed, photographed from directly above") },
  ...Object.entries({
    bowl: ["one empty stainless-steel bowl"],
    glass: ["one clear drinking glass filled with water"],
    tumbler: ["one stainless-steel drinking tumbler"],
    comb: ["one black plastic hair comb"],
    toothbrush: ["one toothbrush with a blue handle", "a plain white bathroom shelf"],
    bucket: ["one empty blue plastic bucket with its handle up, seen from above at a slant so its round side and handle clearly show it is a bucket", FLOOR],
    mat: ["a woven straw floor mat (korai paai) rolled out flat, the whole mat in frame", FLOOR],
    blanket: ["a neatly folded checked cotton blanket", SHEET],
    lamp: ["a brass oil lamp (kuthu vilakku) with one small lit flame, standing upright"],
  }).map(([id, [what, surface]]) => ({ src: `/media/household/${id}.webp`, tier: 0, prompt: TOP(what, surface) })),
  { src: "/media/household/broom.webp", tier: 0, prompt: `Photo of a soft grass broom (thudappam) leaning against a plain light-cream wall on a plain light floor, the whole broom in frame and large. Nothing else: no furniture, doors, buckets or other things. ${ONLY}` },
  { src: "/media/household/mirror.webp", tier: 0, prompt: ALONE_ON_WALL("a rectangular mirror with a wooden frame, its glass clearly shiny and reflective, showing a soft blurred reflection of a bright window and a curtain from the opposite side of the room") },
  { src: "/media/household/clock.webp", tier: 0, prompt: ALONE_ON_WALL("a round white wall clock with black hands and plain marks instead of numbers") },

  // Clothes, laid flat and photographed from above
  ...Object.entries({
    "t-shirt": "a plain blue polo t-shirt for a child, laid flat",
    shirt: "a plain white full-sleeve button-front shirt for a child, laid flat",
    pant: "a pair of plain navy-blue full-length trousers for a child, laid flat",
    shorts: "a pair of plain green cotton shorts for a child, laid flat",
    frock: "a plain pink cotton frock (dress) for a little girl, laid flat",
    saree: "a red silk saree with a gold border, neatly folded",
    dhoti: "a white cotton dhoti (veshti) with a thin gold border, neatly folded",
    socks: "one pair of plain black children's socks laid side by side, photographed close up",
    cap: "a plain blue cotton cap for a child with a front peak, no logo",
    belt: "one brown leather belt for a child, lying loosely curled the way it is dropped after taking it off, not rolled into a neat spiral",
    skirt: "a plain blue cotton skirt for a girl, laid flat",
    pyjama: "a pair of light-blue cotton pyjama trousers for a child, laid flat",
    sweater: "a red knitted woollen sweater for a child, laid flat",
    raincoat: "a yellow children's raincoat with a hood, laid flat",
  }).map(([id, what]) => ({ src: `/media/clothes/${id}.webp`, tier: 0, prompt: TOP(what, SHEET) })),
  { src: "/media/clothes/slippers.webp", tier: 0, prompt: TOP("a pair of blue and white rubber slippers (hawai chappals)", FLOOR) },
  { src: "/media/clothes/sandals.webp", tier: 0, prompt: TOP("a pair of brown children's sandals", FLOOR) },
);

// Natural placement (2026-12-19). Nothing the child sees floats on a blank grey or white
// backdrop: each object sits where it would really be, alone, the way a hand puts it down.
// The plain-backdrop originals stay only as the picture cards of "Do this" lessons (their
// demonstration frames were made from them); everything else uses these versions, made
// from the original so it is the same object.
const AH = "/media/household/at-home";
const COUNT = (n) =>
  `Exactly ${n} red ${n === 1 ? "apple" : "apples"} like the reference lying on a plain light wooden dining table at home, seen from slightly above, a plain light-cream wall behind softly out of focus. ` +
  (n === 1
    ? "The apple is large and sharp in the middle of the frame."
    : "Each apple is a little apart from the others so every one can be counted, loosely spread the way a hand puts them down: not in a straight line, not evenly spaced, none touching or hidden behind another.") +
  ` Exactly ${n}, no more, no fewer. Nothing else on the table.`;
SPECS.push(
  { src: `${AH}/box.webp`, tier: 1, refs: ["/media/household/box.webp"], prompt: TOP("the same brown cardboard box as the reference, open, standing on the floor", FLOOR) },
  { src: `${AH}/ball.webp`, tier: 1, refs: ["/media/household/ball.webp"], prompt: TOP("the same red ball as the reference, resting on the floor where a child left it", FLOOR) },
  { src: `${AH}/towel.webp`, tier: 1, refs: ["/media/household/towel.webp"], prompt: TOP("the same blue bath towel as the reference, folded, lying on the bed", SHEET) },
  { src: `${AH}/soap.webp`, tier: 1, refs: ["/media/household/soap.webp"], prompt: ON("the same green soap bar as the reference, lying on the edge of a white washbasin, nothing else on the basin", BATH) },
  { src: `${AH}/fruit-basket.webp`, tier: 1, refs: ["/media/household/fruit-basket.webp"], prompt: TOP("the same empty woven basket as the reference, standing on the table") },
  { src: "/media/clothes/at-home/shoes.webp", tier: 1, refs: ["/media/clothes/shoes.webp"], prompt: TOP("the same pair of black children's school shoes as the reference, left together on the floor the way a child takes them off, one a little ahead of the other", FLOOR) },

  { src: "/media/concepts/yellow-banana.webp", tier: 1, refs: ["/media/fruits/banana.webp"], prompt: ALONE("one ripe yellow banana like the ones in the reference") },
  { src: "/media/concepts/red-ball.webp", tier: 1, refs: ["/media/household/ball.webp"], prompt: TOP("the same red ball as the reference, resting on the floor", FLOOR) },
  { src: "/media/concepts/blue-bottle.webp", tier: 1, refs: ["/media/household/bottle.webp"], prompt: ALONE("the same blue steel water bottle with the white cap as the reference, standing upright, seen from the front so its whole shape is clear") },
  { src: "/media/concepts/circle-plate.webp", tier: 1, refs: ["/media/household/plate.webp"], prompt: TOP("the same round white plate as the reference, empty, seen from directly above so it reads as a perfect circle") },
  { src: "/media/concepts/square-box.webp", tier: 1, prompt: TOP("one closed square brown cardboard box, seen from directly above so its top reads as a perfect square, no writing or tape marks", FLOOR) },
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/media/concepts/${["one", "two", "three", "four", "five"][n - 1]}-${n === 1 ? "apple" : "apples"}.webp`,
    tier: 1,
    refs: ["/media/fruits/apple.webp"],
    prompt: COUNT(n),
  })),

  { src: "/media/food/egg.webp", tier: 0, prompt: TOP(`three plain white chicken eggs lying loosely together. ${NATURAL}`) },
  { src: "/media/food/biscuit.webp", tier: 0, prompt: TOP(`a few round plain biscuits lying loosely on a small steel plate, overlapping a little, no writing on them. ${NATURAL}`) },
);

// Fruits and vegetables as they really are at home (2026-12-19): in the place they belong
// (vegetables on the kitchen counter, fruits on the dining table, big ones on the kitchen
// floor), resting the way they settle when put down (a cabbage on its side, a brinjal on its
// side, never balanced upright on a stalk or a point), and as many as a family really keeps
// (three onions, three tomatoes; one cabbage, one watermelon). Still nothing else beside them.
const SETTLED =
  "Everything rests the way it really settles when put down by hand: lying on its side or its broad flat base, slightly tilted, never balanced upright on a stalk, a tip or an edge.";
const PRODUCE = (what, where) =>
  `${LIVED} Photo of ${what}, ${where}, seen from slightly above. ${SETTLED} It is the clear main subject: large, sharp and in the middle of the frame. The room around it is real and lived-in but softly out of focus, and quiet: no people, hands, pictures or posters anywhere in the frame. Nothing else on the surface next to it: no plate, bowl, cloth, knife, packets or other food. ${NO_SIGNS}`;
const ON_COUNTER = "lying on the grey granite kitchen counter of a South Indian home, the kitchen (white cabinets, a steel sink) softly out of focus behind";
const ON_DINING = "lying on the wooden dining table of a South Indian home, the room softly out of focus behind";
const ON_KITCHEN_FLOOR = "on the tiled kitchen floor of a South Indian home, against the base of the kitchen counter";
const few = (what) => `${what}. ${NATURAL}`;
SPECS.push(
  ...Object.entries({
    // Vegetables: kitchen counter.
    potato: few("three whole brown potatoes"),
    onion: few("three whole pink-skinned Indian onions"),
    tomato: few("three ripe red tomatoes"),
    carrot: few("three fresh orange carrots"),
    brinjal: few("three small round purple brinjals with green stalks, the kind sold in South India, lying on their sides"),
    beetroot: few("two whole dark red beetroots with short leaf stalks, lying on their sides"),
    capsicum: few("two whole fresh green capsicums (bell peppers), one lying on its side"),
    cucumber: few("two whole fresh green cucumbers lying on their sides"),
    radish: few("two long white radishes (mooli) with short green tops, lying on their sides"),
    garlic: few("two whole white garlic bulbs, one lying on its side"),
    beans: few("a small handful of fresh green beans (about eight) in a loose little heap"),
    "ladies-finger": few("a small handful of fresh green ladies finger (okra) pods (about five) in a loose little heap"),
    chilli: few("a small handful of fresh green chillies (about six) in a loose little heap"),
    drumstick: few("three long green drumsticks (moringa pods) lying loosely across each other, the whole length of them in frame"),
    peas: few("a few fresh green pea pods in a loose little heap, one pod split open showing the round green peas"),
    cabbage: "one whole fresh green cabbage head lying heavily on its rounded side, slightly tilted, the cut stalk end turned to one side",
    cauliflower: "one whole fresh white cauliflower head resting on its green outer leaves, florets facing up",
    corn: "one fresh yellow corn cob with the husk peeled back, lying on its side",
    ginger: "one piece of fresh ginger root lying flat",
    mint: "one small bunch of fresh green mint leaves (pudina) lying on its side",
    spinach: "one bunch of fresh green spinach leaves (keerai) lying on its side, tied at the stems",
  }).map(([id, what]) => ({ src: `/media/vegetables/${id}.webp`, tier: 0, prompt: PRODUCE(what, ON_COUNTER) })),
  { src: "/media/vegetables/pumpkin.webp", tier: 0, prompt: PRODUCE("one whole South Indian pumpkin (parangikai): broad, flattened and ribbed, with orange skin, sitting on its flat base", ON_KITCHEN_FLOOR) },

  ...Object.entries({
    // Fruits: dining table.
    apple: few("three shiny red apples"),
    orange: few("three whole ripe orange-coloured oranges"),
    mango: few("two whole ripe yellow Banganapalli mangoes lying on their sides"),
    guava: few("three whole fresh green guavas"),
    lemon: few("three whole yellow lemons"),
    pomegranate: few("two whole red pomegranates"),
    sapota: few("three whole brown sapota (chikoo) fruits"),
    amla: few("five whole pale green Indian gooseberries (amla, nellikai) in a small loose heap"),
    strawberry: few("five fresh red strawberries with their green tops in a small loose heap"),
    dates: few("a small loose heap of about eight dark brown dates"),
    banana: "a small bunch of ripe yellow bananas of the kind sold in South India, still joined at the stem, lying on its side",
    grapes: "one bunch of fresh green grapes lying on its side",
    pineapple: "one whole ripe golden-yellow pineapple with its green crown, lying on its side",
    papaya: "one whole ripe yellow papaya lying on its side",
    muskmelon: "one whole muskmelon with netted beige-orange skin, resting on its side",
    coconut: "one whole brown dry coconut with its hairy husk, resting on its side",
  }).map(([id, what]) => ({ src: `/media/fruits/${id}.webp`, tier: 0, prompt: PRODUCE(what, ON_DINING) })),
  { src: "/media/fruits/watermelon.webp", tier: 0, prompt: PRODUCE("one whole round green striped watermelon resting on its side", ON_KITCHEN_FLOOR) },
  { src: "/media/fruits/jackfruit.webp", tier: 0, prompt: PRODUCE("one whole green spiky jackfruit lying on its side", ON_KITCHEN_FLOOR) },

  // Other things moved to where they belong.
  { src: "/media/food/egg.webp", tier: 0, prompt: PRODUCE(few("three plain white chicken eggs lying loosely together"), ON_COUNTER) },
  { src: "/media/food/bread.webp", tier: 0, prompt: PRODUCE("a few slices of soft white sandwich bread lying loosely on top of each other, no packet", ON_COUNTER) },
  { src: "/media/household/comb.webp", tier: 0, prompt: ON("one black plastic comb lying flat on a wooden dressing table, the dressing-table mirror softly out of focus behind, nothing else on the table", "in the bedroom of a South Indian home") },
  { src: "/media/household/lamp.webp", tier: 0, prompt: ON("one traditional brass oil lamp (kuthuvilakku) standing on the wooden shelf of a small home pooja corner, its wick lit with a small flame, nothing else on the shelf", "in a South Indian home, the wall softly out of focus behind") },
  { src: `${AH}/towel.webp`, tier: 1, refs: ["/media/household/towel.webp"], prompt: ON("the same blue bath towel as the reference, hanging over a steel towel rail on the bathroom wall, nothing else on the rail", BATH) },
);

// Write It and Spelling: Shapes and Colours (2026-12-27). Each shape is a real thing at home
// seen from above so its outline reads clearly; each colour is the same ball as the red one.
const CO = "/media/concepts";
SPECS.push(
  { src: `${CO}/triangle-sandwich.webp`, tier: 1, refs: [`${CO}/triangle-sandwich.webp`], prompt: TOP("the same triangle-cut white-bread sandwich on the same round stainless-steel plate as the reference, seen from directly above so the triangle shape is clear", "the wooden dining table of a South Indian home") },
  { src: `${CO}/star.webp`, tier: 0, prompt: TOP("one flat yellow paper star with five even points, the kind children cut out at school, lying flat") },
  { src: `${CO}/heart.webp`, tier: 0, prompt: TOP("one flat red paper heart, the kind children cut out at school, lying flat") },
  { src: `${CO}/oval-plate.webp`, tier: 0, prompt: TOP("one empty oval stainless-steel serving plate, seen from directly above so it reads as a clear oval", "the wooden dining table of a South Indian home") },
  { src: `${CO}/rectangle-board.webp`, tier: 0, prompt: TOP("one plain rectangular wooden chopping board, empty, seen from directly above so it reads as a clear rectangle", "the grey granite kitchen counter of a South Indian home") },
  { src: `${CO}/diamond-kite.webp`, tier: 0, prompt: TOP("one plain paper kite (patang) in a single colour, lying flat, seen from directly above with one corner pointing up so it reads as a clear diamond, its string loosely coiled beside it", FLOOR) },
  ...Object.entries({ pink: "pink", white: "white", black: "black", brown: "brown", orange: "orange", purple: "purple" }).map(([id, colour]) => ({
    src: `${CO}/${id}-ball.webp`,
    tier: 1,
    refs: [`${CO}/red-ball.webp`],
    prompt: TOP(`the same ball as the reference, but plain ${colour} all over, resting on the floor`, FLOOR),
  })),
);

// Where it belongs, seen the way a person sees it (2026-12-30). The user found the top-down
// shots hard to read ("for tea it is taken from the top, the kid might not understand"; a bowl
// from above looks like a ball) and wants every thing in the place it is normally found, so
// the child knows it in the real world: a cup on the dining table, a bucket under the bathroom
// tap, food served at the table and seen from a chair. The camera is at the height of a person
// sitting or standing nearby, at a gentle angle from the side, never straight down. The room
// is real but softly out of focus and quiet, and nothing else sits next to the object (the aim
// of the 2026-12-01 top-down shots, kept without hiding the place). These replace the earlier
// specs for the same files.
const SIDE_VIEW =
  "The camera is at the eye height of a person standing nearby, looking at it at a gentle angle from the side (about 30 degrees down), so its real shape shows: its sides, handle or rim, the way you see it in real life. Never straight down from above.";
const SEATED_VIEW =
  "The camera is at the eye height of a person sitting at the table, looking at it at a gentle angle from the side (about 30 degrees down), so you see the side of the plate, bowl or glass and what is in it, the way you see food served in front of you. Never straight down from above.";
const QUIET =
  "It is the clear main subject: large, sharp and near the middle of the frame, the whole object in view. The room around it is real and lived-in but softly out of focus and quiet: no people, hands, pictures or posters. Nothing else right next to it.";
const IN_PLACE = (what, where, view = SIDE_VIEW) => `${LIVED} Photo of ${what}, ${where}. ${view} ${QUIET} ${NO_SIGNS}`;
const AT_TABLE = (what) =>
  IN_PLACE(what, "served on the wooden dining table of a South Indian home, the dining room softly out of focus behind, no other dishes, cutlery, cloth or packets on the table", SEATED_VIEW);
const ON_TABLE = "on the wooden dining table of a South Indian home, the dining room softly out of focus behind, nothing else on the table";
const CLASSROOM = "in a bright South Indian primary-school classroom, the classroom softly out of focus behind";
const SCHOOL_GROUND = "in the playground of a South Indian primary school on a sunny day, the school building softly out of focus behind";
SPECS.push(
  // Home things.
  { src: `${AH}/cup.webp`, tier: 1, refs: ["/media/household/cup.webp"], prompt: IN_PLACE("the same white tea cup as the reference, empty, standing upright with its handle to the side", ON_TABLE) },
  { src: `${AH}/plate.webp`, tier: 1, refs: ["/media/household/plate.webp"], prompt: IN_PLACE("the same round white plate as the reference, empty, lying flat", ON_TABLE, SEATED_VIEW) },
  { src: `${AH}/spoon.webp`, tier: 1, refs: ["/media/household/spoon.webp"], prompt: IN_PLACE("the same stainless-steel spoon as the reference, lying flat", ON_TABLE, SEATED_VIEW) },
  { src: `${AH}/bottle.webp`, tier: 1, refs: ["/media/household/bottle.webp"], prompt: IN_PLACE("the same blue steel water bottle with the white screw cap as the reference, standing upright", ON_TABLE) },
  { src: `${AH}/box.webp`, tier: 1, refs: ["/media/household/box.webp"], prompt: IN_PLACE("the same brown cardboard box as the reference, open, standing on the floor against the wall", "in the corner of the living room of a South Indian home, plain light-cream wall and light tiled floor, softly out of focus") },
  { src: `${AH}/ball.webp`, tier: 1, refs: ["/media/household/ball.webp"], prompt: IN_PLACE("the same red ball as the reference, resting on the floor where a child left it", "on the light tiled floor of the living room of a South Indian home, the sofa softly out of focus behind", "The camera is low, at a small child's eye height, looking at the ball from the side so it is clearly a round ball sitting on the floor. Never straight down from above.") },
  { src: `${AH}/pillow.webp`, tier: 1, refs: ["/media/household/pillow.webp"], prompt: IN_PLACE("the same white pillow as the reference, lying at the head of a made bed with a plain blue bedsheet", "in the bedroom of a South Indian home, seen from beside the bed, the bedroom softly out of focus behind") },
  { src: `${AH}/fruit-basket.webp`, tier: 1, refs: ["/media/household/fruit-basket.webp"], prompt: IN_PLACE("the same empty woven basket as the reference, standing on its base", ON_TABLE) },
  { src: "/media/household/bowl.webp", tier: 0, prompt: IN_PLACE("one empty stainless-steel bowl standing on its base", ON_TABLE, SEATED_VIEW) },
  { src: "/media/household/glass.webp", tier: 0, prompt: IN_PLACE("one clear drinking glass of water, standing upright", ON_TABLE, SEATED_VIEW) },
  { src: "/media/household/tumbler.webp", tier: 0, prompt: IN_PLACE("one empty stainless-steel drinking tumbler, standing upright", ON_TABLE, SEATED_VIEW) },
  { src: "/media/household/mat.webp", tier: 0, prompt: IN_PLACE("a woven straw floor mat (korai paai) rolled out flat on the floor, the whole mat in view", "in the living room of a South Indian home, seen from a person standing at one end of it, the floor and wall of the room softly out of focus behind it") },
  { src: "/media/household/bucket.webp", tier: 0, prompt: IN_PLACE("one blue plastic bucket with its handle up, standing on the floor under a steel tap", "in a South Indian home bathroom with white tiles, softly out of focus") },
  { src: "/media/household/blanket.webp", tier: 0, prompt: IN_PLACE("a checked cotton blanket, neatly folded, lying at the foot of a made bed", "in the bedroom of a South Indian home, seen from beside the bed, the bedroom softly out of focus behind") },
  { src: "/media/household/toothbrush.webp", tier: 0, prompt: IN_PLACE("one toothbrush with a blue handle standing in a small steel holder cup on the edge of a white washbasin, nothing else on the basin", "in a South Indian home bathroom, the mirror and tiles softly out of focus behind") },

  // Food, served at the table and seen from a chair. The bread is on a plate, never loose.
  ...Object.entries({
    "food/tea": "a small clear glass of hot milky tea (chai), light brown, with a little froth on top",
    "food/milk": "a stainless-steel tumbler filled with white milk, the milk showing at the top",
    "food/curd": "a small stainless-steel bowl of thick white curd, a steel spoon resting in it",
    "food/rice": "a heap of plain cooked white rice served on a fresh green banana leaf",
    "food/bread": "a few slices of soft white sandwich bread on a round stainless-steel plate, no packet",
    "food/rasam": "a small stainless-steel bowl of hot tomato rasam",
    "food/sambar": "a stainless-steel bowl of sambar with pieces of vegetables",
    "food/butter": "a block of yellow butter on a small steel plate",
    "food/biscuit": "a few round plain biscuits on a small steel plate, overlapping a little, no writing on them",
    "food/chutney": "a small stainless-steel bowl of white coconut chutney",
    "meals/idli": "three soft white idlis on a round stainless-steel plate. Served alone: no chutney, sambar, curry, raita, cup, tumbler or glass beside it, and nothing else anywhere on the table",
    "meals/dosa": "one golden crispy dosa, folded, on a round stainless-steel plate",
    "meals/pongal": "a serving of ven pongal (rice and moong dal, with pepper and ghee) on a round stainless-steel plate. Served alone: no chutney, sambar, curry, raita, cup, tumbler or glass beside it, and nothing else anywhere on the table",
    "meals/upma": "a serving of rava upma on a round stainless-steel plate",
    "meals/poori": "three puffed golden pooris on a round stainless-steel plate",
    "meals/appam": "two appams (lacy hoppers with a soft centre) on a round stainless-steel plate",
    "meals/chapati": "two chapatis, one folded, on a round stainless-steel plate",
    "meals/idiyappam": "a few white idiyappam (string hoppers) on a round stainless-steel plate. Served alone: no chutney, sambar, curry, raita, cup, tumbler or glass beside it, and nothing else anywhere on the table",
    "meals/uthappam": "one thick uthappam topped with onion and tomato on a round stainless-steel plate",
    "meals/sundal": "a small steel bowl of chickpea sundal with grated coconut",
    // New words.
    "food/vada": "two crispy golden medu vadas, each with a hole in the middle, on a small steel plate",
    "food/ghee": "a small round stainless-steel ghee pot with its lid off and a tiny steel spoon in it, the soft golden ghee showing inside (not a glass jar, so it is not mistaken for juice or honey)",
    "food/juice": "a tall clear glass of fresh orange juice, no straw, no fruit beside it",
    "food/laddu": "three round yellow boondi laddus on a small steel plate",
    "food/honey": "a small open glass jar of golden honey",
    "food/biryani": "a serving of vegetable biryani with long rice grains, on a round stainless-steel plate. Served alone: no chutney, sambar, curry, raita, cup, tumbler or glass beside it, and nothing else anywhere on the table",
    "food/payasam": "a small steel bowl of semiya payasam (sweet milk pudding with thin vermicelli and a few cashews)",
    "food/pickle": "a small open glass jar of red mango pickle",
    "food/peanuts": "a small heap of roasted peanuts in their shells on a small steel plate",
  }).map(([path, what]) => ({ src: `/media/${path}.webp`, tier: 0, prompt: AT_TABLE(what) })),

  // New fruits (dining table) and vegetables (kitchen counter).
  ...Object.entries({
    fig: few("four fresh purple figs, one cut in half showing the pink inside"),
    pear: few("three green pears lying on their sides"),
    plum: few("four ripe dark red plums"),
    kiwi: few("three brown kiwi fruits, one cut in half showing the green inside"),
    peach: few("three ripe peaches, yellow with a red blush"),
    jamun: few("a small loose heap of about ten dark purple jamun fruits (naval pazham)"),
  }).map(([id, what]) => ({ src: `/media/fruits/${id}.webp`, tier: 0, prompt: PRODUCE(what, ON_DINING) })),
  ...Object.entries({
    yam: "one large piece of elephant foot yam (senai kizhangu), rough brown skin, lying on its side",
    gourd: "one long light-green bottle gourd (sorakkai) lying on its side",
    mushroom: few("a small loose heap of about six fresh white button mushrooms"),
    coriander: "one bunch of fresh green coriander leaves (kothamalli) lying on its side, tied at the stems",
    tapioca: few("two long brown tapioca roots (maravalli kizhangu) lying across each other"),
  }).map(([id, what]) => ({ src: `/media/vegetables/${id}.webp`, tier: 0, prompt: PRODUCE(what, ON_COUNTER) })),

  // New school words, each where a child meets it at school.
  { src: "/media/school/map.webp", tier: 0, prompt: IN_PLACE("a large colourful world map with only coloured land and blue sea, no names or writing, hanging on the classroom wall", CLASSROOM) },
  { src: "/media/school/globe.webp", tier: 0, prompt: IN_PLACE("a world globe on its stand, standing on the teacher's wooden table, no names or writing on it", CLASSROOM) },
  { src: "/media/school/slate.webp", tier: 0, prompt: IN_PLACE("a child's black writing slate with a wooden frame, completely blank, lying on a wooden school desk", CLASSROOM, "The camera is at the eye height of a child sitting at the desk, looking at the slate at a gentle angle. Never straight down from above.") },
  { src: "/media/school/duster.webp", tier: 0, prompt: IN_PLACE("a wooden blackboard duster with a grey felt pad, resting on the ledge under a blank blackboard", CLASSROOM) },
  { src: "/media/school/computer.webp", tier: 0, prompt: IN_PLACE("one modern desktop computer with a slim flat screen, keyboard and mouse on a desk, the screen showing a plain blue picture with no writing (not an old boxy monitor)", "in a South Indian school computer room, softly out of focus behind") },
  { src: "/media/school/swing.webp", tier: 0, prompt: IN_PLACE("a children's swing with a red seat hanging from a metal frame, empty", SCHOOL_GROUND) },
  { src: "/media/school/slide.webp", tier: 0, prompt: IN_PLACE("a children's slide with steps on one side, empty", SCHOOL_GROUND) },
  { src: "/media/school/classroom.webp", tier: 0, prompt: `${LIVED} Photo of an empty South Indian primary-school classroom: rows of wooden desks with benches facing a blank blackboard at the front, bright daylight from the windows, seen from the back of the room at a standing person's eye height. Tidy and calm, no children. ${NO_SIGNS}` },
  { src: "/media/school/playground.webp", tier: 0, prompt: `${LIVED} Photo of a South Indian primary-school playground on a sunny day: open sandy ground with a swing and a slide, the school building behind, a few children in uniform playing far away and small in the picture. Seen at a standing person's eye height. ${NO_SIGNS}` },
  { src: "/media/school/students.webp", tier: 0, prompt: `${LIVED} Photo of four South Indian primary-school students, two boys and two girls of about seven, in matching white-and-navy school uniforms with school bags on their backs, walking together across the school yard and smiling, the school building softly out of focus behind. Their whole bodies are in frame. ${NO_SIGNS}` },
  { src: "/media/school/library.webp", tier: 0, prompt: `${LIVED} Photo of a small South Indian school library: wooden shelves full of colourful books along the wall and a low reading table with a few chairs, empty of people, bright and tidy, seen at a standing person's eye height. Book spines have no readable writing. ${NO_SIGNS}` },
);
