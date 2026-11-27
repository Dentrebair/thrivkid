import type { RecognitionItem } from "../../engine/types";
import { img, step } from "../helpers";

const r = (id: string, categoryId: string, src: string, alt: string, steps: RecognitionItem["learningSteps"]): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId,
  image: img(src, alt),
  learningSteps: steps,
});

export const peoplePlacesItems: RecognitionItem[] = [
  /* ---------- People ---------- */
  r("father", "people", "/media/people/father.webp", "Father", [step("Who is this?", "This is father")]),
  r("mother", "people", "/media/people/mother.webp", "Mother", [step("Who is this?", "This is mother")]),
  r("grandmother", "people", "/media/people/grandmother.webp", "Grandmother", [step("Who is this?", "This is grandmother")]),
  r("grandfather", "people", "/media/people/grandfather.webp", "Grandfather", [step("Who is this?", "This is grandfather")]),
  r("boy", "people", "/media/people/boy.webp", "Boy", [step("Who is this?", "This is boy")]),
  r("girl", "people", "/media/people/girl.webp", "Girl", [step("Who is this?", "This is girl")]),
  r("baby", "people", "/media/people/baby.webp", "Baby", [step("Who is this?", "This is baby")]),

  /* ---------- Occupations ---------- */
  r("doctor", "occupations", "/media/occupations/doctor.webp", "Doctor", [
    step("Who is this?", "This is doctor"),
    step("Where work?", "Doctor works hospital", { media: img("/media/places/hospital.webp", "Hospital") }),
    step("What doing?", "Doctor helps people", { media: img("/media/occupations/doctor-helping.webp", "Doctor checking a child") }),
  ]),
  r("teacher", "occupations", "/media/occupations/teacher.webp", "Teacher", [
    step("Who is this?", "This is teacher"),
    step("Where work?", "Teacher works school", { media: img("/media/places/school.webp", "School") }),
    step("What doing?", "Teacher teaches children"),
  ]),
  r("police", "occupations", "/media/occupations/police.webp", "Police", [
    step("Who is this?", "This is police"),
    step("What doing?", "Police helps people"),
  ]),
  r("driver", "occupations", "/media/occupations/driver.webp", "Driver", [
    step("Who is this?", "This is driver"),
    step("What doing?", "Driver drives bus"),
  ]),
  r("cook", "occupations", "/media/occupations/cook.webp", "Cook", [
    step("Who is this?", "This is cook"),
    step("What doing?", "Cook makes food"),
  ]),

  /* ---------- Places ---------- */
  r("hospital", "places", "/media/places/hospital.webp", "Hospital", [
    step("What is this?", "This is hospital"),
    step("Who works?", "Doctor works hospital"),
  ]),
  r("school-place", "places", "/media/places/school.webp", "School", [
    step("What is this?", "This is school"),
    step("Who works?", "Teacher works school"),
  ]),
  r("park", "places", "/media/places/park.webp", "Park", [
    step("What is this?", "This is park"),
    step("What doing?", "Children playing park"),
  ]),
  r("shop", "places", "/media/places/shop.webp", "Shop", [
    step("What is this?", "This is shop"),
    step("What use?", "Shop for buying"),
  ]),

  /* ---------- Rooms ---------- */
  r("room-bedroom", "rooms", "/media/rooms/bedroom.webp", "Bedroom", [
    step("What is this?", "This is bedroom"),
    step("What use?", "Bedroom for sleeping"),
  ]),
  r("room-kitchen", "rooms", "/media/rooms/kitchen.webp", "Kitchen", [
    step("What is this?", "This is kitchen"),
    step("What use?", "Kitchen for cooking"),
  ]),
  r("room-bathroom", "rooms", "/media/rooms/bathroom.webp", "Bathroom", [
    step("What is this?", "This is bathroom"),
    step("What use?", "Bathroom for bathing"),
  ]),
  r("room-living", "rooms", "/media/rooms/living-room.webp", "Living room", [
    step("What is this?", "This is living room"),
    step("What use?", "Living room for sitting"),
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
  action("father-driving", img("/media/actions/father-driving.webp", "Father driving"), "Father driving"),
  action("grandmother-cooking", img("/media/actions/grandmother-cooking.webp", "Grandmother cooking"), "Grandmother cooking"),
];
