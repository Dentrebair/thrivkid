// Prompts for AI-generated photos. Real-world objects with good open-licensed photos
// come from Wikimedia Commons instead (see public/media/credits.json).
//
// tier 0 = "anchors": the one child, one bottle, one table… every later scene reuses.
// tier 1 = scenes that pass anchors in as reference images so they stay identical.
// Demonstration frames are not listed here: generate-images.mjs builds them from the
// lesson content (caption + that lesson's own prompt pictures as references).

export const STYLE =
  "Photorealistic photograph, as if taken with a full-frame camera and 35mm lens in soft natural daylight. " +
  "Realistic textures, proportions and skin. Simple, tidy, uncluttered background. " +
  "No text, no logos, no watermark. Not a cartoon, not an illustration, not a 3D render.";

const HOME = "inside a tidy modern Indian apartment with plain light-cream walls and a light tiled floor";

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
  woman: "an Indian woman in her early thirties wearing a simple maroon salwar kameez, hair tied back",
};

const person = (who) => `Full-body photo of ${who}, standing naturally and facing the camera with a gentle smile, ${HOME}.`;

export const SPECS = [
  // People (anchors)
  { src: CHILD, tier: 0, aspect: "3:4", prompt: person(P.boy) },
  { src: GIRL, tier: 0, aspect: "3:4", prompt: person(P.girl) },
  { src: MAN, tier: 0, aspect: "3:4", prompt: person(P.man) },
  { src: WOMAN, tier: 0, aspect: "3:4", prompt: person(P.woman) },
  { src: "/media/people/baby.webp", tier: 0, prompt: `A 10-month-old Indian baby in a plain white onesie sitting on a soft cream blanket, ${HOME}.` },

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
  { src: "/media/clothes/shirt.webp", tier: 0, prompt: OBJ("a plain blue collared shirt for a child, laid flat") },
  { src: "/media/food/milk.webp", tier: 0, prompt: OBJ("a clear glass full of white milk") },
  { src: "/media/food/egg.webp", tier: 0, prompt: OBJ("two plain white chicken eggs") },
  { src: "/media/vegetables/cabbage.webp", tier: 0, prompt: OBJ("one whole fresh green cabbage head") },

  // More vegetables and fruits: one whole item, colour matching its sentence ("Cauliflower is white color").
  ...Object.entries({
    "vegetables/cauliflower": "one whole fresh white cauliflower head with a few green leaves around it",
    "vegetables/cucumber": "two whole fresh green cucumbers",
    "vegetables/pumpkin": "one whole round orange pumpkin",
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
  { src: "/media/furniture/bed.webp", tier: 0, prompt: `A single bed with a plain blue bedsheet and no pillow, seen from the side ${HOME}.` },
  { src: "/media/furniture/cupboard.webp", tier: 0, prompt: `A tall brown wooden two-door clothes cupboard, doors closed, against a plain wall ${HOME}.` },
  { src: "/media/furniture/bookshelf.webp", tier: 0, prompt: `A low white bookshelf with three shelves, partly empty with a few books on the top shelf, against a plain wall ${HOME}.` },
  { src: "/media/furniture/sofa.webp", tier: 0, prompt: `A grey three-seater fabric sofa with nothing on it, against a plain wall ${HOME}.` },

  // Occupations & places
  { src: "/media/occupations/doctor.webp", tier: 0, aspect: "3:4", prompt: "Full-body photo of an Indian woman doctor in a white coat with a stethoscope around her neck, standing in a bright clean clinic corridor, facing the camera." },
  { src: "/media/occupations/doctor-helping.webp", tier: 0, prompt: "An Indian woman doctor in a white coat gently listening to a 6-year-old boy's chest with a stethoscope in a bright clinic room; the boy sits on the examination bed." },
  { src: "/media/occupations/teacher.webp", tier: 0, aspect: "3:4", prompt: "An Indian woman teacher in a simple cotton saree standing beside a green chalkboard in a primary classroom, holding a book, facing the camera. The chalkboard is blank." },
  { src: "/media/occupations/police.webp", tier: 0, aspect: "3:4", prompt: "Full-body photo of an Indian police officer in a plain khaki uniform and cap, standing on a quiet street, facing the camera. No badges with readable text." },
  { src: "/media/occupations/driver.webp", tier: 0, prompt: "An Indian bus driver in a plain khaki shirt sitting in the driver's seat of a bus, hands on the large steering wheel, seen through the open door." },
  { src: "/media/occupations/chef.webp", tier: 0, aspect: "3:4", prompt: "An Indian chef in a white chef's coat and cap stirring a pot on a stove in a clean commercial kitchen." },
  // "Who is <doing>?" pictures: the same person as the profession photo, doing the job.
  { src: "/media/occupations/teacher-teaching.webp", tier: 1, refs: ["/media/occupations/teacher.webp"], prompt: "The same teacher as the reference standing at the blank green chalkboard and teaching a small class of Indian primary-school children who sit at desks facing her, seen from the back of the classroom. The children's faces are not the focus." },
  { src: "/media/occupations/police-stopping-cars.webp", tier: 1, refs: ["/media/occupations/police.webp"], prompt: "The same police officer as the reference standing at a road crossing with one arm raised, palm out, stopping two cars, which wait in front of him. Whole body of the officer visible, quiet street, daytime." },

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
  { src: "/media/actions/boy-sitting.webp", tier: 1, refs: [CHILD, "/media/furniture/chair.webp"], prompt: `The same boy as the reference sitting still on the same wooden chair as the reference, hands on his knees, whole body visible ${HOME}.` },
  { src: "/media/actions/boy-sleeping.webp", tier: 1, refs: [CHILD, "/media/furniture/bed.webp"], prompt: "The same boy as the reference sleeping peacefully on his side on the same bed as the reference, under a light sheet, eyes closed." },
  { src: "/media/actions/girl-walking.webp", tier: 1, refs: [GIRL], prompt: "The same girl as the reference walking along a quiet park path, mid-step, whole body visible, side view." },
  { src: "/media/actions/man-driving.webp", tier: 1, refs: [MAN], prompt: "The same man as the reference driving a car, both hands on the steering wheel, seen from the passenger seat, looking at the road." },
  { src: "/media/actions/woman-cooking.webp", tier: 1, refs: [WOMAN], prompt: "The same woman as the reference stirring a pot on a gas stove in a simple Indian kitchen, whole upper body visible." },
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
