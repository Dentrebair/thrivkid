import type { RecognitionItem } from "../../engine/types";
import { img, step } from "../helpers";

const r = (id: string, categoryId: string, src: string, alt: string, steps: RecognitionItem["learningSteps"]): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId,
  image: img(src, alt),
  learningSteps: steps,
});

/**
 * An occupation: "This is nurse" → "Where work?" "Nurse works hospital" (the person at that
 * place) → "Who is putting injection?" "Nurse is putting injection" (the person at work).
 * When the "Where work?" photo shows the person working, its sentence says so ("Shopkeeper working in shop").
 * Photos: <id>.webp, <id>-at-work.webp, <id>-<doing>.webp. A step without a photo alt keeps the main photo.
 */
const O = "/media/occupations";
const job = (id: string, name: string, where?: [place: string, alt: string, sentence?: string], doing?: [what: string, alt?: string]): RecognitionItem =>
  r(id, "occupations", `${O}/${id}.webp`, name, [
    step("Who is this?", `This is ${name.toLowerCase()}`),
    ...(where ? [step("Where work?", where[2] ?? `${name} works ${where[0]}`, { media: img(`${O}/${id}-at-work.webp`, where[1]) })] : []),
    ...(doing
      ? [step(`Who is ${doing[0]}?`, `${name} is ${doing[0]}`, doing[1] ? { media: img(`${O}/${id}-${doing[0].replace(/ /g, "-")}.webp`, doing[1]) } : undefined)]
      : []),
  ]);

/** A place: "This is cinema" → "Cinema for watching movie" (the photo already shows it in use). */
const PL = "/media/places";
const place = (id: string, name: string, use?: string): RecognitionItem =>
  r(id, "places", `${PL}/${id}.webp`, name, [
    step("What is this?", `This is ${name === "ATM" ? name : name.toLowerCase()}`),
    ...(use ? [step("What use?", use)] : []),
  ]);

export const peoplePlacesItems: RecognitionItem[] = [
  /* ---------- People ---------- */
  r("man", "people", "/media/people/portrait/man.webp", "Man", [step("Who is this?", "This is man")]),
  r("woman", "people", "/media/people/portrait/woman.webp", "Woman", [step("Who is this?", "This is woman")]),
  r("boy", "people", "/media/people/portrait/boy.webp", "Boy", [step("Who is this?", "This is boy")]),
  r("girl", "people", "/media/people/portrait/girl.webp", "Girl", [step("Who is this?", "This is girl")]),
  r("baby", "people", "/media/people/baby.webp", "Baby", [step("Who is this?", "This is baby")]),

  /* ---------- Occupations: "This is <job>" → "Where work?" (the person at that place) → "<Job> is <doing>" ---------- */
  job("doctor", "Doctor", ["hospital", "Doctor standing in front of the hospital"], ["giving medicine", "Doctor giving tablets, syrup and medicine to a boy's mother"]),
  job("teacher", "Teacher", ["school", "Teacher with children at school"], ["teaching", "Teacher teaching children in a classroom"]),
  job("police", "Police", ["police station", "Police officer in front of a Chennai police station"]),
  job("driver", "Bus driver", undefined, ["driving bus", "Bus driver driving a red bus on a Chennai road"]),
  job("chef", "Chef", undefined, ["cooking food"]),
  job("nurse", "Nurse", ["hospital", "Nurse at the hospital entrance"], ["putting injection", "Nurse giving an injection to a boy"]),
  job("shopkeeper", "Shopkeeper", ["shop", "Shopkeeper arranging packets on the shelves of his grocery shop", "Shopkeeper working in shop"], ["selling", "Shopkeeper handing a bag across the counter to a woman"]),
  job("vegetable-seller", "Vegetable seller", undefined, ["selling vegetables", "Vegetable seller weighing vegetables for a woman"]),
  job("postman", "Postman", ["post office", "Postman sorting letters inside the post office", "Postman working at post office"], ["giving letter", "Postman giving a letter to a woman at her gate"]),
  job("barber", "Barber", undefined, ["cutting hair", "Barber cutting a boy's hair in his salon"]),
  job("tailor", "Tailor", ["tailor shop", "Tailor sitting at his sewing machine, stitching cloth in his tailor shop", "Tailor working at tailor shop"]),
  job("watchman", "Watchman", undefined, ["opening gate", "Watchman opening the apartment gate"]),

  /* ---------- Places: lived-in scenes; "Who works?" shows the worker at the place ---------- */
  r("hospital", "places", "/media/places/hospital.webp", "Hospital", [
    step("What is this?", "This is hospital"),
    step("Who works?", "Doctor works hospital", { media: img("/media/occupations/doctor-at-work.webp", "Doctor standing in front of the hospital") }),
  ]),
  r("school-place", "places", "/media/places/school.webp", "School", [
    step("What is this?", "This is school"),
    step("Who works?", "Teacher works school", { media: img("/media/occupations/teacher-at-work.webp", "Teacher with children at school") }),
  ]),
  r("park", "places", "/media/places/park.webp", "Park", [
    step("What is this?", "This is park"),
    step("What doing?", "Children playing park"),
  ]),
  r("shop", "places", "/media/places/shop.webp", "Grocery shop", [
    step("What is this?", "This is grocery shop"),
    step("What use?", "Grocery shop for buying"),
  ]),
  place("cinema", "Cinema", "Cinema for watching movie"),
  place("supermarket", "Supermarket", "Supermarket for buying things"),
  place("shopping-mall", "Shopping mall", "Shopping mall for shopping"),
  place("vegetable-market", "Vegetable market", "Vegetable market for buying vegetables"),
  place("hotel", "Hotel", "Hotel for eating"),
  place("print-shop", "Print shop", "Print shop for printing"),
  place("dress-shop", "Dress shop", "Dress shop for buying dress"),
  place("electrical-shop", "Electrical shop", "Electrical shop for buying bulb and fan"),
  place("toy-shop", "Toy shop", "Toy shop for buying toys"),
  place("stationery-shop", "Stationery shop", "Stationery shop for buying pen and pencil"),
  place("petrol-bunk", "Petrol bunk", "Petrol bunk for filling petrol"),
  place("bus-stand", "Bus stand", "Bus stand for taking bus"),
  place("railway-station", "Railway station", "Railway station for taking train"),
  place("airport", "Airport", "Airport for taking aeroplane"),
  place("atm", "ATM", "ATM for taking money"),
  place("bank", "Bank", "Bank for keeping money"),
  place("bridge", "Bridge", "Bridge for crossing river"),
  place("lift", "Lift", "Lift for going up and down"),
  place("tower", "Tower"),
  r("traffic", "places", `${PL}/traffic.webp`, "Traffic", [step("What is this?", "This is traffic")]),
  r("no-traffic", "places", `${PL}/no-traffic.webp`, "No traffic", [step("What is this?", "No traffic")]),
  r("traffic-signal", "places", `${PL}/traffic-signal.webp`, "Traffic signal, red light on", [
    step("What is this?", "This is traffic signal"),
    step("Red light?", "Red light, vehicles stop"),
    step("Green light?", "Green light, vehicles moving", { media: img(`${PL}/traffic-signal-green.webp`, "Traffic signal, green light on") }),
  ]),

  /* ---------- Rooms ---------- */
  r("room-bedroom", "rooms", "/media/rooms/bedroom.webp", "Bedroom", [
    step("What is this?", "This is bedroom"),
    step("What use?", "Bedroom for sleeping", { media: img("/media/rooms/bedroom-sleeping.webp", "Boy sleeping in the bedroom") }),
  ]),
  r("room-kitchen", "rooms", "/media/rooms/kitchen.webp", "Kitchen", [
    step("What is this?", "This is kitchen"),
    step("What use?", "Kitchen for cooking", { media: img("/media/rooms/kitchen-cooking.webp", "Woman cooking in the kitchen") }),
  ]),
  r("room-bathroom", "rooms", "/media/rooms/bathroom.webp", "Bathroom", [
    step("What is this?", "This is bathroom"),
    step("What use?", "Bathroom for bathing"),
  ]),
  r("room-living", "rooms", "/media/rooms/living-room.webp", "Living room", [
    step("What is this?", "This is living room"),
    step("What use?", "Living room for sitting", { media: img("/media/rooms/living-room-sitting.webp", "Family sitting in the living room") }),
  ]),
];

/* ---------- Actions ---------- */

const action = (id: string, media: ReturnType<typeof img>, answer: string): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId: "actions",
  image: media,
  learningSteps: [step("What doing?", answer)],
});

export const actionItems: RecognitionItem[] = [
  action("boy-running", img("/media/actions/boy-running.webp", "Boy running"), "Boy running"),
  action("boy-eating", img("/media/actions/boy-eating.webp", "Boy eating"), "Boy eating"),
  action("boy-sitting", img("/media/actions/boy-sitting.webp", "Boy sitting"), "Boy sitting"),
  action("boy-sleeping", img("/media/actions/boy-sleeping.webp", "Boy sleeping"), "Boy sleeping"),
  action("girl-walking", img("/media/actions/girl-walking.webp", "Girl walking"), "Girl walking"),
  action("man-driving", img("/media/actions/man-driving.webp", "Man driving"), "Man driving"),
  action("woman-cooking", img("/media/actions/woman-cooking.webp", "Woman cooking"), "Woman cooking"),
];
